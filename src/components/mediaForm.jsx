import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { X } from "lucide-react";
import { addMedia, updateMedia } from "../redux/mediaSlice";
import toast from "react-hot-toast";

const initialState = {
  id: null,
  title: "",
  description: "",
  category: "",
  price: "",
  thumbnail: "",
  rating: 5,
};

function MediaForm({ editingItem, setEditingItem, setShowForm }) {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState(() =>
    editingItem
      ? {
          id: editingItem.id ?? null,
          title: editingItem.title ?? "",
          description: editingItem.description ?? "",
          category: editingItem.category ?? "",
          price: editingItem.price ?? "",
          thumbnail: editingItem.thumbnail ?? "",
          rating: editingItem.rating ?? 5,
        }
      : initialState,
  );

  useEffect(() => {
    const nextFormData = editingItem
      ? {
          id: editingItem.id ?? null,
          title: editingItem.title ?? "",
          description: editingItem.description ?? "",
          category: editingItem.category ?? "",
          price: editingItem.price ?? "",
          thumbnail: editingItem.thumbnail ?? "",
          rating: editingItem.rating ?? 5,
        }
      : initialState;

    const timeout = setTimeout(() => {
      setFormData(nextFormData);
    }, 0);

    return () => clearTimeout(timeout);
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Product title is required");
      return;
    }

    if (!formData.category.trim()) {
      toast.error("Category is required");
      return;
    }

    if (!formData.thumbnail.trim()) {
      toast.error("Image URL is required");
      return;
    }

    if (editingItem) {
      dispatch(updateMedia(formData));
      toast.success("Product Updated Successfully");
    } else {
      dispatch(
        addMedia({
          ...formData,
          id: Date.now(),
        }),
      );

      toast.success("Product Added Successfully");
    }

    setFormData(initialState);
    setEditingItem(null);
    setShowForm(false);
  };

  const closeModal = () => {
    setFormData(initialState);
    setEditingItem(null);
    setShowForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 px-6 py-5">
          <h2 className="text-2xl font-bold text-white">
            {editingItem ? "Edit Product" : "Add Product"}
          </h2>

          <button
            onClick={closeModal}
            className="rounded-lg p-2 transition hover:bg-slate-800"
          >
            <X size={22} className="text-white" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid gap-5 p-6 md:grid-cols-2">
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="rounded-xl bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
            className="rounded-xl bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
            className="rounded-xl bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="text"
            name="thumbnail"
            placeholder="Image URL"
            value={formData.thumbnail}
            onChange={handleChange}
            required
            className="rounded-xl bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <textarea
            name="description"
            rows={5}
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="rounded-xl bg-slate-800 p-4 text-white outline-none focus:ring-2 focus:ring-indigo-500 md:col-span-2"
          />

          <button
            type="submit"
            className="rounded-xl bg-indigo-600 py-4 text-lg font-semibold text-white transition hover:bg-indigo-700 md:col-span-2"
          >
            {editingItem ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default MediaForm;
