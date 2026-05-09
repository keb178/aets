import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const event = await prisma.event.findFirst({
    where: {
      OR: [
        { slug: id },
        { id: id },
      ],
    },
    include: {
      tags: { include: { tag: true } },
      entities: { include: { entity: true } },
      sources: { include: { source: true } },
    },
  });

  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }

  // Get related events (same tags or entities)
  const tagIds = event.tags.map((t) => t.tagId);
  const relatedEvents = tagIds.length > 0
    ? await prisma.event.findMany({
        where: {
          id: { not: event.id },
          tags: { some: { tagId: { in: tagIds } } },
          status: "published",
        },
        take: 5,
        orderBy: { importanceScore: "desc" },
        include: {
          tags: { include: { tag: true } },
        },
      })
    : [];

  return NextResponse.json({ data: { ...event, relatedEvents } });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const event = await prisma.event.update({
    where: { id },
    data: body,
  });
  return NextResponse.json({ data: event });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.event.delete({ where: { id } });
  return NextResponse.json({ data: null });
}
