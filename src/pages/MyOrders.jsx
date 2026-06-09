import {
  useEffect,
  useState
} from "react";
import axios from "axios";

function MyOrders() {
  const [orders,
    setOrders] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders =
    async () => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await axios.get(
            "https://localhost:7008/api/Order",
            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        console.log("Orders API response:", response.data);
        setOrders(
          response.data
        );
      } catch (error) {
        console.log(
          error
        );
      } finally {
        setLoading(
          false
        );
      }
    };

  const cancelOrder =
    async (
      orderId
    ) => {
      try {
        const token =
          localStorage.getItem(
            "token"
          );

        await axios.post(
          `https://localhost:7008/api/Order/${orderId}/cancel`,
          {},
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        alert(
          "Order cancelled"
        );

        setOrders(
          (
            prev
          ) =>
            prev.map(
              (
                order
              ) =>
                order.id ===
                orderId
                  ? {
                      ...order,
                      status:
                        "Cancelled"
                    }
                  : order
            )
        );
      } catch (
        error
      ) {
        console.log(
          error
        );
        alert(
          "Cancel failed"
        );
      }
    };

  if (loading) {
    return (
      <h2
        style={{
          padding:
            "40px"
        }}
      >
        Loading...
      </h2>
    );
  }

  return (
    <div
      style={{
        maxWidth:
          "1200px",
        margin:
          "40px auto",
        padding:
          "20px"
      }}
    >
      <h1
        style={{
          marginBottom:
            "30px"
        }}
      >
        Order History
      </h1>

      <div
        style={{
          background:
            "#fff",
          borderRadius:
            "14px",
          overflow:
            "hidden",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.08)"
        }}
      >
        {/* HEADER */}

        <div
          style={{
            display:
              "grid",
            gridTemplateColumns:
              "3fr 1fr 1fr 2fr",
            padding:
              "20px",
            fontWeight:
              "bold",
            borderBottom:
              "1px solid #eee"
          }}
        >
          <div>
            Item
          </div>

          <div>
            Status
          </div>

          <div>
            Total
          </div>

          <div>
            Actions
          </div>
        </div>

        {[...orders]
          .sort(
            (
              a,
              b
            ) =>
              b.id -
              a.id
          )
          .map(
            (
              order
            ) => (
              <div
                key={
                  order.id
                }
                style={{
                  display:
                    "grid",
                  gridTemplateColumns:
                    "3fr 1fr 1fr 2fr",
                  padding:
                    "25px 20px",
                  borderBottom:
                    "1px solid #eee",
                  alignItems:
                    "center"
                }}
              >
                {/* ITEMS */}

                <div>
                  {order.items?.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={
                          index
                        }
                        style={{
                          marginBottom:
                            "10px"
                        }}
                      >
                        <h3
                          style={{
                            margin:
                              0
                          }}
                        >
                          {
                            item.productName
                          }
                        </h3>

                        <p
                          style={{
                            color:
                              "#666",
                            margin:
                              "5px 0"
                          }}
                        >
                          Qty:
                          {
                            item.quantity
                          }
                        </p>

                        <p
                          style={{
                            margin:
                              0
                          }}
                        >
                          ₹
                          {
                            item.price
                          }
                          {" × "}
                          {
                            item.quantity
                          }
                        </p>
                      </div>
                    )
                  )}
                </div>

                {/* STATUS */}

                <div>
                  <span
                    style={{
                      background:
                        order.status ===
                        "Cancelled"
                          ? "#fee2e2"
                          : "#dcfce7",
                      color:
                        order.status ===
                        "Cancelled"
                          ? "#dc2626"
                          : "#16a34a",
                      padding:
                        "8px 14px",
                      borderRadius:
                        "20px",
                      fontWeight:
                        "bold"
                    }}
                  >
                    {order.status ||
                      "Placed"}
                  </span>
                </div>

                {/* TOTAL */}

                <div>
                  <h3
                    style={{
                      margin:
                        0
                    }}
                  >
                    ₹
                    {
                      order.totalAmount
                    }
                  </h3>
                </div>

                {/* ACTIONS */}

                <div
                  style={{
                    display:
                      "flex",
                    gap: "10px",
                    flexWrap:
                      "wrap"
                  }}
                >
                  <button
                    style={{
                      background:
                        "#4f46e5",
                      color:
                        "white",
                      border:
                        "none",
                      padding:
                        "10px 16px",
                      borderRadius:
                        "20px",
                      cursor:
                        "pointer"
                    }}
                  >
                    Details
                  </button>

                  {order.status !==
                    "Cancelled" && (
                    <button
                      onClick={() =>
                        cancelOrder(
                          order.id
                        )
                      }
                      style={{
                        background:
                          "#ef4444",
                        color:
                          "white",
                        border:
                          "none",
                        padding:
                          "10px 16px",
                        borderRadius:
                          "20px",
                        cursor:
                          "pointer"
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            )
          )}
      </div>
    </div>
  );
}

export default MyOrders;