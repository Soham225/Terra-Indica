import tree from "../assets/tree.png";
import ProductItem from "../components/Product";
import { GetProducts } from "../data/products";

export default function HomePage() {
  const products = GetProducts();

  return (
    <div className="flex flex-col gap-4 justify-center items-center md:mt-20 text-center">
      <h1 className="text-3xl md:text-5xl font-bold">
        Welcome to <span className="text-green-600">Terra Indica</span>
      </h1>
      <div>
        <img className="h-60 w-60" src={tree} alt="pic" />
      </div>
      <p className="text-shadow-xs font-semibold text-gray-800 text-balance max-w-md p-4">
        We take the guesswork out of plant parenting. Our growers select only
        the strongest, most vibrant foliage, packing them securely so they
        arrive at your doorstep happy and ready to thrive.{" "}
        <span className="text-indigo-800">
          From low-light living room statement pieces to sun-loving patio
          blooms, find your perfect match today
        </span>
      </p>

      <h2 className="text-3xl font-bold border p-2 rounded-md">
        Explore Our <span className="text-green-600">Products</span>{" "}
      </h2>

      <div className="w-full grid grid-cols-2 md:grid-cols-4 mt-4 p-4 gap-6">
        {products.map((product) => (
          <ProductItem product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}
