import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Редактирование товара</h2>
      <ProductForm
        mode="edit"
        productId={product.id}
        initial={{
          name: product.name,
          description: product.description,
          priceRub: product.priceRub,
          imageUrl: product.imageUrl,
          weightKg: product.weightKg,
          stock: product.stock,
        }}
      />
    </div>
  );
}
