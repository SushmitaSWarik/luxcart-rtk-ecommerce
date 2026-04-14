import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div
      className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center border-b border-gray-800"
    >
      {/* Logo */}
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        FluxCart
      </h1>

      {/* Right Side Buttons */}
      <div className="flex gap-6">
        <button onClick={() => navigate("/")} className="hover:text-gray-300">
          Home
        </button>

        <button onClick={() => navigate("/products")}>Products</button>

        <button
          onClick={() => navigate("/cart")}
          className="hover:text-gray-300"
        >
          Cart
        </button>
      </div>
    </div>
  );
}