"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";

type productCartProps = {
  product: {
    id: string;
    name: string;
    price: number;
    type: string;
    description: string;
    imageUrl: string;
  };
};

export default function ProductCart({ product }: productCartProps) {
  const addToCart = useCartStore((s) => s.addToCart);

  const handelAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <Link
      href={`/menu/${product.id}`}
      className="shadow-2xl max-w-96 rounded-2xl p-4 bg-card cursor-pointer"
      key={product.id}
    >
      <div className="w-full h-60 rounded-2xl overflow-hidden mb-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="text-start ">
        <h3 className="font-bold">{product.name}</h3>
        <p className="text-gray-600">{product.description}</p>
        <p className="font-bold">Rp {product.price.toLocaleString()}</p>
      </div>
      <div>
        <Button
          className="w-full bg-secondary/50 py-4 text-secondary-foreground hover:bg-secondary/90 mt-4"
          onClick={(e) => {
            handelAddToCart(e);
          }}
        >
          Add to Cart
        </Button>
      </div>
    </Link>
  );
}
