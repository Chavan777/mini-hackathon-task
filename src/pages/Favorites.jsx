import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import MediaCard from "../components/MediaCard";
import { Heart } from "lucide-react";

function Favorites() {
  const { media, favourites } = useSelector((state) => state.media);

  const favouriteProducts = media.filter((item) =>
    favourites.includes(item.id),
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 transition-colors duration-300 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Header */}

          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="flex items-center gap-3 text-4xl font-bold text-slate-900 dark:text-white">
                <Heart className="fill-red-500 text-red-500" size={34} />
                Favourite Products
              </h1>

              <p className="mt-2 text-slate-600 dark:text-slate-400">
                View and manage all of your favourite products.
              </p>
            </div>

            <div className="rounded-2xl bg-rose-600 px-5 py-3 text-lg font-semibold text-white shadow-lg">
              {favouriteProducts.length} Favourite
              {favouriteProducts.length !== 1 && "s"}
            </div>
          </div>

          {/* Empty State */}

          {favouriteProducts.length === 0 ? (
            <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-center shadow-lg transition-colors duration-300 dark:border-slate-700 dark:bg-slate-900">
              <Heart
                size={80}
                className="mb-6 text-slate-400 dark:text-slate-600"
              />

              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                No favourites yet
              </h2>

              <p className="mt-3 max-w-md text-slate-600 dark:text-slate-400">
                Tap the heart icon on any product to save it here.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {favouriteProducts.map((item) => (
                <MediaCard
                  key={item.id}
                  item={item}
                  activeTab="products"
                  setEditingItem={() => {}}
                  setShowForm={() => {}}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Favorites;
