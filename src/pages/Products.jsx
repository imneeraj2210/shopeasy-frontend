import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] =
  useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .get(`/Product/page/${currentPage}/size/8`)
      .then((response) => {
  console.log("PRODUCT RESPONSE:", response.data);

  setProducts(response.data.items || []);

setTotalPages(
  response.data.totalPages || 1
);

  setError("");
})
      .catch((error) => {
        console.error(error);
        setError("Failed to load products.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [currentPage]);

  const categories = Array.from(
    new Set(
      products
        .map((product) => product.categoryName)
        .filter(Boolean)
    )
  );

  let filteredProducts = [...products];

  if (search.trim() !== "") {
    const query = search.trim().toLowerCase();
    filteredProducts = filteredProducts.filter((product) => {
      return (
        product.name?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.categoryName?.toLowerCase().includes(query)
      );
    });
  }

  if (selectedCategory) {
    filteredProducts = filteredProducts.filter(
      (product) => product.categoryName === selectedCategory
    );
  }

  if (sortBy === "priceLowHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHighLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "nameAZ") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  } else if (sortBy === "nameZA") {
    filteredProducts.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  console.log("Products:", products.length);
  console.log("Filtered:", filteredProducts.length);
  console.log("Category:", selectedCategory);
  console.log("Sort:", sortBy);

  return (
    <div
      style={{
        padding: "30px"
      }}
    >
      <h1>Products</h1>

      <style>{`
        .products-toolbar {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: 20px;
          align-items: flex-end;
        }

        .products-toolbar__search {
          flex: 1 1 auto;
          min-width: 320px;
          max-width: 500px;
        }

        .products-toolbar__field {
          width: 220px;
          min-width: 220px;
        }

        .products-toolbar__field label,
        .products-toolbar__search label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
        }

        .products-toolbar__search input,
        .products-toolbar__field select {
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid #d1d5db;
          background: white;
          box-sizing: border-box;
        }

        @media (max-width: 900px) {
          .products-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .products-toolbar__search,
          .products-toolbar__field {
            width: 100%;
            max-width: 100%;
          }
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
      `}</style>

      <div className="products-toolbar">
        <div className="products-toolbar__search">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="products-toolbar__field">
          <label>Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="products-toolbar__field">
          <label>Sort</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Default</option>
            <option value="priceLowHigh">Price Low → High</option>
            <option value="priceHighLow">Price High → Low</option>
            <option value="nameAZ">Name A → Z</option>
            <option value="nameZA">Name Z → A</option>
          </select>
        </div>
      </div>

      <div className="products-grid">
        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p
            style={{
              color: "#ef4444",
              fontWeight: "600"
            }}
          >
            {error}
          </p>
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            marginTop: "30px"
          }}
        >
          <button
            onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
            disabled={currentPage === 1}
            style={{
              padding: "8px 14px",
              border: "none",
              borderRadius: "8px",
              background: currentPage === 1 ? "#e5e7eb" : "#2563eb",
              color: currentPage === 1 ? "#6b7280" : "white",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
              fontWeight: "600"
            }}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              style={{
                padding: "8px 12px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                background: currentPage === page ? "#111827" : "white",
                color: currentPage === page ? "white" : "#111827",
                cursor: "pointer",
                fontWeight: "700"
              }}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
            disabled={currentPage === totalPages}
            style={{
              padding: "8px 14px",
              border: "none",
              borderRadius: "8px",
              background: currentPage === totalPages ? "#e5e7eb" : "#2563eb",
              color: currentPage === totalPages ? "#6b7280" : "white",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              fontWeight: "600"
            }}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Products;
