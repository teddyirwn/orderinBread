import ProductGalery from "./product-galery";
import Productinfo from "./product-info";

type ProductDetailProps = {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  imageUrl: string;
};

export default function ProductDetail({
  product,
}: {
  product: ProductDetailProps;
}) {
  return (
    <div className="w-full max-w-full h-full p-3 mx-2 lg:flex lg:gap-10">
      <ProductGalery name={product.name} imageUrl={product.imageUrl} />
      <Productinfo product={product} />
    </div>
  );
}
