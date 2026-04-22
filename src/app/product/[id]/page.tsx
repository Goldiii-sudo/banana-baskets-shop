import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatRub } from "@/lib/format";
import { AddToCartButton } from "@/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-amber-200 bg-amber-50">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          unoptimized
        />
      </div>
      <div className="space-y-4">
        <Link
          href="/"
          className="text-sm text-amber-700 hover:text-amber-900"
        >
          ← Назад в каталог
        </Link>
        <h1 className="text-3xl font-bold sm:text-4xl">{product.name}</h1>
        <div className="text-3xl font-extrabold text-amber-700">
          {formatRub(product.priceRub)}
        </div>
        <p className="text-neutral-700">{product.description}</p>
        <dl className="grid grid-cols-2 gap-4 rounded-lg bg-white p-4 text-sm shadow-sm">
          <div>
            <dt className="text-neutral-500">Вес корзины</dt>
            <dd className="font-semibold">{product.weightKg} кг</dd>
          </div>
          <div>
            <dt className="text-neutral-500">В наличии</dt>
            <dd className="font-semibold">{product.stock} шт.</dd>
          </div>
        </dl>
        <div className="pt-2">
          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              priceRub: product.priceRub,
              imageUrl: product.imageUrl,
            }}
          />
        </div>
      </div>
    </div>
  );
}
