import { ProductCard } from "@/components/ProductCard";
import { api } from "@/services/api";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

type ProductType = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
};

export const Products = () => {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const debouncedProduct = useDebounce(search, 500);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await api.get("products");

        const filtered = res.data.filter((product: ProductType) =>
          product.title.toLowerCase().includes(debouncedProduct.toLowerCase())
        );

        setProducts(filtered);
      } catch (error) {
        console.error("Gagal fetch product", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedProduct]);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4 text-center">Products</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-4 py-2 w-full mb-6 rounded"
      />

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-center">Product tidak ditemukan</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              image={product.image}
              description={product.description}
            />
          ))}
        </div>
      )}
    </div>
  );
};
