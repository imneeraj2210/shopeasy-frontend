import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://localhost:7008/api/Product"
      );
      setProducts(response.data.slice(0, 4));
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const getStockStatus = (stock) => {
    if (stock > 10) return { status: "✓ In Stock", color: "#10b981" };
    if (stock > 0) return { status: "Low Stock", color: "#f59e0b" };
    return { status: "Out Of Stock", color: "#ef4444" };
  };

  const getStockBadgeColor = (stock) => {
    if (stock > 10) return "#10b981";
    if (stock > 0) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif" }}>
      {/* HERO SECTION */}
      <section
        style={{
          minHeight: "70vh",
          background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "60px 40px",
          flexWrap: "wrap",
          gap: "30px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ flex: 1, minWidth: "300px" }}
        >
          <h1 style={{ fontSize: "3rem", marginBottom: "15px", fontWeight: "800", lineHeight: "1.2" }}>
            Welcome to ShopEasy
          </h1>

          <p style={{ fontSize: "1.1rem", maxWidth: "600px", lineHeight: "1.6", marginBottom: "30px", opacity: 0.95 }}>
            Discover the latest mobiles, smart watches, laptops and electronics at unbeatable prices.
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/products")}
              style={{
                padding: "12px 28px",
                border: "none",
                borderRadius: "8px",
                background: "white",
                color: "#2563eb",
                fontWeight: "700",
                cursor: "pointer",
                fontSize: "0.95rem",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              }}
            >
              Shop Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/products")}
              style={{
                padding: "12px 28px",
                border: "2px solid white",
                borderRadius: "8px",
                background: "transparent",
                color: "white",
                fontWeight: "700",
                cursor: "pointer",
                fontSize: "0.95rem",
                transition: "all 0.3s ease",
              }}
            >
              Explore
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ flex: 1, minWidth: "300px", display: "flex", justifyContent: "center", perspective: "1000px" }}
        >
          <motion.div
            style={{
              fontSize: "7rem",
              filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.2))",
            }}
            animate={{ rotateZ: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            🛒
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: "60px 40px", background: "#f8fafc" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 style={{ textAlign: "center", fontSize: "2.2rem", marginBottom: "10px", fontWeight: "800", color: "#1f2937" }}>
            Featured Products
          </h2>
          <p style={{ textAlign: "center", color: "#64748b", marginBottom: "40px", fontSize: "1rem" }}>
            Check out our best-selling and top-rated products
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px", maxWidth: "1400px", margin: "0 auto" }}>
          {loading ? (
            <p style={{ textAlign: "center", gridColumn: "1 / -1", color: "#64748b", padding: "40px" }}>Loading products...</p>
          ) : products.length > 0 ? (
            products.map((product) => {
              const stockInfo = getStockStatus(product.stock);
              const badgeColor = getStockBadgeColor(product.stock);

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.2 }}
                  viewport={{ once: true }}
                  style={{
                    background: "#fff",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
                    border: "1px solid #e2e8f0",
                    display: "flex",
                    flexDirection: "column",
                    height: "520px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.12)";
                    e.currentTarget.style.borderColor = "#cbd5e1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)";
                    e.currentTarget.style.borderColor = "#e2e8f0";
                  }}
                >
                  {/* Image Container */}
                  <div
                    style={{
                      height: "220px",
                      padding: "15px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      background: "#fafbfc",
                      position: "relative",
                      overflow: "hidden",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {/* NEW Badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        background: "#2563eb",
                        color: "white",
                        padding: "4px 12px",
                        borderRadius: "16px",
                        fontSize: "11px",
                        fontWeight: "700",
                        zIndex: 10,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      New
                    </div>

                    {/* Stock Badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        background: badgeColor,
                        color: "white",
                        padding: "4px 12px",
                        borderRadius: "16px",
                        fontSize: "11px",
                        fontWeight: "700",
                        zIndex: 10,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {product.stock > 10 ? "In Stock" : product.stock > 0 ? "Low Stock" : "Out"}
                    </div>

                    {/* Product Image */}
                    <motion.img
                      src={`https://localhost:7008${product.imageUrl}`}
                      alt={product.name}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        width: "180px",
                        height: "180px",
                        objectFit: "contain",
                        filter: product.stock === 0 ? "grayscale(100%) opacity(0.6)" : "none",
                      }}
                    />
                  </div>

                  {/* Content Container */}
                  <div
                    style={{
                      padding: "16px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1,
                    }}
                  >
                    {/* Product Name */}
                    <h3
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: "600",
                        color: "#1f2937",
                        lineHeight: "1.4",
                        margin: "0 0 8px 0",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: "2.8rem",
                      }}
                    >
                      {product.name}
                    </h3>

                    {/* Category */}
                    {product.categoryName && (
                      <p
                        style={{
                          color: "#64748b",
                          margin: "0 0 6px 0",
                          fontSize: "0.85rem",
                        }}
                      >
                        {product.categoryName}
                      </p>
                    )}

                    {/* Rating */}
                    <div style={{ marginBottom: "8px", minHeight: "20px" }}>
                      <span style={{ color: "#f59e0b", fontSize: "0.9rem", fontWeight: "600" }}>★★★★★ (248)</span>
                    </div>

                    {/* Price */}
                    <h2
                      style={{
                        color: "#2563eb",
                        margin: "0 0 4px 0",
                        fontSize: "1.3rem",
                        fontWeight: "700",
                      }}
                    >
                      ₹{product.price ? product.price.toLocaleString() : "0"}
                    </h2>

                    {/* Stock Status */}
                    <p
                      style={{
                        color: stockInfo.color,
                        fontWeight: "600",
                        margin: "0 0 12px 0",
                        fontSize: "0.85rem",
                      }}
                    >
                      {stockInfo.status}
                    </p>

                    {/* Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate("/products")}
                      disabled={product.stock === 0}
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "none",
                        borderRadius: "8px",
                        background: product.stock === 0 ? "#cbd5e1" : "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                        color: "white",
                        fontWeight: "700",
                        cursor: product.stock === 0 ? "not-allowed" : "pointer",
                        fontSize: "0.95rem",
                        transition: "all 0.3s ease",
                        marginTop: "auto",
                        boxShadow: product.stock === 0 ? "none" : "0 2px 8px rgba(37, 99, 235, 0.2)",
                      }}
                    >
                      {product.stock === 0 ? "Out of Stock" : "View Product"}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <p style={{ textAlign: "center", gridColumn: "1 / -1", color: "#64748b", padding: "40px" }}>No products available</p>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{ padding: "60px 40px", background: "#fff" }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <h2 style={{ textAlign: "center", fontSize: "2.2rem", marginBottom: "40px", fontWeight: "800", color: "#1f2937" }}>
            Why Choose Us?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            <FeatureCard icon="🚚" title="Free Shipping" text="Fast and reliable delivery on all orders" />
            <FeatureCard icon="🔒" title="Secure Payment" text="100% secure encrypted transactions" />
            <FeatureCard icon="⭐" title="Top Quality" text="Premium products quality assured" />
            <FeatureCard icon="📞" title="24/7 Support" text="Round the clock customer support" />
          </div>
        </motion.div>
      </section>

      {/* STATISTICS */}
      <section style={{ background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", padding: "50px 40px", color: "white" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.2rem", marginBottom: "50px", fontWeight: "800" }}>
          By the Numbers
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "30px", maxWidth: "1200px", margin: "0 auto" }}>
          <StatCard value="10K+" title="Happy Customers" />
          <StatCard value="500+" title="Products" />
          <StatCard value="99%" title="Positive Reviews" />
          <StatCard value="24/7" title="Support Available" />
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{ textAlign: "center", padding: "60px 40px", background: "#f8fafc" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
          <h2 style={{ fontSize: "2.2rem", fontWeight: "800", marginBottom: "12px", color: "#1f2937" }}>
            Ready to Start Shopping?
          </h2>

          <p style={{ color: "#64748b", fontSize: "1rem", marginBottom: "30px", maxWidth: "600px", margin: "12px auto 30px" }}>
            Explore our latest collection and find exactly what you're looking for.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/products")}
            style={{
              padding: "14px 36px",
              border: "none",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(37, 99, 235, 0.3)",
            }}
          >
            Browse All Products
          </motion.button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0f172a", color: "white", padding: "50px 40px 25px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "30px", maxWidth: "1200px", margin: "0 auto 30px", paddingBottom: "30px", borderBottom: "1px solid #1e293b" }}>
          {/* Brand Section */}
          <div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "800", marginBottom: "12px", color: "white" }}>ShopEasy</h3>
            <p style={{ color: "#94a3b8", lineHeight: "1.5", marginBottom: "12px", fontSize: "0.9rem" }}>
              Your trusted destination for premium electronics and gadgets.
            </p>
            <div style={{ display: "flex", gap: "12px", fontSize: "1.2rem" }}>
              <span style={{ cursor: "pointer", transition: "transform 0.3s" }}>📱</span>
              <span style={{ cursor: "pointer", transition: "transform 0.3s" }}>💬</span>
              <span style={{ cursor: "pointer", transition: "transform 0.3s" }}>📧</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "15px", color: "white" }}>Quick Links</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>Home</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>Products</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>Cart</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>My Orders</span>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "15px", color: "white" }}>Support</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>Help Center</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>Shipping Info</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>Returns</span>
              </li>
              <li style={{ marginBottom: "8px" }}>
                <span style={{ color: "#94a3b8", cursor: "pointer", fontSize: "0.9rem", transition: "color 0.3s" }}>FAQ</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "15px", color: "white" }}>Contact</h4>
            <p style={{ color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>📞 +1 (555) 123-4567</p>
            <p style={{ color: "#94a3b8", marginBottom: "8px", fontSize: "0.9rem" }}>✉️ support@shopease.com</p>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>📍 123 Commerce St, Tech City</p>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ textAlign: "center", paddingTop: "15px", color: "#64748b", borderTop: "1px solid #1e293b" }}>
          <p style={{ margin: "8px 0", fontSize: "0.85rem" }}>
            © 2026 ShopEasy. All rights reserved.
          </p>
          <p style={{ margin: "8px 0", fontSize: "0.8rem" }}>
            <span style={{ cursor: "pointer", marginRight: "12px" }}>Privacy Policy</span>
            <span style={{ cursor: "pointer", marginRight: "12px" }}>Terms of Service</span>
            <span style={{ cursor: "pointer" }}>Cookie Policy</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -6 }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      style={{
        background: "white",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
        border: "1px solid #e2e8f0",
        textAlign: "center",
        height: "220px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)";
      }}
    >
      <h1 style={{ fontSize: "2.5rem", margin: "0 0 12px 0" }}>{icon}</h1>
      <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#1f2937", margin: "0 0 8px 0" }}>{title}</h3>
      <p style={{ color: "#64748b", margin: 0, lineHeight: "1.5", fontSize: "0.9rem" }}>{text}</p>
    </motion.div>
  );
}

function StatCard({ value, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      style={{ textAlign: "center" }}
    >
      <h1 style={{ color: "white", fontSize: "2.8rem", margin: "0 0 8px 0", fontWeight: "800" }}>
        {value}
      </h1>
      <p style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "1rem", margin: 0, fontWeight: "500" }}>{title}</p>
    </motion.div>
  );
}

export default Home;