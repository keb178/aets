import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const tags = await prisma.tag.findMany({
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ data: tags });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const tag = await prisma.tag.create({ data: body });
  return NextResponse.json({ data: tag }, { status: 201 });
}
