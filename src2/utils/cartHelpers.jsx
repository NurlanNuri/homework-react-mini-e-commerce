export const fetchProducts = async (setProducts, setError, setLoading) => {
  try {
    const res = await fetch("https://dummyjson.com/products");
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await res.json();
    setProducts(data.products);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
