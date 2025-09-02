import { configureStore } from "@reduxjs/toolkit";
import featureReducer from "./featuresSlice";

export const store = configureStore({
  reducer: {
    feature: featureReducer,
  },
});
