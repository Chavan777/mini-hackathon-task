import { Package, Image, Video, FileImage, Search } from "lucide-react";
import { useSelector } from "react-redux";

function Stats() {
  const { media, search } = useSelector((state) => state.media);

  const { images, videos, gifs } = useSelector((state) => state.gallery);

  const cards = [
    {
      title: "Products",
      value: media.length,
      icon: <Package size={28} />,
      color: "from-indigo-500 to-blue-600",
    },
    {
      title: "Images",
      value: images.length,
      icon: <Image size={28} />,
      color: "from-pink-500 to-rose-600",
    },
    {
      title: "Videos",
      value: videos.length,
      icon: <Video size={28} />,
      color: "from-emerald-500 to-green-600",
    },
    {
      title: "GIFs",
      value: gifs.length,
      icon: <FileImage size={28} />,
      color: "from-orange-500 to-red-600",
    },
  ];

  return (
    <section className="mx-auto mt-12 max-w-7xl px-6">
      {/* Search Status */}
      <div className="mb-8 flex items-center justify-center">
        <div className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-5 py-3 shadow-lg">
          <Search size={18} className="text-indigo-400" />

          <span className="text-sm text-slate-300">Current Search :</span>

          <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-semibold text-white">
            {search.trim() || "technology"}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/20"
          >
            <div
              className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r ${card.color} text-white transition-transform duration-300 group-hover:scale-110`}
            >
              {card.icon}
            </div>

            <h2 className="text-4xl font-extrabold text-white">{card.value}</h2>

            <p className="mt-2 text-lg text-slate-400">{card.title}</p>

            <div className="mt-6 h-1 rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full bg-linear-to-r ${card.color}`}
                style={{ width: "100%" }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
