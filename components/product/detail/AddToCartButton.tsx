"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useCartStore } from "@/store/useCartStore";
import ButtonQty from "@/components/common/buttonQty";
import { toast } from "sonner";

type Product = {
  id: string;
  name: string;
  price: number;
  type: string;
  description: string;
  imageUrl: string;
};

export default function AddToCartButton({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const addToCart = useCartStore((state) => state.addToCart);

  const sentToSheet = async (product: Product, quantity: number) => {
    try {
      await fetch("/api/sheet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: "guest",
          productId: product.id,
          quantity,
        }),
      });
    } catch (error) {
      console.error("Error sending data to Google Sheets:", error);
    }
  };

  const handleAddToCart = async () => {
    if (quantity < 1) return;
    addToCart(product, quantity);
    await sentToSheet(product, quantity);
    setQuantity(1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="mt-10 flex gap-4 items-center lg:justify-start justify-center w-full">
      <ButtonQty quantity={quantity} setQuantity={setQuantity} />
      <div className=" w-1/2 sm:w-9/12 lg:w-1/3">
        <Button
          className="w-full h-12 sm:h-14 rounded-full  font-semibold text-md cursor-pointer bg-secondary"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
