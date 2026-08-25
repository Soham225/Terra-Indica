import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useCart } from "../context/CardContext";

export default function NavBar() {
  const { user, logOut } = useContext(AuthContext);
  const { totalItems } = useCart();

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between gap-3 px-3 sm:px-5 py-3">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
            Terra<span className="text-green-600">Indica</span>
          </h1>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            className="px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base text-gray-700 hover:bg-gray-100"
          >
            Home
          </Link>

          <Link
            to="/checkout"
            className="relative px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base text-gray-700 hover:bg-gray-100"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-1 right-0 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-green-600 text-white text-xs">
                {totalItems}
              </span>
            )}
          </Link>

          {user && (
            <Link
              to="/orders"
              className="hidden sm:block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Orders
            </Link>
          )}
        </div>

        {/* User */}
        <div className="flex items-center gap-2 shrink-0">
          {!user ? (
            <>
              <Link
                to="/auth"
                className="hidden sm:block px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
              >
                Sign in
              </Link>

              <Link
                to="/auth"
                className="px-3 sm:px-4 py-2 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700"
              >
                Sign up
              </Link>
            </>
          ) : (
            <>
              <p className="hidden lg:block text-sm text-gray-600 max-w-32 truncate">
                Welcome,{" "}
                <span className="font-medium text-gray-900">{user}</span>
              </p>

              <button
                onClick={logOut}
                className="px-3 sm:px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                Log out
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
