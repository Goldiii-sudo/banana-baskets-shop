import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAdminApi } from "@/lib/admin";

const schema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().min(1).max(2000),
  priceRub: z.number().int().min(0),
  imageUrl: z.string().url(),
  weightKg: z.number().min(0),
  stock: z.number().int().min(0),
});

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminApi())) {
    return NextResponse.json({ error: "Доступ запрещён" }, { status: 403 });
  }
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Некорректные данные" },
      { status: 400 },
    );
  }
  const product = await prisma.product.update({
    where: { id },
    data: parsed.data,
  });
  return NextResponse.json({ product });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminApi())) {
    return NextResponse.json({ error: "Доступ запрещён" }, { status: 403 });
  }
  const { id } = await params;
  const used = await prisma.orderItem.findFirst({ where: { productId: id } });
  if (used) {
    return NextResponse.json(
      { error: "Нельзя удалить товар, который уже есть в заказах" },
      { status: 400 },
    );
  }
  await prisma.product.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
