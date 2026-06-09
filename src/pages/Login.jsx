import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin =
    async (e) => {
      e.preventDefault();

      try {
        const response =
          await api.post(
            "/Auth/login",
            {
              email,
              password
            }
          );

        console.log(
          "LOGIN RESPONSE:",
          response.data
        );

        const token =
          response.data.token;

        if (token) {
          localStorage.setItem(
            "token",
            token
          );

          window.dispatchEvent(new Event("storage"));
          
          alert(
            "Login successful!"
          );

          navigate(
            "/products"
          );
        } else {
          alert(
            "Token not found"
          );
        }
      } catch (error) {
  console.log("FULL LOGIN ERROR:", error);

  if (error.response) {
    console.log(
      "STATUS:",
      error.response.status
    );

    console.log(
      "ERROR DATA:",
      error.response.data
    );

    alert(
      JSON.stringify(
        error.response.data
      )
    );
  } else if (error.request) {
    console.log(
      "NO RESPONSE:",
      error.request
    );

    alert(
      "Cannot reach backend server"
    );
  } else {
    console.log(
      "ERROR MESSAGE:",
      error.message
    );

    alert(error.message);
  }
}
    };

  return (
  <div className="min-h-[85vh] flex items-center justify-center px-4">
    <form
      onSubmit={handleLogin}
      className="
        w-full
        max-w-md
        bg-white
        rounded-3xl
        shadow-xl
        p-8
      "
    >
      {/* Heading */}

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800">
          Welcome
        </h1>

        <p className="text-slate-500 mt-2">
          Sign in to your ShopEasy account
        </p>
      </div>

      {/* Email */}

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        required
        className="
          w-full
          px-4
          py-3
          mb-4
          border
          border-gray-300
          rounded-xl
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          transition
        "
      />

      {/* Password */}

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        required
        className="
          w-full
          px-4
          py-3
          mb-5
          border
          border-gray-300
          rounded-xl
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          transition
        "
      />

      {/* Button */}

      <button
        type="submit"
        className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          font-semibold
          py-3
          rounded-xl
          transition
          duration-300
        "
      >
        Login
      </button>

      {/* Register Link */}

      <p className="text-center text-slate-600 mt-6">
        Don't have an account?

        <Link
          to="/register"
          className="
            ml-2
            font-semibold
            text-blue-600
            hover:text-blue-700
            hover:underline
            transition
          "
        >
          Create Account
        </Link>
      </p>
    </form>
  </div>
);
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing:
    "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius:
    "8px",
  background:
    "#2563eb",
  color: "white",
  fontWeight:
    "bold",
  cursor: "pointer"
};

export default Login;