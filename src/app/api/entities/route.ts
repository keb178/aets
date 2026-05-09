import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "50");
  const type = searchParams.get("type") || "";

  const where: any = {};
  if (type) where.entityType = type;

  const skip = (page - 1) * limit;

  const [entities, total] = await Promise.all([
    prisma.entity.findMany({
      where,
      orderBy: { name: "asc" },
      skip,
      take: limit,
    }),
    prisma.entity.count({ where }),
  ]);

  return NextResponse.json({
    data: entities,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const entity = await prisma.entity.create({ data: body });
  return NextResponse.json({ data: entity }, { status: 201 });
}
