import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchImages, fetchVideos, fetchGIFs } from "../services/mediaApi";

// ---------------- IMAGES ----------------

export const fetchImagesThunk = createAsyncThunk(
  "gallery/fetchImages",
  async (query = "technology", thunkAPI) => {
    try {
      return await fetchImages(query);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.errors?.[0] ||
          error.message ||
          "Failed to load images",
      );
    }
  },
);

// ---------------- VIDEOS ----------------

export const fetchVideosThunk = createAsyncThunk(
  "gallery/fetchVideos",
  async (query = "technology", thunkAPI) => {
    try {
      return await fetchVideos(query);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.error || error.message || "Failed to load videos",
      );
    }
  },
);

// ---------------- GIFS ----------------

export const fetchGIFsThunk = createAsyncThunk(
  "gallery/fetchGIFs",
  async (query = "funny", thunkAPI) => {
    try {
      return await fetchGIFs(query);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message || "Failed to load GIFs",
      );
    }
  },
);

const initialState = {
  activeTab: "products",

  images: [],
  videos: [],
  gifs: [],

  loading: false,
  error: null,
};

const gallerySlice = createSlice({
  name: "gallery",

  initialState,

  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // Images
      .addCase(fetchImagesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchImagesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.images = action.payload;
      })
      .addCase(fetchImagesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Videos
      .addCase(fetchVideosThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVideosThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.videos = action.payload;
      })
      .addCase(fetchVideosThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GIFs
      .addCase(fetchGIFsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGIFsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.gifs = action.payload;
      })
      .addCase(fetchGIFsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setActiveTab } = gallerySlice.actions;

export default gallerySlice.reducer;
