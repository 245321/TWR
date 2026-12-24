import { configureStore } from "@reduxjs/toolkit";
import articlesReducer from "../features/articlesSlice";
import { loggerMiddleware } from "./loggerMiddleware";

export const store = configureStore({
  reducer: {
    articles: articlesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});
