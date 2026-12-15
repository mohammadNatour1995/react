// All requests to the products API live here.
// If the API URL changes, you only need to update this one file.
const BASE_URL = "https://dummyjson.com/products";

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json();
}

export const getCategories = () => request("/categories");

export const getProductById = (id) => request(`/${id}`);

export const getProductsByCategory = (category) =>
  request(`/category/${category}`);

export const searchProducts = (query) =>
  request(`/search?q=${encodeURIComponent(query)}`);
