import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 from-slate-50 to-slate-200">
      <div className="text-center max-w-2xl px-6">
        <h1 className="text-5xl font-extrabold mb-4 text-slate-800">
          Welcome to Mini Store 🛒
        </h1>

        <p className="text-lg text-slate-600 mb-8">
          Temukan berbagai produk terbaik dengan harga terjangkau. Belanja
          mudah, cepat, dan nyaman.
        </p>

        <div className="flex justify-center gap-4">
          <Button
            asChild
            className="px-8 py-6 text-lg transition
                       hover:scale-105 active:scale-95"
          >
            <Link to="/products">Explore Products</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="px-8 py-6 text-lg transition
                       hover:bg-slate-100"
          >
            <Link to="/cart">View Cart</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
