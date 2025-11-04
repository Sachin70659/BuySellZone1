import { useState } from "react";

export const AddProduct = ({ setProductList }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    city: "",
    category: "Mobile",
    seller: "",
    contact: "",
    images: []
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle file input (temporary preview)
  const handleFiles = (e) => {
    setForm({ ...form, images: Array.from(e.target.files).map(file => URL.createObjectURL(file)) });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    let newErrors = {};
    ["name", "price", "city", "category", "seller", "contact"].forEach(field => {
      if (!form[field]) newErrors[field] = "Required";
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // ✅ Now backend request inside try block
    try {
      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Add failed");

      // Update list
      setProductList(prev => [...prev, data]);

      alert("✅ Product added successfully!");

      // Clear form
      setForm({
        name: "",
        price: "",
        description: "",
        city: "",
        category: "Mobile",
        seller: "",
        contact: "",
        images: []
      });
      setErrors({});

    } catch (err) {
      alert("❌ Failed to add product: " + err.message);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-4">Add Your Product</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md space-y-4">

        <div>
          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} className="border p-2 w-full rounded" />
          {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
        </div>

        <div>
          <label>Price</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} className="border p-2 w-full rounded" />
          {errors.price && <span className="text-red-500 text-sm">{errors.price}</span>}
        </div>

        <div>
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} className="border p-2 w-full rounded" />
        </div>

        <div>
          <label>City</label>
          <input type="text" name="city" value={form.city} onChange={handleChange} className="border p-2 w-full rounded" />
          {errors.city && <span className="text-red-500 text-sm">{errors.city}</span>}
        </div>

        <div>
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange} className="border p-2 w-full rounded">
            <option value="Mobile">Mobile</option>
            <option value="Bike">Bike</option>
            <option value="Car">Car</option>
            <option value="Laptop">Laptop</option>
            <option value="Furniture">Furniture</option>
            <option value="Cycle">Cycle</option>
            <option value="Scooty">Scooty</option>
            <option value="Electronics">Electronics</option>
          </select>
        </div>

        <div>
          <label>Seller</label>
          <input type="text" name="seller" value={form.seller} onChange={handleChange} className="border p-2 w-full rounded" />
          {errors.seller && <span className="text-red-500 text-sm">{errors.seller}</span>}
        </div>

        <div>
          <label>Contact</label>
          <input type="text" name="contact" value={form.contact} onChange={handleChange} className="border p-2 w-full rounded" />
          {errors.contact && <span className="text-red-500 text-sm">{errors.contact}</span>}
        </div>

        <div>
          <label>Images</label>
          <input type="file" multiple onChange={handleFiles} className="border p-2 w-full rounded" />
        </div>

        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Add Product
        </button>

      </form>
    </div>
  );
};
