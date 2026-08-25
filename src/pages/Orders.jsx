import { Link } from "react-router-dom";
import { useCart } from "../context/CardContext";

export default function Orders() {
  const { orders } = useCart();

  if (orders.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-semibold text-gray-900">No orders yet</h1>

        <p className="text-gray-500 mt-2">
          Your completed orders will appear here.
        </p>

        <Link
          to="/"
          className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900">My Orders</h1>

          <p className="text-gray-500 mt-1">
            View your previous orders and their items.
          </p>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Order header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-5 border-b border-gray-200">
                <div>
                  <p className="font-semibold text-gray-900">
                    Order #{order.id}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">{order.date}</p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-sm text-gray-500">Total</p>

                  <p className="text-lg font-semibold text-green-700">
                    ₹{order.total}
                  </p>
                </div>
              </div>

              {/* Ordered items */}
              <div className="divide-y divide-gray-100">
                {order.items.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 px-6 py-4"
                  >
                    <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="font-medium text-gray-900">
                        {product.name}
                      </h2>

                      <p className="text-sm text-gray-500 italic">
                        {product.scientificName}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        ₹{product.price} × {product.quantity}
                      </p>
                    </div>

                    <p className="font-medium text-gray-900">
                      ₹{product.price * product.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* Order summary */}
              <div className="px-6 py-5 bg-gray-50 border-t border-gray-200">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{order.subtotal}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>Delivery</span>
                  <span>₹{order.delivery}</span>
                </div>

                <div className="flex justify-between font-semibold text-gray-900 mt-3 pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>₹{order.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
