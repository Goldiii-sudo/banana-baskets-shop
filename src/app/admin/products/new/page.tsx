import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Новый товар</h2>
      <ProductForm mode="create" />
    </div>
  );
}
