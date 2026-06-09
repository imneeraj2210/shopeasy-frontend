import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import api, { getDashboardStats } from "../services/api";
import DashboardCard from "../components/DashboardCard";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState({
    revenueByMonth: [],
    ordersByStatus: [],
    productsByCategory: [],
    lowStockProducts: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

useEffect(() => {
  const fetchDashboard = async () => {
    try {
      const statsResponse =
        await getDashboardStats();

      const chartsResponse =
        await api.get(
          "/Dashboard/charts"
        );

      setStats(
        statsResponse.data
      );

      setCharts(
        chartsResponse.data
      );

      setError("");
    }
    catch (err) {
      console.error(
        "Dashboard error:",
        err
      );

      setError(
        "Unable to load dashboard metrics."
      );
    }
    finally {
      setLoading(false);
    }
  };

  fetchDashboard();
}, []);

  if (loading) {
  return (
    <div className="
      min-h-[80vh]
      flex
      items-center
      justify-center
    ">
      <div className="
        w-12
        h-12
        border-4
        border-blue-600
        border-t-transparent
        rounded-full
        animate-spin
      " />
    </div>
  );
}

  if (error) {
  return (
    <div className="
      min-h-[80vh]
      flex
      items-center
      justify-center
    ">
      <div className="
        bg-red-50
        border
        border-red-200
        text-red-700
        px-6
        py-4
        rounded-xl
      ">
        {error}
      </div>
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
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
  <span
    className="
      inline-block
      bg-blue-100
      text-blue-700
      px-4
      py-1
      rounded-full
      text-sm
      font-semibold
    "
  >
    Admin Dashboard
  </span>

  <h1
    className="
      mt-4
      text-5xl
      font-bold
      text-slate-900
    "
  >
    Welcome Back 👋
  </h1>

  <p
    className="
      mt-3
      text-slate-500
      max-w-2xl
      leading-7
    "
  >
    Monitor products, orders, reviews and revenue
    from a single admin console.
  </p>
</header>

        <div
  className="
    grid
    grid-cols-1
    sm:grid-cols-2
    xl:grid-cols-4
    gap-6
  "
>
          <DashboardCard
            title="Total Products"
            value={stats.totalProducts}
            icon="📦"
            accent="bg-blue-600"
          />
          <DashboardCard
            title="Total Orders"
            value={stats.totalOrders}
            icon="🧾"
            accent="bg-green-600"
          />
          <DashboardCard
            title="Total Reviews"
            value={stats.totalReviews}
            icon="⭐"
            accent="bg-purple-600"
          />
          <DashboardCard
            title="Total Revenue"
            value={`Rs. ${stats.totalRevenue?.toLocaleString()}`}
            icon="₹"
            accent="bg-orange-600"
          />
        </div>

        <div
  className="
    grid
    grid-cols-1
    lg:grid-cols-2
    gap-6
    mt-8
  "
>
          <div
className="
    bg-white
    rounded-3xl
    shadow-lg
    border
    border-slate-100
    p-6
    min-h-[320px]
  "
>
            <h3
  className="
    text-xl
    font-bold
    text-slate-800
    mb-5
  "
>Revenue By Month</h3>
            <div style={{ width: "100%", height: "280px" }}>
              <ResponsiveContainer>
                <BarChart data={charts.revenueByMonth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div
  className="
    bg-white
    rounded-3xl
    shadow-lg
    border
    border-slate-100
    p-6
    min-h-[320px]
  "
>
            <h3 className="text-xl font-bold text-slate-800 mb-5">Orders By Status</h3>
            <div style={{ width: "100%", height: "280px" }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={charts.ordersByStatus}
                    dataKey="count"
                    nameKey="status"
                    outerRadius={95}
                    label
                  >
                    {charts.ordersByStatus.map((entry, index) => (
                      <Cell key={entry.status} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div
  className="
    bg-white
    rounded-3xl
    shadow-lg
    border
    border-slate-100
    p-6
    min-h-[320px]
  "
>
            <h3 className="text-xl font-bold text-slate-800 mb-5">Products By Category</h3>
            <div style={{ width: "100%", height: "280px" }}>
              <ResponsiveContainer>
                <BarChart data={charts.productsByCategory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0f766e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div
  className="
    bg-white
    rounded-3xl
    shadow-lg
    border
    border-slate-100
    p-6
    min-h-[320px]
  "
>
            <h3 className="text-xl font-bold text-slate-800 mb-5">Low Stock Products</h3>
            {charts.lowStockProducts.length === 0 ? (
              <p style={{ color: "#166534", fontWeight: "600" }}>
                All products have healthy stock levels.
              </p>
            ) : (
              <div style={{ display: "grid", gap: "10px" }}>
                {charts.lowStockProducts.map((product) => (
                  <div
  key={product.id}
  className={`
    flex
    justify-between
    items-center
    p-4
    rounded-xl
    font-semibold
    ${
      product.stock <= 3
        ? "bg-red-100 text-red-700"
        : "bg-yellow-100 text-yellow-700"
    }
  `}
>
                    <span>{product.name}</span>
                    <span>{product.stock} left</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const STATUS_COLORS = [
  "#f59e0b",
  "#2563eb",
  "#6366f1",
  "#16a34a",
  "#ef4444"
];

export default AdminDashboard;
