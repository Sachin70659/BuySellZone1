import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Tailwind classes for active and default links
  const linkClass = "hover:ring hover:px-4 hover:bg-blue-200 transition";
  const activeClass = "text-blue-600 font-bold";

  return (
    <nav className="bg-gray-100 text-gray-800 px-10 py-2 flex items-center justify-between sticky top-0 z-50 border-b">

      <h1 className="font-bold text-red-400 text-xl hover:ring hover:px-3 hover:bg-blue-200 transition">
        BuySellZone
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-8 text-lg">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? activeClass : linkClass}
        >
          Home
        </NavLink>
          <NavLink 
          to="/About" 
          className={({ isActive }) => isActive ? activeClass : linkClass}
        >
          About
        </NavLink>
          <NavLink 
          to="/contact" 
          className={({ isActive }) => isActive ? activeClass : linkClass}
        >
          Contact
        </NavLink>
        <NavLink 
          to="/add" 
          className={({ isActive }) => isActive ? activeClass : linkClass}
        >
          Sell Product
        </NavLink>
        <NavLink 
          to="/wishlist" 
          className={({ isActive }) => isActive ? "text-red-600 font-bold flex items-center gap-1" : "flex items-center gap-1 " + linkClass}
        >
          <Heart size={20} /> Wishlist
        </NavLink>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setOpen(!open)} 
        className="md:hidden"
        aria-label="Toggle menu"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      <div className={`absolute top-16 left-0 w-full bg-gray-200 text-black flex flex-col text-center py-4 space-y-4 md:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-96' : 'max-h-0'}`}>
        <NavLink to="/" onClick={() => setOpen(false)} className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/add" onClick={() => setOpen(false)} className={linkClass}>
          Sell Product
        </NavLink>
        <NavLink to="/wishlist" onClick={() => setOpen(false)} className="text-red-600 font-semibold">
          ♥ Wishlist
        </NavLink>
      </div>

    </nav>
  );
};
