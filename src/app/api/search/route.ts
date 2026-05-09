import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const type = searchParams.get("type") || "all";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  if (!q) {
    return NextResponse.json({ data: [], pagination: { page, limit, total: 0, totalPages: 0 } });
  }

  const skip = (page - 1) * limit;
  let results: any[] = [];
  let total = 0;

  if (type === "all" || type === "event") {
    const where = {
      status: "published",
      OR: [
        { title: { contains: q } },
        { summary: { contains: q } },
        { content: { contains: q } },
      ],
    };
    const [events, eventCount] = await Promise.all([
      prisma.event.findMany({
        where,
        include: {
          tags: { include: { tag: true } },
          entities: { include: { entity: true } },
        },
        skip: type === "event" ? skip : 0,
        take: type === "event" ? limit : limit,
        orderBy: { importanceScore: "desc" },
      }),
      prisma.event.count({ where }),
    ]);
    results.push(...events.map((e) => ({ ...e, _type: "event" })));
    total += eventCount;
  }

  if (type === "all" || type === "news") {
    const where = {
      status: "published",
      OR: [
        { title: { contains: q } },
        { summary: { contains: q } },
      ],
    };
    const [news, newsCount] = await Promise.all([
      prisma.dailyNews.findMany({
        where,
        include: { tags: { include: { tag: true } } },
        skip: type === "news" ? skip : 0,
        take: type === "news" ? limit : limit,
        orderBy: { importanceScore: "desc" },
      }),
      prisma.dailyNews.count({ where }),
    ]);
    results.push(...news.map((n) => ({ ...n, _type: "news" })));
    total += newsCount;
  }

  if (type === "all" || type === "entity") {
    const where = {
      OR: [
        { name: { contains: q } },
        { summary: { contains: q } },
      ],
    };
    const [entities, entityCount] = await Promise.all([
      prisma.entity.findMany({
        where,
        skip: type === "entity" ? skip : 0,
        take: type === "entity" ? limit : limit,
      }),
      prisma.entity.count({ where }),
    ]);
    results.push(...entities.map((e) => ({ ...e, _type: "entity" })));
    total += entityCount;
  }

  // Sort combined results by importance (events and news have importanceScore)
  results.sort((a, b) => (b.importanceScore || 0) - (a.importanceScore || 0));

  return NextResponse.json({
    data: results.slice(0, limit),
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}
