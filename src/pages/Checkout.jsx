import { useNavigate } from "react-router-dom";
import { GetProductById } from "../data/products";
import { useCart } from "../context/CardContext";

export default function CheckoutPage() {
  const navigate = useNavigate();

  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    placeOrder,
  } = useCart();

  const cartProducts = cartItems
    .map((item) => {
      const product = GetProductById(item.id);

      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
      };
    })
    .filter(Boolean);

  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const delivery = subtotal > 0 ? 50 : 0;

  const total = subtotal + delivery;

  function handlePlaceOrder() {
    placeOrder();
    navigate("/orders");
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-semibold text-gray-900">
          Your cart is empty
        </h1>

        <p className="text-gray-500 mt-2">
          Add some plants to your cart first.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-6 px-6 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart */}
          <div className="lg:col-span-2 space-y-4">
            {cartProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl p-5 shadow-sm flex flex-col sm:flex-row gap-5"
              >
                {/* Image */}
                <div className="w-full sm:w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Product information */}
                <div className="flex-1">
                  <div className="flex justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {product.name}
                      </h2>

                      <p className="text-sm italic text-gray-500">
                        {product.scientificName}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-900">
                      ₹{product.price * product.quantity}
                    </p>
                  </div>

                  <p className="text-gray-500 text-sm mt-2">
                    ₹{product.price} each
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => decreaseQuantity(product.id)}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        −
                      </button>

                      <span className="px-5 py-2 border-x border-gray-300">
                        {product.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(product.id)}
                        className="px-4 py-2 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Clear cart
            </button>
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-xl p-6 shadow-sm h-fit">
            <h2 className="text-xl font-semibold text-gray-900">
              Order Summary
            </h2>

            <div className="border-b border-gray-200 my-5" />

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between text-gray-600 mt-3">
              <span>Delivery</span>
              <span>₹{delivery}</span>
            </div>

            <div className="border-b border-gray-200 my-5" />

            <div className="flex justify-between text-lg font-semibold text-gray-900">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* Place Order */}
            <button
              onClick={handlePlaceOrder}
              className="w-full mt-6 py-3 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800"
            >
              Place Order
            </button>

            {/* Continue Shopping */}
            <button
              onClick={() => navigate("/")}
              className="w-full mt-3 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
