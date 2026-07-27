import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;

// ---------------- PRODUCTS ----------------

export const fetchProducts = async () => {
  const { data } = await axios.get("https://dummyjson.com/products?limit=20");

  return data.products;
};

// ---------------- IMAGES ----------------

export const fetchImages = async (query = "nature") => {
  const { data } = await axios.get("https://api.unsplash.com/search/photos", {
    params: {
      query,
      per_page: 20,
    },
    headers: {
      Authorization: `Client-ID ${UNSPLASH_KEY}`,
    },
  });

  return data.results.map((img) => ({
    id: img.id,
    type: "image",
    title: img.alt_description || "Unsplash Image",
    image: img.urls.regular,
    author: img.user.name,
    link: img.links.html,
  }));
};

// ---------------- VIDEOS ----------------

export const fetchVideos = async (query = "nature") => {
  const { data } = await axios.get("https://api.pexels.com/videos/search", {
    params: {
      query,
      per_page: 20,
    },
    headers: {
      Authorization: PEXELS_KEY,
    },
  });

  return data.videos.map((video) => ({
    id: video.id,
    type: "video",
    title: `Pexels Video #${video.id}`,
    image: video.image,
    duration: video.duration,
    link: video.video_files[0]?.link,
  }));
};

// ---------------- GIFS ----------------

export const fetchGIFs = async (query = "funny") => {
  const { data } = await axios.get("https://api.giphy.com/v1/gifs/search", {
    params: {
      api_key: GIPHY_KEY,
      q: query,
      limit: 20,
    },
  });

  return data.data.map((gif) => ({
    id: gif.id,
    type: "gif",
    title: gif.title || "GIF",
    image: gif.images.fixed_height.url,
    link: gif.url,
  }));
};
