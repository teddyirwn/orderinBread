import { MENU_DATA } from "@/app/data";
import ProductDetail from "@/components/product/detail/product-detail";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Menu",
};

export default async function DetailMenuPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const allProducts = Object.values(MENU_DATA).flat();

  const product = allProducts.find((i) => i.id === id);

  if (!product) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <p>Product not found</p>
      </div>
    );
  }

  return (
    <>
      <ProductDetail product={product} />
    </>
  );
}
