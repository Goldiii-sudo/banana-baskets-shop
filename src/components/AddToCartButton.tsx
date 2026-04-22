"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";

type Props = {
  product: {
    id: string;
    name: string;
    priceRub: number;
    imageUrl: string;
  };
};

export function AddToCartButton({ product }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({
      productId: product.id,
      name: product.name,
      priceRub: product.priceRub,
      imageUrl: product.imageUrl,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="w-full rounded-lg bg-amber-500 px-4 py-2 font-semibold text-white transition hover:bg-amber-600 active:bg-amber-700"
    >
      {added ? "Добавлено ✓" : "В корзину"}
    </button>
  );
}
