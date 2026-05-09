import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const entity = await prisma.entity.findFirst({
    where: {
      OR: [
        { slug: id },
        { id: id },
      ],
    },
    include: {
      events: {
        include: {
          event: {
            include: { tags: { include: { tag: true } } },
          },
        },
        orderBy: { event: { eventDate: "desc" } },
      },
    },
  });

  if (!entity) {
    return NextResponse.json({ error: "Entity not found" }, { status: 404 });
  }

  return NextResponse.json({ data: entity });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const entity = await prisma.entity.update({ where: { id }, data: body });
  return NextResponse.json({ data: entity });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.entity.delete({ where: { id } });
  return NextResponse.json({ data: null });
}
