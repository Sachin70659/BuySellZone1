import { products } from "./components/Data/Product"; // path check kare
import {useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/pages/Home";
import { AddProduct } from "./components/pages/AddProduct";
import { ProductDetails } from "./components/pages/ProductDetails";
import { ProductCard } from "./components/pages/ProductCard";
import { About } from "./components/pages/About";
import "./App.css";
import { Contact } from "./components/pages/Contact";
import { WhatsappButton } from "./components/WhatsappButton";
import { Footer } from "./components/Footer";
export const App = () => {
  const [productList, setProductList] = useState(products); // directly from Product.jsx
  const [wishlist, setWishlist] = useState(JSON.parse(localStorage.getItem("wishlist")) || []);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              productList={productList}
              setProductList={setProductList}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        <Route path="/product/:id" element={<ProductDetails productList={productList} />} />
        <Route
          path="/wishlist"
          element={
            <div className="grid grid-cols-2 gap-4">
              {wishlist.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  wishlist={wishlist}
                  setWishlist={setWishlist}
                />
              ))}
            </div>
          }
        />
      </Routes>
    <WhatsappButton />
    <Footer/>
    </Router>
  );
};
