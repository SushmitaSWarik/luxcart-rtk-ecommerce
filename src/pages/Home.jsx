
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="
      h-[calc(100vh-64px)] 
      flex flex-col justify-center items-center text-center
      bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
      text-white px-6
      overflow-hidden
    "
    >
      <h1 className="text-4xl md:text-6xl font-bold mb-4">
        Discover Amazing Products
      </h1>

      <p className="text-lg md:text-xl mb-6 opacity-90">
        Shop the latest trends at unbeatable prices
      </p>

      <button
        onClick={() => navigate("/products")}
        className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
      >
        Shop Now
      </button>
    </div>
  );
}