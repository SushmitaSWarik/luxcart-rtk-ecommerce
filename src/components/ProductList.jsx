import { useGetProductsQuery } from "../features/api/productApi";
import ProductCard from "./ProductCard";
import Loader from "./Loader";

export default function ProductList() {
  const { data, isLoading, error } = useGetProductsQuery();

  if (isLoading) return <Loader />;
  if (error) return <p className="text-center text-red-500">Error...</p>;

  return (
    <div
      className="
      grid gap-6 p-6
      grid-cols-1 
      sm:grid-cols-2 
      md:grid-cols-3 
      lg:grid-cols-4
    "
    >
      {data.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
