import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/ProductCard.css";
import { isAdmin } from "../services/auth";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const isAdminUser = isAdmin();

  const handleAddToWishlist = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    
  };

  const handleAddToCart = () => {
    const token =
      localStorage.getItem(
        "token"
      );
      
  const isAdminUser = isAdmin();
    if (!token) {
      alert(
        "Please login first"
      );
      navigate(
        "/login"
      );
      return;
    }

    if (
      product.stock === 0
    ) {
      return;
    }

    let cart =
      JSON.parse(
        localStorage.getItem(
          "cart"
        )
      ) || [];

    const existingItem =
      cart.find(
        (item) =>
          item.id ===
          product.id
      );

      

    if (
      existingItem
    ) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    window.dispatchEvent(
      new Event(
        "cartUpdated"
      )
    );

    
  };

  return (
  <div
    className="
      bg-white
      rounded-xl
      shadow-md
      p-4
      hover:shadow-xl
      transition-all
      duration-300
      flex
      flex-col
    "
  >
    {/* Product Image */}

    <img
      src={
        product.imageUrl
          ? `https://localhost:7008${product.imageUrl}`
          : "https://via.placeholder.com/300x220?text=No+Image"
      }
      alt={product.name}
      className="
        w-full
        h-40
        object-contain
        mb-2
      "
      onError={(e) => {
        e.target.src =
          "https://via.placeholder.com/300x220?text=No+Image";
      }}
    />

    {/* Product Name */}

    <h3 className="text-2xl font-bold mb-1">
      {product.name}
    </h3>

    {/* Description */}

    <p className="text-gray-500 text-sm mb-2 line-clamp-2">
      {product.description}
    </p>

    {/* Price */}

    <h4 className="text-xl font-bold mb-2">
      ₹{product.price}
    </h4>

    {/* Rating */}

    <div className="flex items-center gap-1 text-sm mb-2">
      <span className="text-yellow-500 font-semibold">
        ⭐ {product.averageRating}
      </span>

      <span className="text-gray-500">
        ({product.reviewCount} Reviews)
      </span>
    </div>

    {/* Stock */}

    {product.stock === 0 ? (
      <p className="text-red-500 font-semibold mb-3">
        ❌ Out Of Stock
      </p>
    ) : product.stock < 10 ? (
      <p className="text-orange-500 font-semibold mb-3">
        ⚠️ Low Stock ({product.stock})
      </p>
    ) : (
      <p className="text-green-600 font-semibold mb-3">
        ✅ In Stock ({product.stock})
      </p>
    )}

    {/* Push buttons to bottom */}

    <div className="mt-auto flex flex-col gap-2">
      <button
        onClick={() =>
          navigate(`/products/${product.id}`)
        }
        className="
          w-full
          border
          border-blue-600
          text-blue-600
          rounded-lg
          py-2
          hover:bg-blue-50
          transition
        "
      >
        View Details
      </button>

      {!isAdminUser ? (
  <button
    onClick={handleAddToCart}
    disabled={product.stock === 0}
    className={`
      w-full
      rounded-lg
      py-2
      text-white
      transition
      ${
        product.stock === 0
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
      }
    `}
  >
    {product.stock === 0
      ? "Out Of Stock"
      : "Add To Cart"}
  </button>
) : (
  <div
    className={`
      w-full
      rounded-lg
      py-2
      text-center
      font-semibold
      ${
        product.stock === 0
          ? "text-red-500"
          : product.stock < 10
          ? "text-orange-500"
          : "text-green-600"
      }
    `}
  >
    {product.stock === 0
      ? "Out Of Stock"
      : product.stock < 10
      ? `Low Stock (${product.stock})`
      : `In Stock (${product.stock})`}
  </div>
)}
    </div>
  </div>
);
}

export default ProductCard;
