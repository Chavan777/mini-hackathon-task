import { Plus, ArrowRight } from "lucide-react";

function Hero({ onAddProduct, onExploreProducts }) {
  return (
    <section className="relative overflow-hidden transition-colors duration-300">
      {/* Background Blur */}
      <div className="absolute left-20 top-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 text-center">
        {/* Badge */}
        <span className="inline-flex items-center rounded-full border border-indigo-400/40 bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700 transition-colors duration-300 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300">
          🚀 Redux Toolkit CRUD Dashboard
        </span>

        {/* Heading */}
        <h1 className="mt-8 text-5xl font-extrabold leading-tight text-slate-900 transition-colors duration-300 md:text-7xl dark:text-white">
          Manage Products
          <span className="block bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Faster & Smarter
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 transition-colors duration-300 dark:text-slate-400">
          A modern CRUD dashboard built using React, Redux Toolkit, Tailwind
          CSS, and Axios. Search, filter, add, update, and delete products with
          a beautiful and responsive interface.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {/* Primary Button */}
          <button
            onClick={onAddProduct}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-indigo-700 active:scale-95"
          >
            <Plus size={20} />
            Add Product
          </button>

          {/* Secondary Button */}
          <button
            onClick={onExploreProducts}
            className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:border-indigo-500 hover:text-indigo-600 active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-indigo-500 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
          >
            Explore Products
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
