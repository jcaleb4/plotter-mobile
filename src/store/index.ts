import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import type { Middleware } from '@reduxjs/toolkit';
// import { authApi } from '../services/authApi';
import enhancedApi from '../services/api/enhancedEndpoints';
import authReducer from '../store/slices/auth/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // authApi: authApi.reducer,
    api: enhancedApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    })
      // .concat(authApi.middleware as Middleware)
      .concat(enhancedApi.middleware as Middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
