import ProductList from "../components/ProductList";

export default function Products() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold p-6">All Products</h1>

      <ProductList />
    </div>
  );
}
