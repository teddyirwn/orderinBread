import CartList from "@/components/cart/cart-list";
import ButtonOrder from "@/components/common/buttonOrder";
import OrderDetail from "@/components/layout/orderDetail";
import { Input } from "@/components/ui/input";
import { InputGroup } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "View and manage your shopping cart items.",
};

export default function CartPage() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">Review Your Order</h1>
      <div className="lg:flex">
        <div className="flex-1">
          <CartList />
        </div>
        <div className="lg:ml-10 mt-5 flex-1 lg:mt-0">
          <OrderDetail />
          <ButtonOrder />
        </div>
      </div>
    </div>
  );
}
