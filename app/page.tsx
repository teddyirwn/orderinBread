import { Tab, TabContent, TabList, Tabs } from "@/components/common/tabs";
import Hero from "@/components/layout/Hero";
import ProductList from "@/components/product/product-list";
import { MENU_DATA } from "./data";

export default function Home() {
  return (
    <main className="flex min-h-screen  flex-col items-center sm:justify-between p-4 ">
      <Hero />
      <Tabs defaultValue="all">
        <TabList>
          <Tab value="all">All Items</Tab>
          <Tab value="food">Food</Tab>
          <Tab value="drinks">Drinks</Tab>
          <Tab value="snacks">Snacks</Tab>
        </TabList>

        <TabContent value="all">
          <ProductList data={Object.values(MENU_DATA).flat().slice(0, 5)} />
        </TabContent>
        <TabContent value="food">
          <ProductList data={MENU_DATA.makanan.slice(0, 5)} />
        </TabContent>
        <TabContent value="drinks">
          <ProductList data={MENU_DATA.minuman.slice(0, 5)} />
        </TabContent>
        <TabContent value="snacks">
          <ProductList data={MENU_DATA.snack.slice(0, 5)} />
        </TabContent>
      </Tabs>
    </main>
  );
}
