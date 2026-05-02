import { Tab, TabContent, TabList, Tabs } from "@/components/common/tabs";
import ProductList from "@/components/product/product-list";
import { MENU_DATA } from "../data";

export default function MenuPage() {
  return (
    <div className="max-w-full w-full ">
      <div className="w-full flex flex-col justify-center  items-center mt-5 px-4 ">
        <div className="lg:w-1/2">
          <h1 className="text-4xl font-semibold text-center">Our Full Menu</h1>
          <p className="text-center mt-4 text-secondary font-medium tracking-wide">
            Every loaf is a labor of love. Experience the crunch of
            slow-fermented crusts and the delicate layers of our hand-rolled
            pastries, baked fresh before the sun rises.
          </p>
        </div>
      </div>
      <Tabs defaultValue="all">
        <div className="sticky top-0 z-10   pt-20 bg-background">
          <TabList>
            <Tab value="all">All Items</Tab>
            <Tab value="food">Food</Tab>
            <Tab value="drinks">Drinks</Tab>
            <Tab value="snacks">Snacks</Tab>
          </TabList>
        </div>
        <div className="p-4">
          <TabContent value="all">
            <ProductList data={Object.values(MENU_DATA).flat()} />
          </TabContent>
          <TabContent value="food">
            <ProductList data={MENU_DATA.makanan} />
          </TabContent>
          <TabContent value="drinks">
            <ProductList data={MENU_DATA.minuman} />
          </TabContent>
          <TabContent value="snacks">
            <ProductList data={MENU_DATA.snack} />
          </TabContent>
        </div>
      </Tabs>
    </div>
  );
}
