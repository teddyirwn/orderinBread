"use client";

import { useEffect, useState } from "react";
import CartItem from "./cart-item";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";

export default function CartList() {
  const cart = useCartStore((s) => s.cart);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="flex flex-col gap-4 mt-5">
      {cart.length === 0 ? (
        <>
          <p className="text-center text-secondary">Your cart is empty.</p>
          <Link
            href="/menu"
            className="text-center text-primary hover:underline"
          >
            Continue Shopping
          </Link>
        </>
      ) : (
        cart.map((item, i) => <CartItem key={i} item={item} />)
      )}
    </div>
  );
}
