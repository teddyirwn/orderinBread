import { useCartStore } from "@/store/useCartStore";
import ButtonQty from "../common/buttonQty";
import { Trash } from "lucide-react";

type CartItemProps = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
};
export default function CartItem({ item }: { item: CartItemProps }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  return (
    <div className="p-4 rounded-4xl   bg-card justify-start flex items-start">
      <div className="w-24 h-24 bg-muted rounded-lg">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="object-cover w-full h-full rounded-3xl"
        />
      </div>
      <div className="ml-4 w-10/12  ">
        <h2 className="text-lg font-semibold">{item.name}</h2>
        <p className="text-lg font-bold">Rp{item.price.toFixed(0)}</p>
        <div className="w-full mt-2 flex justify-end">
          <ButtonQty
            quantity={item.quantity}
            setQuantity={(q) => updateQuantity(item.id, q)}
          />
          <button
            onClick={() => useCartStore.getState().removeFromCart(item.id)}
            className="ml-4 p-2 bg-red-200 text-white rounded-md hover:bg-red-600 transition-all ease-in-out"
          >
            <Trash />
          </button>
        </div>
      </div>
    </div>
  );
}
