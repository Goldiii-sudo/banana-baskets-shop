"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/format";

export function OrderStatusSelect({
  orderId,
  initialStatus,
}: {
  orderId: string;
  initialStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<OrderStatus>(
    (initialStatus as OrderStatus) ?? "PENDING",
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(next: OrderStatus) {
    setStatus(next);
    setSaving(true);
    setError(null);
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setSaving(false);
    if (!res.ok) {
      setError("Не удалось сохранить");
      return;
    }
    router.refresh();
  }

  return (
    <div className="mt-2 space-y-2">
      <select
        value={status}
        disabled={saving}
        onChange={(e) => handleChange(e.target.value as OrderStatus)}
        className="w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2"
      >
        {(Object.keys(ORDER_STATUSES) as OrderStatus[]).map((s) => (
          <option key={s} value={s}>
            {ORDER_STATUSES[s]}
          </option>
        ))}
      </select>
      {saving && <p className="text-xs text-neutral-500">Сохраняем…</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
