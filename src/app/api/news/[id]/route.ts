import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const news = await prisma.dailyNews.findUnique({
    where: { id },
    include: { tags: { include: { tag: true } } },
  });
  if (!news) {
    return NextResponse.json({ error: "News not found" }, { status: 404 });
  }
  return NextResponse.json({ data: news });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const news = await prisma.dailyNews.update({ where: { id }, data: body });
  return NextResponse.json({ data: news });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.dailyNews.delete({ where: { id } });
  return NextResponse.json({ data: null });
}
