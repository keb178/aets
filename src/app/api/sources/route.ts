import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const sources = await prisma.source.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json({ data: sources });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const source = await prisma.source.create({ data: body });
  return NextResponse.json({ data: source }, { status: 201 });
}
