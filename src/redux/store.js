import { configureStore } from "@reduxjs/toolkit";
import mediaReducer from "./mediaSlice";
import galleryReducer from "./gallerySlice";

export const store = configureStore({
  reducer: {
    media: mediaReducer,
    gallery: galleryReducer,
  },
});
