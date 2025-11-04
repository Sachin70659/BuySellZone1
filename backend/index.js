import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Default products (Backup list)
const defaultProducts = [
  { id: 1, name: "Hero Splendor", price: 8000, description: "Good mileage.", city: "Kanpur", category: "Bike", seller: "Raman", contact: "9876543210" },
  { id: 2, name: "Honda Activa", price: 28000, description: "Well maintained scooty.", city: "Lucknow", category: "Scooty", seller: "Deepak", contact: "9900123456" },
  { id: 3, name: "Royal Enfield Bullet", price: 65000, description: "Classic model.", city: "Kanpur", category: "Bike", seller: "Rohit", contact: "7896541230" },
  { id: 4, name: "Bajaj Pulsar", price: 35000, description: "Sport look.", city: "Delhi", category: "Bike", seller: "Vikram", contact: "9874509876" },
  { id: 5, name: "TVS Scooty Pep", price: 15000, description: "City riding easy.", city: "Agra", category: "Scooty", seller: "Anjali", contact: "9811112222" },
  { id: 6, name: "Honda Shine", price: 30000, description: "Smooth engine.", city: "Kanpur", category: "Bike", seller: "Suresh", contact: "8080808080" },
  { id: 7, name: "HF Deluxe", price: 26000, description: "Reliable bike.", city: "Varanasi", category: "Bike", seller: "Armaan", contact: "9090909090" },
  { id: 8, name: "Ranger Cycle", price: 1800, description: "Daily use cycle.", city: "Kanpur", category: "Cycle", seller: "Sonu", contact: "9933221100" },
  { id: 9, name: "Dell Laptop i5", price: 12000, description: "8GB RAM.", city: "Lucknow", category: "Laptop", seller: "Amit", contact: "9898989898" },
  { id: 10, name: "Redmi Note 9", price: 6000, description: "Battery good.", city: "Kanpur", category: "Mobile", seller: "Sahil", contact: "9878811223" },
  { id: 11, name: "iPhone 7", price: 7500, description: "128GB", city: "Delhi", category: "Mobile", seller: "Ravi", contact: "8822110099" },
  { id: 12, name: "Alto 800", price: 160000, description: "Family car.", city: "Kanpur", category: "Car", seller: "Rajesh", contact: "8800553322" },
  { id: 13, name: "Hero Maestro", price: 20000, description: "New tyres.", city: "Varanasi", category: "Scooty", seller: "Pawan", contact: "8123456789" },
  { id: 14, name: "Samsung LED TV", price: 4500, description: "Working.", city: "Agra", category: "Electronics", seller: "Mukesh", contact: "7979797979" },
  { id: 15, name: "Atlas Bicycle", price: 1500, description: "Daily commute.", city: "Kanpur", category: "Cycle", seller: "Shivam", contact: "7000112233" },
];

let db;

// ✅ Connect Database
const initDB = async () => {
  try {
    db = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "buysellzone",
    });
    console.log("✅ Database Connected Successfully");
  } catch (err) {
    console.log("❌ DB Connection Failed → Using default data");
    db = null;
  }
};

await initDB();

// ✅ FIX → Root page response (Stops "<!DOCTYPE" JSON error)
app.get("/", (req, res) => {
  res.send("✅ Backend is live and working!");
});

// ✅ Get Products
app.get("/products", async (req, res) => {
  try {
    if (!db) return res.json(defaultProducts);

    const [rows] = await db.execute("SELECT * FROM products");
    res.json(rows.length ? rows : defaultProducts);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

// ✅ Add Product
app.post("/products", async (req, res) => {
  const { name, price, description, city, category, seller, contact, images = [] } = req.body;

  try {
    if (!db) {
      return res.json({ id: Date.now(), name, price, description, city, category, seller, contact, images });
    }

    const [result] = await db.execute(
      "INSERT INTO products (name, price, description, city, category, seller, contact, images) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [name, price, description, city, category, seller, contact, JSON.stringify(images)]
    );

    res.json({ id: result.insertId, name, price, description, city, category, seller, contact, images });

  } catch (err) {
    res.status(500).json({ message: "Add product failed", error: err.message });
  }
});

// ✅ Delete Product
app.delete("/products/:id", async (req, res) => {
  try {
    if (!db) return res.json({ message: "Cannot delete default data." });

    await db.execute("DELETE FROM products WHERE id=?", [req.params.id]);
    res.json({ message: "Product deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

// ✅ Update Product
app.put("/products/:id", async (req, res) => {
  const { name, price, description, city, category, seller, contact } = req.body;

  try {
    if (!db) return res.json({ message: "Cannot update default data." });

    await db.execute(
      "UPDATE products SET name=?, price=?, description=?, city=?, category=?, seller=?, contact=? WHERE id=?",
      [name, price, description, city, category, seller, contact, req.params.id]
    );

    res.json({ message: "Product updated successfully" });

  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
});

// ✅ Start Server
app.listen(5000, () => {
  console.log("🚀 Server Running → http://localhost:5000");
});
