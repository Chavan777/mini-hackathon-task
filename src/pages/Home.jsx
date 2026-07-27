import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import MediaCard from "../components/MediaCard";
import MediaForm from "../components/MediaForm";
import SkeletonCard from "../components/SkeletonCard";

import { fetchMedia } from "../redux/mediaSlice";

import {
  fetchImagesThunk,
  fetchVideosThunk,
  fetchGIFsThunk,
  setActiveTab,
} from "../redux/gallerySlice";

function Home() {
  const dispatch = useDispatch();

  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // ================= PRODUCT SLICE =================

  const {
    media,
    loading: productLoading,
    search,
    category,
  } = useSelector((state) => state.media);

  // ================= GALLERY SLICE =================

  const {
    images,
    videos,
    gifs,
    activeTab,
    loading: galleryLoading,
  } = useSelector((state) => state.gallery);

  useEffect(() => {
    dispatch(fetchMedia());
    dispatch(setActiveTab("products"));
  }, [dispatch]);

  // ================= LOAD TAB =================

  const loadTab = (tab) => {
    dispatch(setActiveTab(tab));

    const keyword =
      search && search.trim().length > 0 ? search.trim() : "technology";

    switch (tab) {
      case "images":
        dispatch(fetchImagesThunk(keyword));
        break;

      case "videos":
        dispatch(fetchVideosThunk(keyword));
        break;

      case "gifs":
        dispatch(fetchGIFsThunk(keyword));
        break;

      default:
        break;
    }
  };

  // ================= FILTER PRODUCTS =================

  const filteredProducts = media.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // ================= CURRENT DATA =================

  let currentItems = filteredProducts;

  if (activeTab === "images") currentItems = images;
  if (activeTab === "videos") currentItems = videos;
  if (activeTab === "gifs") currentItems = gifs;

  // ================= FIXED LOADING =================

  const loading =
    activeTab === "products"
      ? productLoading
      : activeTab === "images"
        ? galleryLoading.images
        : activeTab === "videos"
          ? galleryLoading.videos
          : galleryLoading.gifs;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <Hero
        onAddProduct={() => {
          dispatch(setActiveTab("products"));
          setEditingItem(null);
          setShowForm(true);
        }}
        onExploreProducts={() => {
          dispatch(setActiveTab("products"));

          setTimeout(() => {
            const section = document.getElementById("products-section");

            if (section) {
              section.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }
          }, 100);
        }}
      />

      <Stats />

      <SearchBar />

      {activeTab === "products" && <CategoryFilter />}

      {/* Tabs */}

      <div className="mx-auto mt-8 flex max-w-7xl flex-wrap gap-4 px-6">
        {["products", "images", "videos", "gifs"].map((tab) => (
          <button
            key={tab}
            onClick={() => loadTab(tab)}
            className={`rounded-xl px-5 py-2 font-semibold capitalize transition ${
              activeTab === tab
                ? "bg-indigo-600 text-white"
                : "bg-slate-800 hover:bg-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Add Product */}

      {activeTab === "products" && (
        <>
          <div className="mx-auto mt-8 flex max-w-7xl justify-end px-6">
            <button
              onClick={() => {
                setEditingItem(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold transition hover:bg-indigo-700"
            >
              <Plus size={20} />
              Add Product
            </button>
          </div>

          {showForm && (
            <MediaForm
              editingItem={editingItem}
              setEditingItem={setEditingItem}
              setShowForm={setShowForm}
            />
          )}
        </>
      )}

      {/* Grid */}

      <div
        id="products-section"
        className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-8 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {loading ? (
          Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))
        ) : currentItems.length > 0 ? (
          currentItems.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              activeTab={activeTab}
              setEditingItem={setEditingItem}
              setShowForm={setShowForm}
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <h2 className="text-3xl font-bold text-gray-300">No Data Found</h2>

            <p className="mt-3 text-gray-500">
              Try searching with another keyword.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
