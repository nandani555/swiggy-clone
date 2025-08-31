import { useSelector } from "react-redux";
import { Link } from "react-router"; // Make sure you're using react-router-dom
import { FaCalendarAlt, FaSearch, FaTags, FaQuestionCircle, FaUser, FaShoppingCart } from "react-icons/fa";

export default function RestHeader() {
  const counter = useSelector((state) => state.cartslice.count);

  return (
    <div className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center text-sm font-medium">
      {/* Left Section */}
      <div className="flex items-center gap-6">
        <div className="text-orange-600 text-xl font-bold flex items-center gap-2">
          <span className="text-2xl">🍴</span> Swiggy
        </div>
        <div className="relative group">
          <button className="flex items-center gap-1 text-gray-700 hover:text-orange-600">
            Other ▼
          </button>
          {/* Dropdown (optional) */}
          <div className="absolute hidden group-hover:block bg-white shadow-md mt-2 p-2 rounded">
            <p className="hover:text-orange-600 cursor-pointer">Mumbai</p>
            <p className="hover:text-orange-600 cursor-pointer">Delhi</p>
            <p className="hover:text-orange-600 cursor-pointer">Bangalore</p>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 text-gray-700">
        <Link to="/corporate" className="flex items-center gap-2 hover:text-orange-600">
          <FaCalendarAlt /> Swiggy Corporate
        </Link>
        <Link to="/search" className="flex items-center gap-2 hover:text-orange-600">
          <FaSearch /> Search
        </Link>
        <Link to="/offers" className="flex items-center gap-2 hover:text-orange-600 relative">
          <FaTags /> Offers
          <span className="absolute -top-2 -right-4 bg-orange-500 text-white text-xs px-1 rounded">NEW</span>
        </Link>
        <Link to="/help" className="flex items-center gap-2 hover:text-orange-600">
          <FaQuestionCircle /> Help
        </Link>
        <Link to="/signin" className="flex items-center gap-2 hover:text-orange-600">
          <FaUser /> Sign In
        </Link>
        <Link to="/checkout" className="flex items-center gap-2 hover:text-orange-600">
          <FaShoppingCart /> Cart ({counter})
        </Link>
      </div>
    </div>
  );
}
