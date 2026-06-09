import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api, {
  getReviewSummary,
  getReviews,
  addReview,
} from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [
    reviewSummary,
    setReviewSummary,
  ] = useState(null);

  const [reviews, setReviews] =
    useState([]);

  const [rating, setRating] =
  useState(5);

const [comment, setComment] =
  useState("");

const [submitting, setSubmitting] =
  useState(false);

const [
  successMessage,
  setSuccessMessage,
] = useState("");

const [
  errorMessage,
  setErrorMessage,
] = useState("");

const [relatedProducts, setRelatedProducts] =
  useState([]);

const [recentlyViewed, setRecentlyViewed] =
  useState([]);

const [showImageModal, setShowImageModal] =
  useState(false);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
    fetchRelatedProducts();
  }, [id]);

  const fetchProduct =
    async () => {
      try {
        const response =
          await api.get(
            `/Product/${id}`
          );

        setProduct(
          response.data
        );

        updateRecentlyViewed(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  const fetchRelatedProducts =
    async () => {
      try {
        const response =
          await api.get(
            `/Product/${id}/related`
          );

        setRelatedProducts(
          response.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  const updateRecentlyViewed =
    (currentProduct) => {
      const storedProducts =
        JSON.parse(
          localStorage.getItem(
            "recentlyViewedProducts"
          )
        ) || [];

      const nextProducts = [
        currentProduct,
        ...storedProducts.filter(
          (item) =>
            item.id !==
            currentProduct.id
        ),
      ].slice(0, 5);

      localStorage.setItem(
        "recentlyViewedProducts",
        JSON.stringify(nextProducts)
      );

      setRecentlyViewed(
        nextProducts.filter(
          (item) =>
            item.id !==
            currentProduct.id
        )
      );
    };

  const fetchReviews =
    async () => {
      try {
        const summaryResponse =
          await getReviewSummary(
            id
          );

        const reviewsResponse =
          await getReviews(id);

        console.log(
          "Reviews Count:",
          reviewsResponse.data.length
        );

        console.log(reviewsResponse.data);

        setReviewSummary(
          summaryResponse.data
        );

        setReviews(
          reviewsResponse.data
        );
      } catch (error) {
        console.log(error);
      }
    };

  const handleAddToCart =
    () => {
      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        alert(
          "Please login first"
        );

        navigate("/login");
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
          quantity: 1,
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

      toast.success("Added to cart");
    };
const handleSubmitReview =
  async () => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (!token) {
      alert(
        "Please login first"
      );

      navigate("/login");
      return;
    }

    if (
      comment.trim() === ""
    ) {
      alert(
        "Please enter a review"
      );
      return;
    }

    try {
      setSubmitting(true);

      await addReview({
        productId:
          product.id,
        rating,
        comment,
      });

      setSuccessMessage(
        "Review submitted successfully!"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      setRating(5);
      setComment("");

      await fetchReviews();

      await window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } catch (error) {
      console.log(error);
      
      setErrorMessage(
        "Failed to submit review"
      );
      
      setTimeout(() => {
        setErrorMessage("");
      }, 3000);
    } finally {
      setSubmitting(false);
    }
  };
  if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading...
    </div>
  );
}

if (!product) {
  return (
    <div className="flex justify-center items-center h-screen">
      Product not found.
    </div>
  );
}
return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8">
        {/* Product Section */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Image */}

          <div>
           <img
  src={`https://localhost:7008${product.imageUrl}`}
  alt={product.name}
  onClick={() => setShowImageModal(true)}
  className="
    w-full
    h-[450px]
    object-contain
    rounded-2xl
    bg-slate-50
    p-4
    cursor-zoom-in
    hover:scale-105
    transition
    duration-300
  "
/>
          </div>

          {/* Details */}

          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-3">
              {product.name}
              </h1>

            {reviewSummary && (
            <div className="flex items-center gap-3 mb-4">
              <span className="text-yellow-500 text-xl">
                ⭐
              </span>

              <strong>
                {reviewSummary.averageRating}
              </strong>

              <span className="text-gray-500">
                ({reviewSummary.reviewCount} Reviews)
              </span>
            </div>
          )}


             <p className="text-gray-500 mb-4">
            Category: {product.categoryName}
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mb-5">
            ₹{product.price?.toLocaleString()}
          </h2>

          <p className="text-gray-600 leading-8 mb-6">
            {product.description}
          </p>

 {product.stock > 0 ? (
            <p className="text-green-600 font-semibold mb-6">
              ✅ In Stock ({product.stock})
            </p>
          ) : (
            <p className="text-red-600 font-semibold mb-6">
              ❌ Out Of Stock
            </p>
          )}
          if(!isAdminUser) { 
              <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`
              w-fit
              px-8
              py-3
              rounded-xl
              text-white
              font-semibold
              transition
              ${
                product.stock === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }
            `}
          >
            Add To Cart
          </button>
          }

          
          </div>
        </div>

        {/* Reviews */}

          <div className="mt-12 border-t border-gray-200 pt-8">

        <h2 className="text-2xl font-bold mb-6">
          Customer Reviews
        </h2>

        <div className="bg-slate-50 rounded-2xl p-6 mb-8">

          <h3 className="text-xl font-semibold mb-4">
            Write a Review
          </h3>
  {successMessage && (
  <div className="
    bg-green-100
    border
    border-green-300
    text-green-700
    rounded-xl
    px-4
    py-3
    mb-4
  ">
    ✅ {successMessage}
  </div>
)}

{errorMessage && (
  <div className="
    bg-red-100
    border
    border-red-300
    text-red-700
    rounded-xl
    px-4
    py-3
    mb-4
  ">
    ❌ {errorMessage}
  </div>
)}
  <div className="mb-5"> 
        <label className="font-medium mb-2">
      Rating:
    </label>

<div className="flex gap-2 mt-3">
  {[1, 2, 3, 4, 5].map(
    (star) => (
       <span
        key={star}
        onClick={() => setRating(star)}
        className={`
          text-4xl
          cursor-pointer
          transition
          ${
            star <= rating
              ? "text-yellow-400"
              : "text-gray-300"
          }
        `}
      >
        ★
      </span>
    )
  )}
</div>
  </div>

  <textarea
  value={comment}
  onChange={(e) =>
    setComment(e.target.value)
  }
  placeholder="Write your review..."
  rows={4}
  className="
    w-full
    border
    border-gray-300
    rounded-xl
    p-3
    mb-4
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
  "
/>

  <button
  onClick={handleSubmitReview}
  disabled={submitting}
  className="
    bg-blue-600
    hover:bg-blue-700
    text-white
    px-6
    py-3
    rounded-xl
  "
>
  {submitting
    ? "Submitting..."
    : "Submit Review"}
</button>
</div>
          {reviews.length >
          0 ? (
            reviews.map(
              (
                review
              ) => (
                <div
                  key={
                    review.id
                  }
                  style={{
                    padding:
                      "15px 0",
                    borderBottom:
                      "1px solid #e5e7eb",
                  }}
                >
                  <div
                    style={{
                      color:
                        "#f59e0b",
                      fontSize:
                        "18px",
                      marginBottom:
                        "8px",
                    }}
                  >
                    {"⭐".repeat(
                      review.rating
                    )}
                  </div>

                  <p
                    style={{
                      marginBottom:
                        "5px",
                    }}
                  >
                    {
                      review.comment
                    }
                  </p>

                  <small
                    style={{
                      color:
                        "#64748b",
                    }}
                  >
                    {new Date(
                      review.createdAt
                    ).toLocaleDateString()}
                  </small>
                </div>
              )
            )
          ) : (
            <p>
              No reviews
              available.
            </p>
          )}
        </div>
      </div>

      {(relatedProducts.length > 0 || recentlyViewed.length > 0) && (
        <div
          style={{
            marginTop: "30px",
            display: "grid",
            gap: "30px",
          }}
        >
          {relatedProducts.length > 0 && (
            <section className="bg-white rounded-3xl shadow-lg p-6 ">
              <h2>Related Products</h2>
              <div className="
  grid
  grid-cols-1
  sm:grid-cols-2
  md:grid-cols-3
  lg:grid-cols-4
  gap-5
">
                {relatedProducts.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(`/products/${item.id}`)}
                     className="
    text-left
    bg-white
    border
    border-gray-200
    rounded-2xl
    p-4
    hover:shadow-lg
    transition-all
    duration-300
  "
                  >
                    <img
                      src={
                        item.imageUrl
                          ? `https://localhost:7008${item.imageUrl}`
                          : "https://via.placeholder.com/220x150?text=No+Image"
                      }
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "140px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        marginBottom: "10px",
                      }}
                    />
                    <strong>{item.name}</strong>
                    <p
                      style={{
                        color: "#2563eb",
                        fontWeight: "700",
                        margin: "8px 0",
                      }}
                    >
                      Rs. {item.price?.toLocaleString()}
                    </p>
                    <span
                      style={{
                        color: "#6b7280",
                      }}
                    >
                      ⭐ {item.averageRating} ({item.reviewCount})
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {recentlyViewed.length > 0 && (
            <section
              style={{
                background: "#fff",
                borderRadius: "20px",
                padding: "25px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <h2>Recently Viewed</h2>
              <div
                className="
  grid
  grid-cols-2
  md:grid-cols-3
  lg:grid-cols-5
  gap-4
"
              >
                {recentlyViewed.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(`/products/${item.id}`)}
                    style={{
                      textAlign: "left",
                      background: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px",
                      padding: "12px",
                      cursor: "pointer",
                    }}
                  >
                    <img
                      src={
                        item.imageUrl
                          ? `https://localhost:7008${item.imageUrl}`
                          : "https://via.placeholder.com/180x120?text=No+Image"
                      }
                      alt={item.name}
                      className="w-full h-36 object-contain rounded-xl mb-3 "
                    />
                    <strong>{item.name}</strong>
                    <p
                      style={{
                        color: "#2563eb",
                        fontWeight: "700",
                        margin: "8px 0 0",
                      }}
                    >
                      Rs. {item.price?.toLocaleString()}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
      {showImageModal && (
  <div
    onClick={() =>
      setShowImageModal(false)
    }
    className="
      fixed
      inset-0
      bg-black/80
      z-50
      flex
      items-center
      justify-center
      p-8
    "
  >
    <img
      src={`https://localhost:7008${product.imageUrl}`}
      alt={product.name}
      className="
        max-h-[90vh]
        max-w-[90vw]
        object-contain
      "
    />
  </div>
)}
    </div>
    
  );
}

export default ProductDetails;
