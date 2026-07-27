import { Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { setSearch } from "../redux/mediaSlice";

import {
  fetchImagesThunk,
  fetchVideosThunk,
  fetchGIFsThunk,
} from "../redux/gallerySlice";

function SearchBar() {
  const dispatch = useDispatch();

  const search = useSelector((state) => state.media.search);

  const activeTab = useSelector((state) => state.gallery.activeTab);

  const handleSearch = () => {
    const keyword = search.trim() || "technology";

    if (activeTab === "images") {
      dispatch(fetchImagesThunk(keyword));
    }

    if (activeTab === "videos") {
      dispatch(fetchVideosThunk(keyword));
    }

    if (activeTab === "gifs") {
      dispatch(fetchGIFsThunk(keyword));
    }
  };

  return (
    <section className="py-8">
      <div className="mx-auto max-w-2xl px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 px-5 py-4 shadow-lg">
          <Search
            size={22}
            className="cursor-pointer text-gray-400 hover:text-white"
            onClick={handleSearch}
          />

          <input
            type="text"
            value={search}
            placeholder="Search products, images, videos or GIFs..."
            onChange={(e) => dispatch(setSearch(e.target.value))}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            className="flex-1 bg-transparent text-white outline-none placeholder:text-gray-400"
          />
        </div>
      </div>
    </section>
  );
}

export default SearchBar;
