import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get cart items
  const { items } = useSelector(state => state.cart);

  // Check if product already in cart
  const isInCart = items.some(item => item.id === product.id);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="bg-gray-100 p-4 flex justify-center items-center h-48">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-grow">
        {/* Title */}
        <h2 className="font-semibold text-sm line-clamp-2">{product.title}</h2>

        {/* Description */}
        <p className="text-gray-500 text-xs line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          ⭐ {product.rating?.rate}
          <span className="text-gray-400 text-xs">
            ({product.rating?.count})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-lg font-bold text-black">
            {/* ₹ {product.price} */}₹ {(product.price * 93).toFixed(2)}
          </span>

          <span className="text-gray-400 line-through text-sm">
                      ₹ {(product.price *93 * 1.3).toFixed(2)}
                      
          </span>
        </div>

        {/* 🔥 BUTTON */}
        <button
          onClick={() => {
            if (!isInCart) {
              dispatch(addToCart(product)); // add item
            } else {
              navigate("/cart"); // go to cart
            }
          }}
          className={`w-full py-2 rounded mt-2 transition text-white ${
            isInCart
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isInCart ? "Go to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}