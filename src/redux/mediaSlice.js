import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchMedia = createAsyncThunk(
  "media/fetchMedia",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get(API_URL);
      return response.data.products;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

const initialState = {
  media: [],
  loading: false,
  error: null,
  search: "",
  category: "All",
};

const mediaSlice = createSlice({
  name: "media",
  initialState,

  reducers: {
    addMedia: (state, action) => {
      state.media.unshift({
        id: Date.now(),
        rating: 5,
        ...action.payload,
      });
    },

    updateMedia: (state, action) => {
      const index = state.media.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (index !== -1) {
        state.media[index] = {
          ...state.media[index],
          ...action.payload,
        };
      }
    },

    deleteMedia: (state, action) => {
      state.media = state.media.filter((item) => item.id !== action.payload);
    },

    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchMedia.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMedia.fulfilled, (state, action) => {
        state.loading = false;
        state.media = action.payload;
      })

      .addCase(fetchMedia.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export const { addMedia, updateMedia, deleteMedia, setSearch, setCategory } =
  mediaSlice.actions;

export default mediaSlice.reducer;
