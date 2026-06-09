import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
const [cart, setCart] = useState([]);

const navigate = useNavigate();

useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);
  }, []);

const updateCart = (updatedCart) => {
  setCart(updatedCart);

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );

  window.dispatchEvent(
    new Event("cartUpdated")
  );
};

const increaseQty = (id) => {
  const updatedCart = cart.map((item) =>
    item.id === id
      ? {
          ...item,
          quantity: item.quantity + 1,
        }
      : item
  );

  updateCart(updatedCart);
};

const decreaseQty = (id) => {
  const updatedCart = cart
    .map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity - 1,
          }
        : item
    )
    .filter((item) => item.quantity > 0);

  updateCart(updatedCart);
};

const total = cart.reduce(
  (sum, item) =>
    sum + item.price * item.quantity,
  0
); 

if (cart.length === 0) {
  return (
    <div
      className="
        min-h-[70vh]
        flex
        items-center
        justify-center
        px-6
      "
    >
      <div
        className="
          bg-white
          rounded-3xl
          shadow-xl
          p-12
          max-w-xl
          w-full
          text-center
        "
      >
        <div className="text-7xl mb-6">
          🛒
        </div>

        <h2 className="text-3xl font-bold mb-4">
          Your Cart Is Empty
        </h2>

        <p className="text-slate-500 mb-8">
          Browse our products and add your favorite items to start shopping.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
          "
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

if (cart.length === 0) {
  return (
    <div
      className="
        min-h-[70vh]
        flex
        items-center
        justify-center
        px-6
      "
    >
      <div
        className="
          bg-white
          rounded-3xl
          shadow-xl
          p-12
          max-w-xl
          w-full
          text-center
        "
      >
        <div className="text-7xl mb-6">
          🛒
        </div>

        <h2 className="text-3xl font-bold mb-4">
          Your Cart Is Empty
        </h2>

        <p className="text-slate-500 mb-8">
          Browse our products and add your favorite items to start shopping.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
          "
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

if (cart.length === 0) {
  return (
    <div
      className="
        min-h-[70vh]
        flex
        items-center
        justify-center
        px-6
      "
    >
      <div
        className="
          bg-white
          rounded-3xl
          shadow-xl
          p-12
          max-w-xl
          w-full
          text-center
        "
      >
        <div className="text-7xl mb-6">
          🛒
        </div>

        <h2 className="text-3xl font-bold mb-4">
          Your Cart Is Empty
        </h2>

        <p className="text-slate-500 mb-8">
          Browse our products and add your favorite items to start shopping.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-6
            py-3
            rounded-xl
            font-semibold
            transition
          "
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

return (
  <div
    className="
      max-w-7xl
      mx-auto
      px-6
      py-10
    "
  >
    <h1
      className="
        text-4xl
        font-bold
        mb-8
      "
    >
      My Cart
    </h1>

    <div
      className="
        grid
        lg:grid-cols-3
        gap-8
      "
    >
      {/* Left Side */}

      <div className="lg:col-span-2">
        {cart.map((item) => (
          <div
            key={item.id}
            className="
              bg-white
              rounded-2xl
              shadow-md
              p-5
              mb-5
              flex
              items-center
              justify-between
              gap-6
            "
          >
            <img
              src={`https://localhost:7008${item.imageUrl}`}
              alt={item.name}
              className="
                w-24
                h-24
                object-contain
              "
            />

            <div className="flex-1">
              <h3
                className="
                  text-xl
                  font-bold
                "
              >
                {item.name}
              </h3>

              <p className="text-slate-500">
                ₹{item.price}
              </p>
            </div>

            <div
              className="
                flex
                items-center
                gap-3
              "
            >
              <button
                onClick={() =>
                  decreaseQty(item.id)
                }
                className="
                  w-10
                  h-10
                  rounded-lg
                  bg-red-500
                  text-white
                "
              >
                -
              </button>

              <span
                className="
                  text-lg
                  font-semibold
                "
              >
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQty(item.id)
                }
                className="
                  w-10
                  h-10
                  rounded-lg
                  bg-green-500
                  text-white
                "
              >
                +
              </button>
            </div>

            <div
              className="
                text-right
              "
            >
              <p
                className="
                  text-xl
                  font-bold
                "
              >
                ₹
                {item.price *
                  item.quantity}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Right Side Summary */}

      <div>
        <div
          className="
            bg-white
            rounded-2xl
            shadow-md
            p-6
            sticky
            top-24
          "
        >
          <h2
            className="
              text-2xl
              font-bold
              mb-6
            "
          >
            Order Summary
          </h2>

          <div
            className="
              flex
              justify-between
              mb-4
            "
          >
            <span>Total</span>

            <span
              className="
                font-bold
                text-xl
              "
            >
              ₹{total}
            </span>
          </div>

          <button
            onClick={() =>
              navigate("/checkout")
            }
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-3
              rounded-xl
              font-semibold
            "
          >
            Proceed To Checkout
          </button>
        </div>
      </div>
    </div>
  </div>
);
}

export default Cart;