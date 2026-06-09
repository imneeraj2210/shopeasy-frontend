import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Checkout() {
  const [cart, setCart] =
    useState([]);

  const [formData,
    setFormData] =
    useState({
      fullName: "",
      address: "",
      phone: ""
    });

  const [orderPlaced,
    setOrderPlaced] =
    useState(false);

  const navigate =
    useNavigate();

  useEffect(() => {
    const savedCart =
      JSON.parse(
        localStorage.getItem(
          "cart"
        )
      ) || [];

    setCart(savedCart);
  }, []);

  const total =
    cart.reduce(
      (sum, item) =>
        sum +
        item.price *
          item.quantity,
      0
    );

  const handleChange =
    (e) => {
      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value
      });
    };

  const handlePlaceOrder =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) {
          navigate(
            "/login"
          );
          return;
        }

        const payload = {
          items:
            cart.map(
              (item) => ({
                productId:
                  item.id,
                quantity:
                  item.quantity
              })
            )
        };

        const response =
          await axios.post(
            "https://localhost:7008/api/Order",
            payload,
            {
              headers: {
                Authorization:
                  `Bearer ${token}`,
                "Content-Type":
                  "application/json"
              }
            }
          );

        console.log(
          "ORDER RESPONSE:",
          response.data
        );

        // clear cart
        localStorage.removeItem(
          "cart"
        );

        setCart([]);

        window.dispatchEvent(
          new Event(
            "cartUpdated"
          )
        );

        // show success UI
        setOrderPlaced(
          true
        );
      } catch (error) {
        console.log(
          "ORDER ERROR:",
          error
        );

        if (
          error.response
        ) {
          alert(
            error.response
              .data
              ?.message ||
              "Order failed"
          );
        } else {
          alert(
            "Cannot reach backend server"
          );
        }
      }
    };

  // SUCCESS SCREEN
  if (orderPlaced) {
    return (
      <div
        style={{
          minHeight:
            "70vh",
          display:
            "flex",
          justifyContent:
            "center",
          alignItems:
            "center"
        }}
      >
        <div
          style={{
            background:
              "#fff",
            padding:
              "40px",
            borderRadius:
              "16px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.1)",
            textAlign:
              "center",
            width:
              "520px"
          }}
        >
          <h1>
            ✅ Order Placed
          </h1>

          <p
            style={{
              marginTop:
                "15px",
              fontSize:
                "18px"
            }}
          >
            Your order has
            been placed
            successfully.
          </p>

          <p>
            Please check
            your order
            status in
            My Orders.
          </p>

          <button
            onClick={() =>
              navigate(
                "/orders"
              )
            }
            style={{
              marginTop:
                "20px",
              padding:
                "12px 25px",
              border:
                "none",
              borderRadius:
                "8px",
              background:
                "#2563eb",
              color:
                "white",
              cursor:
                "pointer",
              fontWeight:
                "bold"
            }}
          >
            Go To My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth:
          "1100px",
        margin:
          "40px auto",
        padding:
          "20px",
        display:
          "grid",
        gridTemplateColumns:
          "1fr 400px",
        gap: "30px"
      }}
    >
      {/* LEFT */}
      <div
        style={
          cardStyle
        }
      >
        <h2>
          Shipping Details
        </h2>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={
            formData.fullName
          }
          onChange={
            handleChange
          }
          style={
            inputStyle
          }
        />

        <textarea
          name="address"
          placeholder="Address"
          value={
            formData.address
          }
          onChange={
            handleChange
          }
          style={{
            ...inputStyle,
            height:
              "100px"
          }}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={
            formData.phone
          }
          onChange={
            handleChange
          }
          style={
            inputStyle
          }
        />
      </div>

      {/* RIGHT */}
      <div
        style={
          cardStyle
        }
      >
        <h2>
          Order Summary
        </h2>

        {cart.map(
          (item) => (
            <div
              key={
                item.id
              }
              style={{
                marginBottom:
                  "15px"
              }}
            >
              <b>
                {
                  item.name
                }
              </b>

              <p>
                Qty:
                {
                  item.quantity
                }
              </p>

              <p>
                ₹
                {item.price *
                  item.quantity}
              </p>
            </div>
          )
        )}

        <hr />

        <h3>
          Total:
          ₹{total}
        </h3>

        <button
          onClick={
            handlePlaceOrder
          }
          style={{
            width:
              "100%",
            marginTop:
              "20px",
            padding:
              "12px",
            border:
              "none",
            borderRadius:
              "8px",
            background:
              "#2563eb",
            color:
              "white",
            fontWeight:
              "bold",
            cursor:
              "pointer"
          }}
        >
          Place Order
        </button>
      </div>
    </div>
  );
}

const cardStyle = {
  background:
    "#fff",
  padding:
    "25px",
  borderRadius:
    "12px",
  boxShadow:
    "0 4px 10px rgba(0,0,0,0.08)"
};

const inputStyle = {
  width:
    "100%",
  padding:
    "12px",
  marginBottom:
    "15px",
  borderRadius:
    "8px",
  border:
    "1px solid #ccc",
  boxSizing:
    "border-box"
};

export default Checkout;