import { Info } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

type ProductDetailProps = {
  id: string;
  name: string;
  price: number;
  type: string;
  description: string;
  imageUrl: string;
};
export default function Productinfo({
  product,
}: {
  product: ProductDetailProps;
}) {
  return (
    <div className="w-full lg:w-1/2">
      <div className=" flex gap-3">
        <p className="px-5 py-1 bg-green-500 rounded-full  tracking-widest font-semibold text-sm">
          ORGANIC
        </p>
        <p className="px-5 py-1 bg-orange-500/50 rounded-full  tracking-widest font-semibold text-sm">
          BEST SELLER
        </p>
      </div>
      <div className="mt-6">
        <h1 className="text-4xl font-bold">{product.name}</h1>
        <p className="text-2xl font-bold text-secondary">
          Rp{product.price.toLocaleString("id-ID")}
        </p>
        <p className="text-orange-950 text-lg  tracking-wide mt-6">
          {product.description}
        </p>
      </div>

      <AddToCartButton product={product} />

      <div className=" mt-10 p-4 rounded-2xl bg-card">
        <div className="flex gap-2 ">
          <Info />
          <h3 className="text-lg font-semibold">About This Item</h3>
        </div>

        <p className="mt-6 tracking-wide text-sm">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad ducimus
          doloremque voluptate, in cum ipsum! Eveniet iusto quibusdam quo eum
          nesciunt modi suscipit, assumenda a voluptatem saepe id ex veritatis.
        </p>

        <div className="flex justify-between items-center mt-10 tracking-wide">
          <div>
            <h4 className="text-sm font-semibold">Ingredients</h4>
            <p className="text-sm">Lorem ipsum dolor sit, amet consectetur </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">Highlights</h4>
            <p className="text-sm">
              Lorem ipsum dolor sit, amet consectetur adipisicing{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
