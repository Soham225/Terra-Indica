import { Link } from "react-router-dom";

export default function ProductItem({ product }) {
  return (
    <Link
      to={`/productdetails/${product.id}`}
      className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm cursor-pointer"
    >
      {/* Image */}
      <div className="h-40 md:h-60 bg-gray-50">
        <img
          className="h-full w-full object-cover"
          src={product.image}
          alt={product.name}
        />
      </div>

      {/* Content */}
      <div className="p-3 md:p-4">
        {/* Name + Price */}
        <div className="md:flex md:items-center md:justify-between md:gap-3">
          <div className="min-w-0">
            <h4 className="text-base md:text-lg font-semibold text-gray-900 truncate">
              {product.name}
            </h4>

            <p className="mt-1 text-xs md:text-sm text-gray-500 italic truncate">
              {product.scientificName}
            </p>
          </div>

          <p className="mt-2 md:mt-0 text-base md:text-lg font-semibold text-green-700">
            ₹{product.price}
          </p>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-2 text-sm leading-5 text-gray-600">
          {product.description}
        </p>

        {/* Bottom */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <span className="min-w-0 truncate text-xs font-medium text-gray-500">
            {product.plantType}
          </span>

          <span className="shrink-0 text-xs md:text-sm font-medium text-green-700">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
