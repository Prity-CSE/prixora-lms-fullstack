import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Courses", path: "/courses" },
  { name: "Instructors", path: "/instructors" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <NavLink
            to="/"
            className="text-4xl font-black tracking-tight"
          >
            <span className="text-violet-700">PRI</span>

            <span className="text-cyan-500">XORA</span>
          </NavLink>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex gap-10">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `font-medium transition ${
                    isActive
                      ? "text-violet-700"
                      : "text-slate-700 hover:text-violet-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </nav>

          {/* Desktop Button */}

          <div className="hidden lg:flex gap-4">

            <button className="font-semibold">
              Login
            </button>

            <button className="bg-violet-700 hover:bg-violet-800 transition text-white px-6 py-3 rounded-xl font-semibold">
              Get Started
            </button>

          </div>

          {/* Mobile Icon */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-4xl"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="lg:hidden bg-white border-t">

          <div className="flex flex-col p-6 gap-5">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-slate-700"
              >
                {item.name}
              </NavLink>
            ))}

            <button className="bg-violet-700 text-white py-3 rounded-xl mt-2">
              Get Started
            </button>

          </div>

        </div>
      )}
    </header>
  );
};

export default Navbar;