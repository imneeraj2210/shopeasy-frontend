import { useEffect, useState } from "react";
import api from "../services/api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const STATUS_OPTIONS = [
    "Placed",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get("/Order/all");
      setOrders(response.data);
      setError("");
    } catch (err) {
      console.error("Order load error:", err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingStatus(orderId);
      await api.put(`/order/${orderId}/status`, { status: newStatus });
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
      setSuccessMessage("Order status updated successfully");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error("Error updating order status:", err);
      setError("Failed to update order status");
    } finally {
      setUpdatingStatus(null);
    }
  };

  const handleViewOrder = async (orderId) => {
    try {
      setDetailsLoading(true);
      setDetailsError("");
      const response = await api.get(`/Order/${orderId}`);
      setSelectedOrder(response.data);
    } catch (err) {
      console.error("Order details error:", err);
      setDetailsError("Failed to load order details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const getStatusBadgeStyle = (status) => {
    const baseStyle = {
      display: "inline-block",
      padding: "6px 12px",
      borderRadius: "4px",
      fontSize: "13px",
      fontWeight: "600",
      textAlign: "center",
      minWidth: "100px"
    };

    switch (status) {
      case "Placed":
        return { ...baseStyle, background: "#fef3c7", color: "#92400e" };
      case "Processing":
        return { ...baseStyle, background: "#dbeafe", color: "#0c4a6e" };
      case "Shipped":
        return { ...baseStyle, background: "#e0e7ff", color: "#312e81" };
      case "Delivered":
        return { ...baseStyle, background: "#dcfce7", color: "#166534" };
      case "Cancelled":
        return { ...baseStyle, background: "#fee2e2", color: "#991b1b" };
      default:
        return baseStyle;
    }
  };

  const filteredOrders = orders.filter((order) => {
    const searchValue = searchTerm.toLowerCase();
    const orderId = String(order.id || "").toLowerCase();
    const customerName = order.customerName?.toLowerCase() || "guest";
    const status = order.status?.toLowerCase() || "placed";

    return (
      orderId.includes(searchValue) ||
      customerName.includes(searchValue) ||
      status.includes(searchValue)
    );
  });

  if (loading) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#1f2937"
        }}
      >
        Loading orders...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "30px",
        background: "#f8fafc"
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto"
        }}
      >
        <div
          style={{
            marginBottom: "30px"
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#2563eb",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.14em"
            }}
          >
            Orders Management
          </p>
          <h1
            style={{
              margin: "12px 0 0",
              fontSize: "2.8rem",
              color: "#111827"
            }}
          >
            Manage Orders
          </h1>
          <p
            style={{
              marginTop: "14px",
              color: "#6b7280",
              lineHeight: 1.75,
              maxWidth: "720px"
            }}
          >
            View and manage all customer orders. Update order status to keep customers informed.
          </p>
        </div>

        {successMessage && (
          <div style={successStyle}>{successMessage}</div>
        )}

        {error && (
          <div style={errorStyle}>{error}</div>
        )}

        <div
          style={{
            marginBottom: "20px"
          }}
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search orders by ID, customer, or status..."
            style={{
              width: "100%",
              maxWidth: "420px",
              padding: "12px 14px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "15px",
              color: "#111827",
              boxSizing: "border-box",
              background: "white"
            }}
          />
        </div>

        <div
          style={{
            overflowX: "auto",
            background: "white",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f3f4f6",
                  borderBottom: "2px solid #e5e7eb"
                }}
              >
                <th style={tableHeaderStyle}>Order ID</th>
                <th style={tableHeaderStyle}>Customer</th>
                <th style={{ ...tableHeaderStyle, textAlign: "center" }}>Date</th>
                <th style={{ ...tableHeaderStyle, textAlign: "right" }}>Total</th>
                <th style={{ ...tableHeaderStyle, textAlign: "center" }}>Status</th>
                <th style={{ ...tableHeaderStyle, textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, index) => (
                <tr
                  key={order.id}
                  style={{
                    borderBottom: "1px solid #e5e7eb",
                    background: index % 2 === 0 ? "#ffffff" : "#f9fafb"
                  }}
                >
                  <td style={{ ...tableCellStyle, fontWeight: "600", fontSize: "14px" }}>
                    #{order.id}
                  </td>
                  <td style={{ ...tableCellStyle, fontWeight: "500" }}>
                    {order.customerName || "Guest"}
                  </td>
                  <td style={{ ...tableCellStyle, textAlign: "center", color: "#6b7280" }}>
                    {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                  <td style={{ ...tableCellStyle, textAlign: "right", fontWeight: "600" }}>
                    Rs. {order.totalAmount?.toLocaleString()}
                  </td>
                  <td style={{ ...tableCellStyle, textAlign: "center" }}>
                    <select
                      value={order.status || "Placed"}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      disabled={updatingStatus === order.id}
                      style={{
                        ...getStatusBadgeStyle(order.status || "Placed"),
                        border: "none",
                        cursor: updatingStatus === order.id ? "not-allowed" : "pointer",
                        opacity: updatingStatus === order.id ? 0.7 : 1
                      }}
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ ...tableCellStyle, textAlign: "center" }}>
                    <button
                      style={{
                        background: "#3b82f6",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "background 0.3s"
                      }}
                      onMouseOver={(e) => (e.target.style.background = "#2563eb")}
                      onMouseOut={(e) => (e.target.style.background = "#3b82f6")}
                      onClick={() => handleViewOrder(order.id)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && !loading && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              color: "#6b7280"
            }}
          >
            No orders found.
          </div>
        )}
      </div>

      {(selectedOrder || detailsLoading || detailsError) && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px"
              }}
            >
              <h2
                style={{
                  margin: 0,
                  color: "#111827"
                }}
              >
                Order Details
              </h2>
              <button
                onClick={() => {
                  setSelectedOrder(null);
                  setDetailsError("");
                }}
                style={secondaryButtonStyle}
              >
                Close
              </button>
            </div>

            {detailsLoading && <p>Loading order details...</p>}
            {detailsError && <div style={errorStyle}>{detailsError}</div>}

            {selectedOrder && (
              <>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "14px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                    padding: "16px",
                    marginBottom: "20px"
                  }}
                >
                  <div><strong>Order Id</strong><p>#{selectedOrder.id}</p></div>
                  <div><strong>Customer</strong><p>{selectedOrder.customerName || "Guest"}</p></div>
                  <div><strong>Order Date</strong><p>{new Date(selectedOrder.orderDate).toLocaleString()}</p></div>
                  <div><strong>Status</strong><p>{selectedOrder.status}</p></div>
                  <div><strong>Total Amount</strong><p>Rs. {selectedOrder.totalAmount?.toLocaleString()}</p></div>
                </div>

                <h3 style={{ color: "#111827" }}>Order Items</h3>
                <div style={{ display: "grid", gap: "12px" }}>
                  {selectedOrder.items?.map((item) => (
                    <div
                      key={item.productId}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "70px 1fr auto",
                        gap: "14px",
                        alignItems: "center",
                        border: "1px solid #e5e7eb",
                        borderRadius: "10px",
                        padding: "12px"
                      }}
                    >
                      <img
                        src={
                          item.productImageUrl
                            ? `https://localhost:7008${item.productImageUrl}`
                            : "https://via.placeholder.com/70"
                        }
                        alt={item.productName}
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "cover",
                          borderRadius: "8px"
                        }}
                      />
                      <div>
                        <strong>{item.productName}</strong>
                        <p style={{ margin: "6px 0 0", color: "#6b7280" }}>
                          Qty: {item.quantity} x Rs. {item.price?.toLocaleString()}
                        </p>
                      </div>
                      <strong>Rs. {item.subtotal?.toLocaleString()}</strong>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const tableHeaderStyle = {
  padding: "16px",
  textAlign: "left",
  fontWeight: "bold",
  color: "#1f2937"
};

const tableCellStyle = {
  padding: "16px",
  color: "#1f2937"
};

const successStyle = {
  background: "#dcfce7",
  color: "#166534",
  padding: "12px 16px",
  borderRadius: "6px",
  marginBottom: "20px",
  border: "1px solid #86efac"
};

const errorStyle = {
  background: "#fee2e2",
  color: "#991b1b",
  padding: "12px 16px",
  borderRadius: "6px",
  marginBottom: "20px",
  border: "1px solid #fca5a5"
};

const modalOverlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
  padding: "20px"
};

const modalStyle = {
  background: "white",
  borderRadius: "12px",
  padding: "24px",
  width: "760px",
  maxWidth: "100%",
  maxHeight: "90vh",
  overflowY: "auto",
  boxShadow: "0 10px 40px rgba(0,0,0,0.2)"
};

const secondaryButtonStyle = {
  background: "#e5e7eb",
  color: "#1f2937",
  border: "none",
  borderRadius: "6px",
  padding: "8px 12px",
  cursor: "pointer",
  fontWeight: "700"
};

export default AdminOrders;
