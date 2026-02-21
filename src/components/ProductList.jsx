import { useParams, useNavigate } from "react-router-dom";
import samsungMobiles from "../data/Mobiles";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = samsungMobiles.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="p-6 bg-black text-white min-h-screen">
      <button onClick={() => navigate(-1)} className="mb-4 bg-purple-600 px-3 py-1 rounded">
        Back
      </button>

      <img src={product.image} alt={product.name} className="h-60 object-contain mb-4" />

      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p>{product.specs}</p>
      <p className="text-green-400 text-xl">₹{product.price}</p>
      <p>Brand: {product.brand}</p>
      <p>Category: {product.category}</p>
    </div>
  );
};

export default ProductDetails;
