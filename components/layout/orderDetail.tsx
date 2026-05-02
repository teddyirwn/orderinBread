"use client";

import { MessageCircleMore } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Textarea } from "../ui/textarea";
import { useCartStore } from "@/store/useCartStore";

export default function OrderDetail() {
  const cart = useCartStore((s) => s.cart);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return (
    <>
      <div className=" mt-5 p-4 rounded-4xl bg-card shadow ">
        <h2 className="text-xl font-semibold">Order Details</h2>
        <div className="mt-2">
          <label htmlFor="name" className="text-sm font-semibold">
            Name
          </label>
          <Input
            name="name"
            id="name"
            placeholder="Your Name"
            className="p-5 bg-white"
          />
        </div>
        <div className="mt-2">
          <label htmlFor="address" className="text-sm font-semibold">
            Address
          </label>

          <Textarea
            name="address"
            id="address"
            placeholder="Your Address"
            className="p-5 bg-white"
          />
        </div>
        <div className="mt-2">
          <label htmlFor="phone" className="text-sm font-semibold">
            Phone
          </label>
          <Textarea
            name="phone"
            id="phone"
            placeholder="Your Phone Number"
            className="p-5 bg-white"
          />
        </div>
        <div className="mt-2">
          <label htmlFor="note" className="text-sm font-semibold">
            Note for the chef
          </label>
          <Textarea
            name="note"
            id="note"
            placeholder="Your Note for the chef"
            className="p-5 bg-white"
          />
        </div>
      </div>

      <div className="mt-5 shadow rounded-4xl  p-4 mb-20">
        <Table>
          <TableBody>
            <TableRow className="border-none">
              <TableCell className="font-medium">Subtotal</TableCell>
              <TableCell className="text-right">
                Rp{subtotal.toLocaleString("id-ID")}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Service Fee</TableCell>
              <TableCell className="text-right">
                Rp{(subtotal * 0.02).toLocaleString("id-ID")}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Total</TableCell>
              <TableCell className="text-right text-lg font-bold">
                Rp{(subtotal + subtotal * 0.02).toLocaleString("id-ID")}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell colSpan={2} className="pt-4 hover:bg-transparent">
                <Button
                  disabled={cart.length === 0}
                  className={`w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 sm:h-14 hidden sm:flex ${cart.length === 0 ? "cursor-not-allowed opacity-50" : ""}  `}
                >
                  <span>
                    <MessageCircleMore />
                  </span>
                  place order
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <hr />
      </div>
    </>
  );
}
