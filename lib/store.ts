import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";
import productReducerExtra from "./features/product/poductSlice"

export const makeStore = () => {
  return configureStore ({
    reducer: {
      counterReducer,
      productReducerExtra
    }
  })
}

export type RootState = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
export type AppStore = ReturnType<typeof makeStore>;

