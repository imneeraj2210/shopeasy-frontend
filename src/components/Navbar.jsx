import {
  Link,
  NavLink,
  useNavigate
} from "react-router-dom";

import {
  useState,
  useEffect
} from "react";
import { isAdmin, isAuthenticated, clearAuth } from "../services/auth";

function Navbar() {
  const navigate =
    useNavigate();

  const [isLoggedIn,
    setIsLoggedIn] =
    useState(
      isAuthenticated()
    );

  const [isAdminUser,
    setIsAdminUser] =
    useState(
      isAdmin()
    );

  const [cartCount,
    setCartCount] =
    useState(0);

  const updateAuthState = () => {
  setIsLoggedIn(
    isAuthenticated()
  );

  setIsAdminUser(
    isAdmin()
  );
};

const navLinkClass = `
  text-slate-300
  hover:text-white
  font-medium
  transition-all
  duration-200
`;

useEffect(() => {
  const updateCart = () => {
    const cart =
      JSON.parse(
        localStorage.getItem(
          "cart"
        )
      ) || [];

    setCartCount(
      cart.length
    );
  };

  window.addEventListener(
    "storage",
    updateAuthState
  );

  window.addEventListener(
    "cartUpdated",
    updateCart
  );

  updateAuthState();
  updateCart();

  return () => {
    window.removeEventListener(
      "storage",
      updateAuthState
    );

    window.removeEventListener(
      "cartUpdated",
      updateCart
    );
  };
}, []);

  const handleLogout =
    () => {
      clearAuth();
      localStorage.removeItem(
        "cart"
      );
      
      setIsLoggedIn(false);
      setIsAdminUser(false);

      window.dispatchEvent(
        new Event(
          "cartUpdated"
        )
      );

      navigate("/");
    };

return (
    <nav
      className="
        sticky
        top-0
        z-50
        bg-gradient-to-r
        from-slate-950
        to-slate-900
        shadow-lg
        border-b
        border-slate-800
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          flex
          justify-between
          items-center
        "
      >
        {/* Logo */}

        <Link
          to="/"
          className="
            flex
            items-center
            gap-2
            text-2xl
            font-extrabold
            tracking-tight
            text-white
            hover:text-blue-400
            transition
          "
        >
          🛒
          <span>ShopEasy</span>
        </Link>

        {/* Menu */}

        <div
          className="
            flex
            items-center
            gap-6
          "
        >
          {!isAdminUser && !isLoggedIn && (
  <>
    <Link
      to="/"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
        duration-200
      "
    >
      Home
    </Link>

    <Link
      to="/products"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
        duration-200
      "
    >
      Products
    </Link>

    <Link
      to="/login"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
        duration-200
      "
    >
      Login
    </Link>

    <Link
      to="/register"
      className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        font-semibold
        px-5
        py-2.5
        rounded-xl
        shadow-md
        hover:shadow-lg
        transition-all
        duration-200
      "
    >
      Create Account
    </Link>
  </>
)}

          {!isAdminUser && isLoggedIn && (
            <>
              <Link to="/" className={navLinkClass}>
  Home
</Link>

             <Link to="/products" className={navLinkClass}>
  Products
</Link>

              <Link
                to="/cart"
                className="
                  relative
                  text-slate-200
                  hover:text-white
                  transition
                  font-medium
                "
              >
                Cart

                {cartCount > 0 && (
                  <span
                    className="
                      absolute
                      -top-2
                      -right-4
                      bg-red-500
                      text-white
                      text-xs
                      px-2
                      py-0.5
                      rounded-full
                    "
                  >
                    {cartCount}
                  </span>
                )}
              </Link>    
              <Link to="/orders" className={navLinkClass}>
                Orders
              </Link>

              <Link to="/profile" className={navLinkClass}>
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  px-4
                  py-2
                  rounded-lg
                  transition
                  font-semibold
                "
              >
                Logout
              </button>
            </>
          )}

         {isAdminUser && isLoggedIn && (
  <>
    <Link
      to="/admin"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
      "
    >
      📊 Dashboard
    </Link>

    <Link
      to="/admin/products"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
      "
    >
      📦 Products
    </Link>

    <Link
      to="/admin/categories"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
      "
    >
      🏷️ Categories
    </Link>

    <Link
      to="/admin/orders"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
      "
    >
      🧾 Orders
    </Link>

    <Link
      to="/profile"
      className="
        text-slate-300
        hover:text-white
        font-medium
        transition-all
      "
    >
      👤 Profile
    </Link>

    <button
      onClick={handleLogout}
      className="
        bg-red-600
        hover:bg-red-700
        text-white
        font-semibold
        px-5
        py-2.5
        rounded-xl
        shadow-md
        hover:shadow-lg
        transition-all
      "
    >
      Logout
    </button>
  </>
)}
        </div>
      </div>
    </nav>
);
}

export default Navbar;
