import axios from "axios";

const api = axios.create({
  baseURL:
    "https://localhost:7008/api",
});

api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem(
        "token"
      );

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  }
);

export const getReviewSummary = (
  productId
) =>
  api.get(
    `/review/product/${productId}/summery`
  );

export const getReviews = (
  productId
) =>
  api.get(
    `/review/product/${productId}`
  );

export const addReview = (
  data
) =>
  api.post(
    "/review",
    data
  );

export const getDashboardStats = () =>
  api.get("/Dashboard");

export default api;