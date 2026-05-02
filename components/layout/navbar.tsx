"use client";

import { useCartStore } from "@/store/useCartStore";
import {
  ClipboardList,
  Heart,
  ShoppingBag,
  ShoppingCart,
  Utensils,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarComponent() {
  const pathname = usePathname();
  const cart = useCartStore((s) => s.cart);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartPage = pathname === "/cart";

  const dataNav = [
    { name: "Menu", href: "/menu", icon: <Utensils size={18} /> },
    { name: "Favorites", href: "/favorites", icon: <Heart size={18} /> },
    { name: "Orders", href: "/orders", icon: <ClipboardList size={18} /> },
    { name: "Cart", href: "/cart", icon: <ShoppingBag size={18} /> },
  ];

  return (
    <>
      <nav className="w-full z-50 sm:px-10 flex items-center justify-between py-4 shadow sticky top-0 px-5 bg-secondary-foreground ">
        <Link href="/">
          <h1 className="text-xl sm:text-2xl font-bold text-primary">
            The Daily Crust
          </h1>
        </Link>

        <div className="flex space-x-10 items-center text-medium font-medium text-gray-700 sm:mr-10">
          {dataNav.slice(0, 3).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg font-medium sm:flex hidden flex-col items-center ${
                  isActive ? "text-primary " : "text-gray-700 "
                } md:hover:text-primary transition-colors duration-200`}
              >
                <span>{item.name}</span>
              </Link>
            );
          })}
          <Link href="/cart" className="relative">
            <ShoppingCart size={18} className="text-primary" />
            {cartItemCount > 0 && (
              <div className=" h-5 w-5 rounded-full bg-secondary absolute -top-2 -right-5 flex items-center justify-center text-white text-xs">
                {cartItemCount}
              </div>
            )}
          </Link>
        </div>
      </nav>
      <div
        className={`${cartPage ? "hidden" : ""}
          sm:hidden  fixed bottom-0 left-0 right-0  justify-between shadow-md rounded-tl-4xl rounded-tr-4xl items-center px-6 h-20 py-2  bg-card  flex   z-50`}
      >
        {dataNav.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-xs flex flex-col items-center ${
                isActive ? "text-primary " : "text-gray-700 "
              } md:hover:text-primary transition-colors duration-200`}
            >
              <span
                className={`rounded-full p-3 ${isActive ? "text-primary bg-primary/10 " : "text-gray-700"}`}
              >
                {item.icon}
              </span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
