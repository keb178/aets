import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const [
    eventCount,
    publishedEventCount,
    newsCount,
    pendingNewsCount,
    sourceCount,
    entityCount,
    tagCount,
  ] = await Promise.all([
    prisma.event.count(),
    prisma.event.count({ where: { status: "published" } }),
    prisma.dailyNews.count(),
    prisma.dailyNews.count({ where: { status: "pending" } }),
    prisma.source.count(),
    prisma.entity.count(),
    prisma.tag.count(),
  ]);

  // Get today's additions
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayEvents = await prisma.event.count({
    where: { createdAt: { gte: today } },
  });
  const todayNews = await prisma.dailyNews.count({
    where: { createdAt: { gte: today } },
  });

  return NextResponse.json({
    data: {
      eventCount,
      publishedEventCount,
      newsCount,
      pendingNewsCount,
      sourceCount,
      entityCount,
      tagCount,
      todayEvents,
      todayNews,
    },
  });
}
