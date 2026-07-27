import { Pencil, Trash2, Star, ExternalLink, Play } from "lucide-react";
import { useDispatch } from "react-redux";
import { deleteMedia } from "../redux/mediaSlice";
import toast from "react-hot-toast";

function MediaCard({ item, activeTab, setEditingItem, setShowForm }) {
  const dispatch = useDispatch();

  // ---------------- PRODUCTS ----------------

  if (activeTab === "products") {
    const handleDelete = () => {
      dispatch(deleteMedia(item.id));
      toast.success("Product Deleted Successfully");
    };

    const handleEdit = () => {
      setEditingItem(item);
      setShowForm(true);
    };

    return (
      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg transition hover:-translate-y-2 hover:border-indigo-500">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-60 w-full object-cover"
        />

        <div className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs">
              {item.category}
            </span>

            <div className="flex items-center gap-1 text-yellow-400">
              <Star size={15} fill="currentColor" />
              {item.rating}
            </div>
          </div>

          <h2 className="text-xl font-bold">{item.title}</h2>

          <p className="mt-2 line-clamp-2 text-sm text-slate-400">
            {item.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-2xl font-bold text-emerald-400">
              £{item.price}
            </span>

            <div className="flex gap-2">
              <button
                onClick={handleEdit}
                className="rounded-xl bg-blue-600 p-3 hover:bg-blue-700"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={handleDelete}
                className="rounded-xl bg-red-600 p-3 hover:bg-red-700"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- IMAGES / VIDEOS / GIFS ----------------

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg transition hover:-translate-y-2 hover:border-indigo-500">
      <img
        src={item.image}
        alt={item.title}
        className="h-64 w-full object-cover"
      />

      <div className="p-5">
        <h2 className="line-clamp-2 text-lg font-bold">{item.title}</h2>

        {item.author && (
          <p className="mt-2 text-sm text-slate-400">By {item.author}</p>
        )}

        {item.duration && (
          <p className="mt-2 text-sm text-slate-400">
            Duration: {item.duration}s
          </p>
        )}

        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 font-semibold hover:bg-indigo-700"
        >
          {activeTab === "videos" ? (
            <>
              <Play size={18} />
              Watch Video
            </>
          ) : (
            <>
              <ExternalLink size={18} />
              Open
            </>
          )}
        </a>
      </div>
    </div>
  );
}

export default MediaCard;
