
import { useState } from "react";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  Heart,
  UserRound,
  Pill,
  Shirt,
  Headphones,
  ShoppingBasket,
} from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/#features" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "Pricing", href: "/#pricing" },
];

const categories = [
  { name: "Healthcare", icon: Pill, color: "text-emerald-600" },
  { name: "Fashion", icon: Shirt, color: "text-pink-600" },
  { name: "Electronics", icon: Headphones, color: "text-blue-600" },
  { name: "Groceries", icon: ShoppingBasket, color: "text-orange-600" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  const closeMenu = () => {
    setMenuOpen(false);
    setExploreOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    document.getElementById("categories")?.scrollIntoView({
      behavior: "smooth",
    });
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors duration-300 ${
        darkMode
          ? "border-slate-800 bg-slate-950/95"
          : "border-blue-100 bg-gradient-to-r from-white via-blue-50/60 to-white"
      }`}
    >
      <nav className="mx-auto grid h-16 max-w-[1440px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">

        {/* LEFT: LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#1746F5] to-[#087CF0] text-white shadow-sm">
            <ShoppingBag size={17} strokeWidth={2.2} />
          </div>

          <span className={`text-[19px] font-extrabold tracking-tight ${
            darkMode ? "text-white" : "text-slate-900"
          }`}>
            Zy<span className="text-blue-600">Cart</span>
          </span>
        </Link>

        {/* CENTER: NAVIGATION */}
        <div className="hidden min-w-0 items-center justify-center gap-5 xl:flex">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`whitespace-nowrap text-[13px] font-medium transition-colors hover:text-blue-600 ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {link.name}
            </a>
          ))}

          {/* EXPLORE */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setExploreOpen(!exploreOpen)}
              aria-expanded={exploreOpen}
              className={`flex items-center gap-1 whitespace-nowrap text-[13px] font-medium hover:text-blue-600 ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Explore
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  exploreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {exploreOpen && (
              <div className={`absolute left-0 top-8 z-50 w-56 rounded-xl border p-2 shadow-xl ${
                darkMode
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-100 bg-white"
              }`}>
                <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Browse categories
                </p>

                {categories.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.name}
                      href="/#categories"
                      onClick={() => setExploreOpen(false)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs transition ${
                        darkMode
                          ? "text-slate-300 hover:bg-slate-800"
                          : "text-slate-600 hover:bg-blue-50"
                      }`}
                    >
                      <Icon size={16} className={item.color} />
                      {item.name}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: SEARCH + ACTIONS */}
        <div className="hidden shrink-0 items-center justify-end gap-2.5 md:flex">

          {/* SEARCH */}
          <form
            onSubmit={handleSearch}
            className={`flex h-9 w-[170px] items-center rounded-full border px-3 transition-all focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-500/10 xl:w-[200px] 2xl:w-[220px] ${
              darkMode
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <Search size={15} className="shrink-0 text-slate-400" />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className={`min-w-0 flex-1 bg-transparent px-2 text-xs outline-none placeholder:text-slate-400 ${
                darkMode ? "text-white" : "text-slate-700"
              }`}
            />

            <button type="submit" aria-label="Search">
              <Search size={15} className="text-blue-600" />
            </button>
          </form>

          {/* THEME */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border transition ${
              darkMode
                ? "border-slate-700 text-amber-300 hover:bg-slate-800"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600"
            }`}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* WISHLIST */}
          <button
            type="button"
            aria-label="Wishlist"
            className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border transition ${
              darkMode
                ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600"
            }`}
          >
            <Heart size={16} />
          </button>

          {/* LOGIN */}
          <Link
            to="/login"
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap px-2 text-[13px] font-semibold hover:text-blue-600 ${
              darkMode ? "text-slate-200" : "text-slate-700"
            }`}
          >
            <UserRound size={16} />
            Login
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className={`ml-auto flex h-9 w-9 items-center justify-center rounded-lg border md:hidden ${
            darkMode
              ? "border-slate-700 text-white"
              : "border-slate-200 bg-white text-slate-700"
          }`}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className={`border-t px-5 pb-5 pt-4 xl:hidden ${
          darkMode
            ? "border-slate-800 bg-slate-950"
            : "border-blue-100 bg-white"
        }`}>

          <form
            onSubmit={handleSearch}
            className={`mb-4 flex h-10 items-center rounded-full border px-3 ${
              darkMode
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <Search size={15} className="text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className={`min-w-0 flex-1 bg-transparent px-2 text-xs outline-none ${
                darkMode ? "text-white" : "text-slate-700"
              }`}
            />
            <button type="submit" aria-label="Search">
              <Search size={15} className="text-blue-600" />
            </button>
          </form>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`block rounded-lg px-3 py-2.5 text-[13px] font-medium ${
                  darkMode
                    ? "text-slate-300 hover:bg-slate-800"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="mt-3 border-t border-slate-200/30 pt-3">
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Explore categories
            </p>

            <div className="grid grid-cols-2 gap-2">
              {categories.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.name}
                    href="/#categories"
                    onClick={closeMenu}
                    className={`flex items-center gap-2 rounded-lg p-2.5 text-xs ${
                      darkMode
                        ? "bg-slate-900 text-slate-300"
                        : "bg-slate-50 text-slate-600"
                    }`}
                  >
                    <Icon size={15} className={item.color} />
                    {item.name}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-200/30 pt-3">
            <Link
              to="/login"
              onClick={closeMenu}
              className={`flex items-center gap-2 text-xs font-semibold ${
                darkMode ? "text-white" : "text-slate-700"
              }`}
            >
              <UserRound size={16} />
              Login
            </Link>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs ${
                darkMode
                  ? "bg-slate-800 text-amber-300"
                  : "bg-blue-50 text-blue-700"
              }`}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
              {darkMode ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
