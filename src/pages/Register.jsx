import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [validationMessage, setValidationMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordChecks = {
    minLength: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /\d/.test(formData.password),
    special: /[^A-Za-z0-9]/.test(formData.password),
  };

  const isPasswordValid = Object.values(passwordChecks).every(Boolean);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setValidationMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isPasswordValid) {
      setValidationMessage("Password does not meet all requirements.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setValidationMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.post(
        "https://localhost:7008/api/Auth/register",
        {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
        }
      );

      localStorage.setItem("token", response.data.token);

      alert("Registration successful");

      navigate("/");
    } catch (error) {
      console.error(error);

      if (error.response) {
        setValidationMessage(error.response.data);
      } else {
        setValidationMessage("Registration failed");
      }
    }
  };

  const getRequirementStyle = (isValid) => ({
    color: isValid ? "#166534" : "#64748b",
    fontSize: "13px",
    lineHeight: 1.6,
    fontWeight: isValid ? "600" : "400",
  });

  return (
  <div className="
    min-h-screen
    bg-gradient-to-br
    from-slate-50
    via-white
    to-blue-50
    flex
    items-center
    justify-center
    px-4
    py-10
  ">
    <div className="
      w-full
      max-w-6xl
      bg-white
      rounded-3xl
      shadow-2xl
      overflow-hidden
      grid
      lg:grid-cols-2
    ">

      {/* Left Side */}

      <div className="
        hidden
        lg:flex
        flex-col
        justify-center
        bg-gradient-to-br
        from-blue-600
        to-indigo-700
        text-white
        p-12
      ">
        <h1 className="
          text-5xl
          font-bold
          mb-6
        ">
          Welcome to ShopEasy
        </h1>

        <p className="
          text-lg
          text-blue-100
          leading-8
        ">
          Create your account and enjoy
          a seamless shopping experience,
          wishlist management, order tracking,
          reviews and personalized recommendations.
        </p>

        <div className="mt-10 space-y-4">
          <div>✓ Secure Authentication</div>
          <div>✓ Fast Checkout</div>
          <div>✓ Wishlist Management</div>
          <div>✓ Order Tracking</div>
        </div>
      </div>

      {/* Right Side */}

      <div className="
        p-8
        md:p-12
      ">
        <div className="mb-8">

          <h2 className="
            text-4xl
            font-bold
            text-slate-900
            mb-2
          ">
            Create Account
          </h2>

          <p className="
            text-slate-500
          ">
            Join ShopEasy today
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {/* Full Name */}

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="
              w-full
              border
              border-slate-300
              rounded-xl
              px-4
              py-3
              focus:ring-2
              focus:ring-blue-500
              outline-none
            "
          />

          {/* Email */}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="
              w-full
              border
              border-slate-300
              rounded-xl
              px-4
              py-3
              focus:ring-2
              focus:ring-blue-500
              outline-none
            "
          />

          {/* Password */}

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                pr-20
                focus:ring-2
                focus:ring-blue-500
                outline-none
              "
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                text-blue-600
                font-semibold
              "
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Password Rules */}

          <div className="
            bg-slate-50
            border
            rounded-xl
            p-4
            text-sm
            text-slate-600
          ">
            <p>✓ Minimum 8 characters</p>
            <p>✓ One uppercase letter</p>
            <p>✓ One lowercase letter</p>
            <p>✓ One number</p>
            <p>✓ One special character</p>
          </div>

          {/* Confirm Password */}

          <div className="relative">
            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                pr-20
                focus:ring-2
                focus:ring-blue-500
                outline-none
              "
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="
                absolute
                right-3
                top-1/2
                -translate-y-1/2
                text-blue-600
                font-semibold
              "
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Error */}

          {validationMessage && (
            <div className="
              bg-red-50
              border
              border-red-200
              text-red-600
              rounded-xl
              p-3
            ">
              {validationMessage}
            </div>
          )}

          {/* Submit */}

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
            "
          >
            Create Account
          </button>

          <p className="
            text-center
            text-slate-600
            pt-4
          ">
            Already have an account?

            <Link
              to="/login"
              className="
                text-blue-600
                font-semibold
                ml-2
                hover:text-blue-700
              "
            >
              Sign In
            </Link>
          </p>

        </form>
      </div>
    </div>
  </div>
);
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "1px solid #cbd5e1",
  borderRadius: "10px",
  fontSize: "15px",
  boxSizing: "border-box",
};

const passwordFieldWrapperStyle = {
  position: "relative",
  marginBottom: "15px",
};

const passwordInputStyle = {
  ...inputStyle,
  paddingRight: "72px",
  marginBottom: 0,
};

const toggleButtonStyle = {
  position: "absolute",
  right: "8px",
  top: "50%",
  transform: "translateY(-50%)",
  border: "none",
  background: "#e0e7ff",
  color: "#1d4ed8",
  borderRadius: "8px",
  padding: "7px 10px",
  fontSize: "13px",
  fontWeight: "700",
  cursor: "pointer",
};

export default Register;
