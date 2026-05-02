import { MENU_DATA } from "@/app/data";
import ProductCart from "./product-cart";


type ProductListProps = {
    data: {
        id: string;
        name: string;
        price: number;
        type: string;
        description: string;
        imageUrl: string;
    }[]
}
export default function ProductList({data}: ProductListProps) {
    const allProducts = Object.values(MENU_DATA).flat();
    return (
    <div className="gap-4  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-10">
            {data.map((product) => (
            <ProductCart key={product.id} product={product} />
        ))}
    </div>
);
}

