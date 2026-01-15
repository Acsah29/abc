import { useParams, Outlet, Link } from "react-router-dom";

export default function ProductDetails() {
  const { productId } = useParams();

  return (
    <div>
      <h2>Product Details - ID: {productId}</h2>
      <p>Product description and pricing info go here.</p>
      <Link to="reviews">View Reviews</Link>

      
      <Outlet />
    </div>
  );
}