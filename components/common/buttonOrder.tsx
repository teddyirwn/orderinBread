"use client";

import { MessageCircleMore, ShoppingBag } from "lucide-react";
import { Button } from "../ui/button";
import { useCartStore } from "@/store/useCartStore";

export default function ButtonOrder() {
  const cart = useCartStore((s) => s.cart);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const item = cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <div className="fixed right-0 left-0 bottom-0 sm:hidden bg-card h-40 rounded-t-4xl p-4">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-gray-500 font-bold text-xs">Total Amount</h3>
          <p className="text-xl font-bold text-secondary">${totalAmount}</p>
        </div>
        <div className="rounded-full bg-orange-50  px-4 flex items-center gap-2">
          <span>
            <ShoppingBag className="w-3 h-3" />
          </span>
          <span className="text-xs font-semibold">{item} Items</span>
        </div>
      </div>
      <div className=" w-full">
        <Button
          className={`w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 ${cart.length === 0 ? "cursor-not-allowed opacity-50" : ""}`}
        >
          <span>
            <MessageCircleMore />
          </span>
          place order
        </Button>
      </div>
    </div>
  );
}
