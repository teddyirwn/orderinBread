"use client";

export default function ButtonQty({
  quantity,
  setQuantity,
}: {
  quantity: number;
  setQuantity: (value: number) => void;
}) {
  return (
    <div className="flex gap-6 py-2 bg-primary/50 rounded-full w-max px-3  items-center font-semibold">
      <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>

      <span>{quantity}</span>

      <button onClick={() => setQuantity(quantity + 1)}>+</button>
    </div>
  );
}
