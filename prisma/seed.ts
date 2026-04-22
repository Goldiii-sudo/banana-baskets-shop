import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@bananas.local";
  const adminPassword = "admin12345";
  const userEmail = "user@bananas.local";
  const userPassword = "user12345";

  const adminHash = await bcrypt.hash(adminPassword, 10);
  const userHash = await bcrypt.hash(userPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN", password: adminHash, name: "Администратор" },
    create: {
      email: adminEmail,
      password: adminHash,
      name: "Администратор",
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: userEmail },
    update: { password: userHash, name: "Тестовый покупатель" },
    create: {
      email: userEmail,
      password: userHash,
      name: "Тестовый покупатель",
      role: "USER",
    },
  });

  const products = [
    {
      name: "Корзина «Мини» — 1 кг",
      description:
        "Компактная плетёная корзинка со свежими бананами весом 1 кг. Идеально для перекуса или небольшого подарка.",
      priceRub: 490,
      weightKg: 1,
      stock: 25,
      imageUrl:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&auto=format&fit=crop",
    },
    {
      name: "Корзина «Семейная» — 3 кг",
      description:
        "Большая корзина с отборными бананами — хватит на всю семью. 3 кг отборных плодов в удобной переноске.",
      priceRub: 1290,
      weightKg: 3,
      stock: 15,
      imageUrl:
        "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=800&auto=format&fit=crop",
    },
    {
      name: "Корзина «Премиум» — 5 кг",
      description:
        "Элитные бананы сорта Кавендиш в подарочной плетёной корзине с шёлковой лентой. Отличный подарок на любой праздник.",
      priceRub: 2190,
      weightKg: 5,
      stock: 8,
      imageUrl:
        "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=800&auto=format&fit=crop",
    },
    {
      name: "Корзина «Тропик» — микс",
      description:
        "Смесь обычных и красных бананов в одной корзине. Необычный подарок для любителей экзотики — 2 кг.",
      priceRub: 1590,
      weightKg: 2,
      stock: 12,
      imageUrl:
        "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=800&auto=format&fit=crop",
    },
    {
      name: "Корзина «Офис» — 4 кг",
      description:
        "Большая корзина для офиса или переговорной. 4 кг свежих бананов — заряд энергии на всю команду.",
      priceRub: 1790,
      weightKg: 4,
      stock: 10,
      imageUrl:
        "https://images.unsplash.com/photo-1566393028639-d108a42c46a7?w=800&auto=format&fit=crop",
    },
    {
      name: "Корзина «Эко» — 2 кг",
      description:
        "Органические бананы без обработки в натуральной корзине из ротанга. Для тех, кто выбирает осознанное питание.",
      priceRub: 990,
      weightKg: 2,
      stock: 18,
      imageUrl:
        "https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=800&auto=format&fit=crop",
    },
  ];

  for (const p of products) {
    const existing = await prisma.product.findFirst({ where: { name: p.name } });
    if (existing) {
      await prisma.product.update({ where: { id: existing.id }, data: p });
    } else {
      await prisma.product.create({ data: p });
    }
  }

  console.log("Seed done.");
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
  console.log(`User:  ${userEmail} / ${userPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
