import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";
import expenseReducer from "../slices/expenseSlice";

import {
  persistStore,
  persistReducer,
} from "redux-persist";

import persistConfig from "./persistConfig";

const rootReducer = combineReducers({
  auth: authReducer,
  expense: expenseReducer,
});

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
