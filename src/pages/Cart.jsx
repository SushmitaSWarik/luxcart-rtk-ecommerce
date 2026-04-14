import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../features/cart/cartSlice";

export default function Cart() {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * 93 * item.quantity,
    0,
  );

  const tax = subtotal * 0.01;
  const total = subtotal + tax;

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

      {/* TABLE HEADER (desktop only) */}
      <div className="hidden md:grid grid-cols-4 font-semibold text-gray-600 border-b pb-2">
        <p>Product</p>
        <p className="text-center">Quantity</p>
        <p className="text-center">Price</p>
        <p className="text-right">Subtotal</p>
      </div>

      {/* ITEMS */}
      <div className="space-y-6 mt-4">
        {items.map(item => (
          <div
            key={item.id}
            className="
              bg-white p-4 rounded-xl shadow
              flex flex-col gap-4
              md:grid md:grid-cols-4 md:items-center
            "
          >
            {/* PRODUCT */}
            <div className="flex gap-4 items-center">
              <img
                src={item.image}
                className="h-16 w-16 object-contain border rounded"
              />

              <div className="flex flex-col">
                <h2 className="text-sm font-semibold line-clamp-2">
                  {item.title}
                </h2>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 text-xs mt-1 text-left"
                >
                  ✕ Remove
                </button>
              </div>
            </div>

            {/* MOBILE VIEW (Price + Qty together) */}
            <div className="flex justify-between items-center md:hidden">
              <p className="font-medium">₹ {(item.price * 93).toFixed(2)}</p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(decreaseQty(item.id))}
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQty(item.id))}
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
              </div>
            </div>

            {/* DESKTOP QUANTITY */}
            <div className="hidden md:flex justify-center items-center gap-2">
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                className="px-3 py-1 border rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => dispatch(increaseQty(item.id))}
                className="px-3 py-1 border rounded"
              >
                +
              </button>
            </div>

            {/* DESKTOP PRICE */}
            <p className="hidden md:block text-center font-medium">
              ₹ {(item.price * 93).toFixed(2)}
            </p>

            {/* SUBTOTAL */}
            <p className="text-right font-semibold">
              ₹ {(item.price * 93 * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* SUMMARY */}
      <div
        className="
        bg-gray-100 p-6 rounded-xl mt-8 space-y-2
        w-full md:max-w-md md:ml-auto
      "
      >
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹ {subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>₹ {tax.toFixed(2)}</span>
        </div>

        <hr />

        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹ {total.toFixed(2)}</span>
        </div>

        <button className="w-full bg-black text-white py-2 rounded mt-4 hover:bg-gray-800 transition">
          Checkout →
        </button>
      </div>
    </div>
  );
}