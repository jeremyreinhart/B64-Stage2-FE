import { useCart } from "@/hooks/useCart";

export const Cart = () => {
  const { cartProduct, updateCartQty, removeProductCart, loading } = useCart();

  if (cartProduct.length === 0) {
    return (
      <p className="text-center mt-5 font-semibold text-xl">
        No Products In Cart
      </p>
    );
  }

  const totalPrice = cartProduct.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Cart</h1>

      {cartProduct.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-4"
        >
          <div>
            <p className="font-semibold">{item.title}</p>
            <p className="text-sm text-gray-500">Price: {item.price}</p>

            <input
              type="number"
              min={1}
              value={item.qty}
              onChange={(e) => updateCartQty(item.id, Number(e.target.value))}
              className="border px-2 py-1 w-20 mt-2"
            />
          </div>

          <div className="text-right">
            <p className="font-semibold">Subtotal: {item.price * item.qty}</p>

            <button
              onClick={() => removeProductCart(item.id)}
              className="text-red-500 mt-2"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="text-right mt-6 text-xl font-bold">
        Total: {totalPrice}
      </div>

      {loading && <p className="mt-4">Updating Cart...</p>}
    </div>
  );
};
