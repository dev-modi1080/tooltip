import { useState, useRef, useEffect } from "react";
import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun, Menu, X, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router";

const COMPONENTS_LIST = [
  { name: "Button", path: "/components/button", desc: "Interactive animated buttons" },
  { name: "Card", path: "/components/card", desc: "3D tilt & motion card containers" },
  { name: "Modal", path: "/components/modal", desc: "Animated dialog popups" },
  { name: "Input", path: "/components/input", desc: "Floating, animated & icon inputs" },
  { name: "Navbar", path: "/components/navbar", desc: "Header navigation bar" },
  { name: "Carousel", path: "/components/carousel", desc: "GSAP motion slider" },
  { name: "Tooltip", path: "/components/tooltip", desc: "Contextual hover popovers" },
  { name: "Layout", path: "/components/layout", desc: "App shell & grid system" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);

  const filteredComponents = searchQuery.trim()
    ? COMPONENTS_LIST.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectComponent = (path: string) => {
    navigate(path);
    setSearchQuery("");
    setSearchOpen(false);
  };

  return (
    <nav className="h-16 w-full flex items-center justify-between px-6 border-b border-gray-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 transition-colors">
      {/* Brand Logo */}
      <div className="flex items-center gap-8">
        <h1
          onClick={() => navigate("/")}
          className="font-extrabold text-2xl tracking-tight cursor-pointer flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:opacity-90 transition"
        >
          <Sparkles size={22} /> EaseUI
        </h1>

        {/* Search Bar with Dropdown */}
        <div ref={searchRef} className="relative hidden sm:block w-64 lg:w-80">
          <div className="flex items-center bg-gray-50 dark:bg-slate-800 rounded-lg px-3 py-1.5 border border-gray-200 dark:border-slate-700 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition">
            <Search size={16} className="text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search components..."
              className="w-full bg-transparent outline-none text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Search Dropdown */}
          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-lg shadow-xl overflow-hidden z-50">
              {filteredComponents.length > 0 ? (
                <ul className="py-1 divide-y divide-gray-100 dark:divide-slate-900">
                  {filteredComponents.map((item) => (
                    <li
                      key={item.name}
                      onClick={() => handleSelectComponent(item.path)}
                      className="px-4 py-2.5 hover:bg-indigo-50 dark:hover:bg-slate-900 cursor-pointer transition flex items-center justify-between"
                    >
                      <div>
                        <div className="font-semibold text-sm text-gray-900 dark:text-white">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {item.desc}
                        </div>
                      </div>
                      <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                        Docs →
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                  No components found matching "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex items-center gap-6 font-medium text-sm text-gray-600 dark:text-gray-300">
        <li
          onClick={() => navigate("/components/button")}
          className={`cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition ${
            location.pathname.startsWith("/components")
              ? "text-indigo-600 dark:text-indigo-400 font-semibold"
              : ""
          }`}
        >
          Components
        </li>
        <li
          onClick={() => navigate("/templates")}
          className={`cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition ${
            location.pathname === "/templates"
              ? "text-indigo-600 dark:text-indigo-400 font-semibold"
              : ""
          }`}
        >
          Templates
        </li>
        <li
          onClick={() => navigate("/about")}
          className={`cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition ${
            location.pathname === "/about"
              ? "text-indigo-600 dark:text-indigo-400 font-semibold"
              : ""
          }`}
        >
          About
        </li>

        {/* Dark Mode Toggle */}
        <li
          className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition"
          onClick={() => dispatch(toggleTheme())}
          title="Toggle Dark/Light Mode"
        >
          {mode === "dark" ? (
            <Sun size={20} className="text-amber-400" />
          ) : (
            <Moon size={20} className="text-slate-700" />
          )}
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 text-gray-600 dark:text-gray-300"
        >
          {mode === "dark" ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-gray-700 dark:text-gray-300"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 p-4 space-y-3 shadow-xl md:hidden z-50">
          <div className="font-medium text-gray-500 text-xs uppercase tracking-wider">
            Navigation
          </div>
          <button
            onClick={() => {
              navigate("/components/button");
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-gray-800 dark:text-gray-200 hover:text-indigo-600"
          >
            Components
          </button>
          <button
            onClick={() => {
              navigate("/templates");
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-gray-800 dark:text-gray-200 hover:text-indigo-600"
          >
            Templates
          </button>
          <button
            onClick={() => {
              navigate("/about");
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2 font-medium text-gray-800 dark:text-gray-200 hover:text-indigo-600"
          >
            About
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
