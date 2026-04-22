import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  address: z.string().min(5, "Укажите адрес доставки"),
  phone: z.string().min(5, "Укажите телефон"),
  note: z.string().max(500).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(99),
      }),
    )
    .min(1, "Корзина пуста"),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Требуется вход" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Некорректные данные" },
      { status: 400 },
    );
  }

  const { address, phone, note, items } = parsed.data;

  const products = await prisma.product.findMany({
    where: { id: { in: items.map((i) => i.productId) } },
  });

  if (products.length !== items.length) {
    return NextResponse.json(
      { error: "Некоторые товары недоступны" },
      { status: 400 },
    );
  }

  let total = 0;
  const orderItems = items.map((i) => {
    const p = products.find((pp) => pp.id === i.productId)!;
    if (p.stock < i.quantity) {
      throw new Error(`Недостаточно товара "${p.name}" на складе`);
    }
    total += p.priceRub * i.quantity;
    return {
      productId: p.id,
      quantity: i.quantity,
      priceRub: p.priceRub,
    };
  });

  try {
    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId: session.user.id,
          totalRub: total,
          address,
          phone,
          note,
          status: "PENDING",
          items: { create: orderItems },
        },
        include: { items: true },
      });
      for (const it of orderItems) {
        await tx.product.update({
          where: { id: it.productId },
          data: { stock: { decrement: it.quantity } },
        });
      }
      return created;
    });
    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Не удалось создать заказ";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
