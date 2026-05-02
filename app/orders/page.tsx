import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function OrdersPage() {
  return (
    <div className="max-w-full w-full p-4">
      <div className="mt-5 ">
        <p className="text-sm">ORDER HISTORY</p>
        <h1 className="text-4xl font-semibold mt-3">Your Orders</h1>
      </div>
      <div className="flex justify-between items-center mt-5">
        <h3 className="text-lg font-medium">Active Orders</h3>
        <span className="px-3 py-1 rounded-2xl bg-secondary/20 text-sm tracking-wide font-medium text-secondary">
          1 in progress
        </span>
      </div>

      <div className="p-4 bg-card/30 flex flex-col gap-4 rounded-lg mt-5 sm:flex-row">
        <div className="w-full sm:w-1/3 h-32 rounded-2xl bg-muted">
          {/* <img
            src=""
            alt=""
            className="w-full h-full object-cover rounded-2xl"
          /> */}
        </div>
        <div className="w-full sm:w-2/3">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-lg font-semibold">Order Title</h1>
              <p>lore ipsum dolor sit amet</p>
            </div>
            <span className="px-3 py-1 rounded-2xl bg-secondary/20 text-sm tracking-wide font-medium text-secondary">
              $19.99
            </span>
          </div>

          <div className="mt-5">
            <ol className="list-disc  flex justify-around items-center text-primary ">
              <li></li>
              <li></li>
              <li></li>
              <li className="text-primary/50"></li>
            </ol>
            <Progress value={60} className="w-full" />
            <ul className="flex justify-around gap-5 text-[10px]">
              <li>Confirmed</li>
              <li>Baking</li>
              <li className="text-primary">On the way</li>
              <li>Delivered</li>
            </ul>
          </div>

          <div className="flex justify-around sm:justify-start gap-2 mt-5">
            <Button className="w-1/2 sm:w-auto h-12 bg-secondary hover:scale-105">
              Track On Map
            </Button>
            <Button className="w-1/2 sm:w-auto h-12 bg-secondary/20 text-black hover:scale-105">
              Track On Map
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
