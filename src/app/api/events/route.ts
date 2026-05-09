import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const ALLOWED_SORT_FIELDS = ["eventDate", "importanceScore", "createdAt", "updatedAt", "title"];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const search = searchParams.get("search") || "";
  const eventType = searchParams.get("eventType") || "";
  const tagId = searchParams.get("tagId") || "";
  const entityId = searchParams.get("entityId") || "";
  const yearFrom = searchParams.get("yearFrom") || "";
  const yearTo = searchParams.get("yearTo") || "";
  const importanceMin = searchParams.get("importanceMin") || "";
  const status = searchParams.get("status") || "";
  const featured = searchParams.get("featured") || "";
  const sortByRaw = searchParams.get("sortBy") || "eventDate";
  const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : "desc";
  const includeRaw = searchParams.get("include") || "tags,entities,sources";

  const sortBy = ALLOWED_SORT_FIELDS.includes(sortByRaw) ? sortByRaw : "eventDate";

  const where: any = {};

  if (search) {
    where.OR = [
      { title: { contains: search } },
      { summary: { contains: search } },
    ];
  }
  if (eventType) where.eventType = eventType;
  if (tagId) where.tags = { some: { tagId } };
  if (entityId) where.entities = { some: { entityId } };
  if (yearFrom) where.eventDate = { ...where.eventDate, gte: new Date(`${yearFrom}-01-01`) };
  if (yearTo) where.eventDate = { ...where.eventDate, lte: new Date(`${yearTo}-12-31`) };
  if (importanceMin) where.importanceScore = { gte: parseInt(importanceMin) };
  if (status) where.status = status;
  if (featured === "true") where.isFeatured = true;

  const skip = (page - 1) * limit;

  // Conditionally build includes based on the include parameter
  const requestedIncludes = includeRaw.split(",").map((s) => s.trim());
  const include: any = {};
  if (requestedIncludes.includes("tags")) include.tags = { include: { tag: true } };
  if (requestedIncludes.includes("entities")) include.entities = { include: { entity: true } };
  if (requestedIncludes.includes("sources")) include.sources = { include: { source: true } };

  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where,
      include,
      orderBy: { [sortBy]: sortOrder },
      skip,
      take: limit,
    }),
    prisma.event.count({ where }),
  ]);

  return NextResponse.json({
    data: events,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Validate required fields
  if (!body.title || !body.slug || !body.summary || !body.eventDate || !body.eventType) {
    return NextResponse.json(
      { error: "Missing required fields: title, slug, summary, eventDate, eventType" },
      { status: 400 }
    );
  }

  // Prevent setting status to published directly (default to draft)
  const event = await prisma.event.create({
    data: {
      title: body.title,
      slug: body.slug,
      summary: body.summary,
      content: body.content || "",
      background: body.background || "",
      impact: body.impact || "",
      eventDate: new Date(body.eventDate),
      eventType: body.eventType,
      importanceScore: body.importanceScore || 1,
      status: "draft",
    },
  });

  return NextResponse.json({ data: event }, { status: 201 });
}
