import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { GetProductById } from "../data/products";
import { useCart } from "../context/CardContext";

export default function ProductDeatils() {
  const [product, setProduct] = useState(null);
  const [added, setAdded] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  useEffect(() => {
    const foundProduct = GetProductById(id);

    if (!foundProduct) {
      navigate("/");
      return;
    }

    setProduct(foundProduct);
  }, [id, navigate]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  function handleAddToCart() {
    addToCart(product.id);
    setAdded(true);
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Image */}
            <div className="flex items-center justify-center bg-gray-50 rounded-xl p-6">
              <img
                src={product.image}
                alt={product.name}
                className="w-full max-w-lg h-96 object-contain rounded-lg"
              />
            </div>

            {/* Product information */}
            <div className="flex flex-col justify-center">
              <p className="text-sm text-green-600 font-medium mb-2">
                {product.plantType}
              </p>

              <h1 className="text-4xl font-semibold text-gray-900">
                {product.name}
              </h1>

              <p className="text-lg italic text-gray-500 mt-2">
                {product.scientificName}
              </p>

              <div className="border-b border-gray-200 my-6" />

              <p className="text-3xl font-bold text-gray-900">
                ₹{product.price}
              </p>

              <p className="text-gray-600 leading-7 mt-5">
                {product.description}
              </p>

              <button
                onClick={handleAddToCart}
                className="mt-8 w-full md:w-fit px-8 py-3 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800"
              >
                Add to Cart
              </button>

              {/* Success message */}
              {added && (
                <div className="mt-3 text-sm text-green-700">
                  ✓ {product.name} added to cart
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="mt-12 border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Plant Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Detail label="Found In" value={product.foundIn} />
              <Detail label="Growth Time" value={product.growthTime} />
              <Detail label="Plant Type" value={product.plantType} />
              <Detail label="Sunlight" value={product.sunlight} />
              <Detail label="Water" value={product.water} />
              <Detail label="Height" value={product.height} />
              <Detail label="Difficulty" value={product.difficulty} />
              <Detail label="Uses" value={product.uses} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="border border-gray-200 rounded-xl p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>

      <p className="font-medium text-gray-900">{value}</p>
    </div>
  );
}
