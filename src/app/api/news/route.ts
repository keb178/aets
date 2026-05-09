import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const sourcePlatform = searchParams.get("sourcePlatform") || "";
  const isReviewed = searchParams.get("isReviewed") || "";
  const status = searchParams.get("status") || "published";

  const where: any = {};

  if (search) {
    where.OR = [
      { title: { contains: search } },
      { summary: { contains: search } },
    ];
  }
  if (category) where.category = category;
  if (sourcePlatform) where.sourcePlatform = sourcePlatform;
  if (isReviewed === "true") where.isReviewed = true;
  if (isReviewed === "false") where.isReviewed = false;
  if (status) where.status = status;

  const skip = (page - 1) * limit;

  const [news, total] = await Promise.all([
    prisma.dailyNews.findMany({
      where,
      include: {
        tags: { include: { tag: true } },
      },
      orderBy: { publishedAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.dailyNews.count({ where }),
  ]);

  return NextResponse.json({
    data: news,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.title || !body.summary) {
    return NextResponse.json(
      { error: "Missing required fields: title, summary" },
      { status: 400 }
    );
  }

  const news = await prisma.dailyNews.create({
    data: {
      title: body.title,
      summary: body.summary,
      url: body.url || "",
      sourcePlatform: body.sourcePlatform || "",
      sourceType: body.sourceType || "",
      category: body.category || "",
      publishedAt: body.publishedAt ? new Date(body.publishedAt) : new Date(),
      importanceScore: body.importanceScore || 1,
      status: "pending",
    },
  });

  return NextResponse.json({ data: news }, { status: 201 });
}
