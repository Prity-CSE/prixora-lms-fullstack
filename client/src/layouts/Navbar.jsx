import { Link } from "react-router-dom";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold tracking-wide">
          <span className="text-violet-700">PRI</span>
          <span className="text-cyan-500">XORA</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link to="/" className="hover:text-violet-700 transition">
            Home
          </Link>

          <Link to="/courses" className="hover:text-violet-700 transition">
            Courses
          </Link>

          <Link to="/instructors" className="hover:text-violet-700 transition">
            Instructors
          </Link>

          <Link to="/about" className="hover:text-violet-700 transition">
            About
          </Link>

          <Link to="/contact" className="hover:text-violet-700 transition">
            Contact
          </Link>
        </nav>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="font-medium hover:text-violet-700">
            Login
          </button>

          <button className="bg-violet-700 hover:bg-violet-800 transition text-white px-5 py-2 rounded-xl font-semibold shadow-md">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-3xl">
          <HiOutlineMenuAlt3 />
        </button>

      </div>
    </header>
  );
};

export default Navbar;