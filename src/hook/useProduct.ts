import { useQuery } from "@tanstack/react-query";

// نوع محصول
export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

// فچ واقعی محصولات با pagination
const fetchProducts = async ({ page, limit }: { page: number; limit: number }): Promise<Product[]> => {
  const skip = (page - 1) * limit;
  const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
  const data = await res.json();

  // تطبیق داده‌ها با Product interface
  const products: Product[] = data.products.map((p: any) => ({
    id: p.id,
    name: p.title,
    price: p.price.toFixed(2),
    image: p.images[0],
  }));

  return products;
};

// کاستوم هوک React Query
export const useProducts = (page: number, limit: number = 20) => {
  const query = useQuery<Product[], Error>({
    queryKey: ["products", page, limit],
    queryFn: () => fetchProducts({ page, limit }),
    //@ts-ignore
    keepPreviousData: true,
  });

  return query;
};
