import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  LayoutDashboard,
  Heart,
  Menu,
  X,
  Moon,
  Sun,
  Search,
  Package,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const products = useSelector((state) => state.media.media);

  const { darkMode, toggleTheme } = useTheme();

  const navClass = ({ isActive }) =>
    `relative transition-all duration-300 ${
      isActive
        ? "text-indigo-400"
        : "text-slate-300 hover:text-white dark:text-slate-300"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 p-3 shadow-lg">
            <LayoutDashboard className="text-white" size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">MediaVault</h1>

            <p className="text-xs text-slate-400">Redux Toolkit Dashboard</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/favorites" className={navClass}>
            Favorites
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="hidden items-center gap-4 md:flex">
          {/* Search */}
          <button className="rounded-xl bg-slate-900 p-3 text-white transition hover:bg-slate-800">
            <Search size={20} />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-xl bg-slate-900 p-3 text-white transition hover:bg-slate-800 active:scale-95"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Products Badge */}
          <div className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-white shadow-lg">
            <Package size={18} />
            <span className="font-semibold">{products.length}</span>
          </div>

          {/* Favorites */}
          <NavLink
            to="/favorites"
            className="rounded-xl bg-rose-500 p-3 text-white transition hover:bg-rose-600"
          >
            <Heart size={20} />
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl bg-slate-900 p-3 text-white md:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 md:hidden">
          <div className="flex flex-col gap-5 p-6">
            <NavLink
              to="/"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/favorites"
              className={navClass}
              onClick={() => setMenuOpen(false)}
            >
              Favorites
            </NavLink>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-white transition hover:bg-slate-800"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}

              <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>

            {/* Products */}
            <div className="flex items-center gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-white">
              <Package size={18} />
              <span>{products.length} Products</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
