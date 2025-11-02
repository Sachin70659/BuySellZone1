import { useState } from "react";
import { ProductCard } from "../pages/ProductCard";

export const Home = ({ productList, setProductList, wishlist, setWishlist }) => {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  // DELETE Product safely
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`http://localhost:5000/products/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (res.ok) {
        setProductList(prev => prev.filter(p => p.id !== id));
        alert(data.message || "Product deleted successfully");
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (err) {
      console.error("Delete Error:", err);
      alert("Delete failed: " + err.message);
    }
  };

  // EDIT Product safely
  const editProduct = async (product) => {
    const name = prompt("Name:", product.name);
    if (!name) return;
    const price = prompt("Price:", product.price);
    if (!price) return;
    const description = prompt("Description:", product.description || "");
    const city = prompt("City:", product.city || "");
    const category = prompt("Category:", product.category || "");
    const seller = prompt("Seller:", product.seller || "");
    const contact = prompt("Contact:", product.contact || "");

    const updatedProduct = { name, price, description, city, category, seller, contact };

    try {
      const res = await fetch(`http://localhost:5000/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct)
      });
      const data = await res.json();

      if (res.ok) {
        setProductList(prev => prev.map(p => (p.id === product.id ? { ...p, ...updatedProduct } : p)));
        alert(data.message || "Product updated successfully");
      } else {
        alert(data.message || "Update failed");
      }
    } catch (err) {
      console.error("Edit Error:", err);
      alert("Update failed: " + err.message);
    }
  };

  // FILTER Products safely
  const filteredProducts = Array.isArray(productList)
    ? productList
        .filter(item => item && item.name && item.id)
        .filter(item =>
          item.name.toLowerCase().includes(search.toLowerCase()) &&
          (filterCategory === "All" || item.category === filterCategory)
        )
    : [];

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      {/* Search + Filter */}
      <div className="bg-white shadow-md p-4 rounded-lg mb-6 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="🔍 Search Products..."
          className="border p-2 rounded w-full sm:w-2/3"
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border p-2 rounded w-full sm:w-1/3"
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Mobile">Mobile</option>
          <option value="Bike">Bike</option>
          <option value="Car">Car</option>
          <option value="Laptop">Laptop</option>
          <option value="Furniture">Furniture</option>
          <option value="Cycle">Cycle</option>
        </select>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(item => (
            <ProductCard
              key={item.id}
              product={item}
              wishlist={wishlist}
              setWishlist={setWishlist}
              onDelete={() => deleteProduct(item.id)}
              onEdit={() => editProduct(item)}
            />
          ))}
        </div>
      ) : (
        <h2 className="text-center text-gray-600 text-xl mt-10">😕 No Product Found</h2>
      )}
    </div>
  );
};
