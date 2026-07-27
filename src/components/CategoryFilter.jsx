import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tag } from "lucide-react";
import { setCategory } from "../redux/mediaSlice";

function CategoryFilter() {
  const dispatch = useDispatch();

  const { media, category } = useSelector((state) => state.media);

  const categories = useMemo(() => {
    const counts = {};

    media.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    return counts;
  }, [media]);

  const activeClass =
    "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20";

  const inactiveClass =
    "border border-slate-300 bg-white text-slate-700 hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:bg-slate-800 dark:hover:text-white";

  return (
    <section className="mx-auto mt-8 max-w-7xl px-6">
      <div className="flex flex-wrap justify-center gap-4">
        {/* All */}

        <button
          onClick={() => dispatch(setCategory("All"))}
          className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
            category === "All" ? activeClass : inactiveClass
          }`}
        >
          <Tag size={16} />
          All
          <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs dark:bg-white/10">
            {media.length}
          </span>
        </button>

        {/* Categories */}

        {Object.entries(categories).map(([name, count]) => (
          <button
            key={name}
            onClick={() => dispatch(setCategory(name))}
            className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold capitalize transition-all duration-300 hover:scale-105 ${
              category === name ? activeClass : inactiveClass
            }`}
          >
            <Tag size={16} />

            {name}

            <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs dark:bg-white/10">
              {count}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default CategoryFilter;
