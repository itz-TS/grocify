import { useState } from "react";
import { ShoppingCart, MapPin, Search, User, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { getCartCount } = useCart();

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-4 px-6 py-3 max-w-[1400px] mx-auto">

        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <h1 className="text-2xl font-extrabold text-primary tracking-tight">
            Groc<span className="text-secondary">ify</span>
          </h1>
        </Link>

        {/* Location Selector */}
        <div className="flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1.5 cursor-pointer hover:border-primary transition-all flex-shrink-0">
          <MapPin size={16} className="text-primary" />
          <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">
            Select Location
          </span>
          <ChevronDown size={14} className="text-gray-500" />
        </div>

        {/* Search Bar */}
        <div className="flex-1 flex items-center border-2 border-primary rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder='Search for "vegetables, fruits, dairy..."'
            className="w-full px-4 py-2 text-sm outline-none text-gray-700"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="bg-primary px-4 py-2 text-white hover:bg-green-600 transition-all">
            <Search size={20} />
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <Link
            to="/login"
            className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-primary transition-all"
          >
            <User size={20} />
            <span>Login</span>
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all"
          >
            <ShoppingCart size={20} />
            <span className="text-sm font-semibold">My Cart</span>
            <span className="bg-white text-primary text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {getCartCount()}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;