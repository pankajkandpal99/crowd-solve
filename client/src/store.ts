import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/auth.slice";
import userReducer from "./features/user/user.slice";
import problomeReducer from "./features/problome/problome.slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    problome: problomeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
