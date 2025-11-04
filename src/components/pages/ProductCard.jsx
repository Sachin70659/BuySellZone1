import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export const ProductCard = ({ product, wishlist, setWishlist, onDelete, onEdit }) => {
  const isFav = wishlist?.some(w => w.id === product.id);

  const toggleFav = () => {
    if (!setWishlist) return;
    setWishlist(prev => {
      if (prev.some(p => p.id === product.id)) return prev.filter(p => p.id !== product.id);
      return [...prev, product];
    });
  };

  return (
    <div className="bg-white p-4 shadow rounded flex flex-col">
      <img
        src={product.images?.[0] || "/images/default.jpg"}
        alt={product.name || "Product"}
        className="w-full h-40 object-cover rounded mb-2"
      />

      <h3 className="font-semibold text-lg">{product.name || "Unnamed Product"}</h3>
      <p className="text-gray-600">{product.description || "No description"}</p>
      <p className="font-bold mt-1">₹ {product.price || "0"}</p>

      {/* ✅ Buy / View Button */}
      <Link
        to={`/product/${product.id}`}
        className="mt-2 bg-green-500 text-white py-1 rounded text-center hover:bg-green-600"
      >
        View / Buy
      </Link>

      <div className="flex justify-between items-center mt-2">
        <button onClick={toggleFav} className={`text-red-500 ${isFav ? "font-bold" : ""}`}>
          <Heart size={20} /> {isFav ? "Remove" : "Wishlist"}
        </button>

        <div className="space-x-2">
          <button onClick={onEdit} className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
            Edit
          </button>
          <button onClick={onDelete} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
