import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatRub } from "@/lib/format";
import { AddToCartButton } from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-br from-amber-200 via-yellow-100 to-amber-50 p-8 shadow-sm sm:p-12">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Свежие бананы в уютных корзинах 🍌
        </h1>
        <p className="mt-4 max-w-2xl text-base text-neutral-700 sm:text-lg">
          Отборные бананы от проверенных поставщиков, упакованные в плетёные
          корзины. Идеальный подарок, полезный перекус или украшение стола.
          Доставка по городу — в день заказа.
        </p>
        <Link
          href="#catalog"
          className="mt-6 inline-block rounded-lg bg-amber-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-amber-700"
        >
          Смотреть каталог
        </Link>
      </section>

      <section id="catalog" className="space-y-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Наши корзины</h2>
        {products.length === 0 ? (
          <p className="rounded-lg border border-dashed border-amber-300 bg-white p-6 text-center text-neutral-600">
            Товаров пока нет. Запустите сидер: <code>npm run db:seed</code>.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <Link
                  href={`/product/${p.id}`}
                  className="relative block aspect-[4/3] bg-amber-50"
                >
                  <Image
                    src={p.imageUrl}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    unoptimized
                  />
                </Link>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div>
                    <Link
                      href={`/product/${p.id}`}
                      className="text-lg font-semibold hover:text-amber-700"
                    >
                      {p.name}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
                      {p.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl font-bold text-amber-700">
                        {formatRub(p.priceRub)}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {p.weightKg} кг · в наличии: {p.stock}
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <AddToCartButton
                      product={{
                        id: p.id,
                        name: p.name,
                        priceRub: p.priceRub,
                        imageUrl: p.imageUrl,
                      }}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
