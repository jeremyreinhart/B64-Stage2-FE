import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Cart } from "./pages/Cart";
import { CartProvider } from "./context/CartProvider";

export const Header = () => {
  return (
    <div className="w-full flex gap-4 p-4 justify-center border-b">
      <Button asChild>
        <Link to="/">Home</Link>
      </Button>
      <Button asChild>
        <Link to="/products">Products Page</Link>
      </Button>
      <Button asChild>
        <Link to="/cart">Cart</Link>
      </Button>
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
