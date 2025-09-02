import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { AuthState, User } from '../../../types/auth';
// import { performCompleteLogout } from '../../../services/logoutService';

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  sessionExpired: false,
};

// Async thunk for complete logout
export const logoutAsync = createAsyncThunk('auth/logoutAsync', async () => {
  // performCompleteLogout handles all errors internally and won't throw
  // await performCompleteLogout();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
      state.sessionExpired = false;
    },
    logout: state => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      state.sessionExpired = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearError: state => {
      state.error = null;
    },
    setSessionExpired: (state, action: PayloadAction<boolean>) => {
      console.log('🔴 setSessionExpired called with:', action.payload);
      state.sessionExpired = action.payload;
      if (action.payload) {
        console.log('🔴 Setting session as expired - clearing auth state');
        state.isAuthenticated = false;
        state.token = null;
        state.user = null;
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(logoutAsync.pending, state => {
        state.isLoading = true;
      })
      .addCase(logoutAsync.fulfilled, state => {
        // Clear all auth state
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
        state.sessionExpired = false;
        state.isLoading = false;
      })
      .addCase(logoutAsync.rejected, state => {
        // Still clear auth state even if logout service failed
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
        state.sessionExpired = false;
        state.isLoading = false;
      });
  },
});

export const {
  setCredentials,
  logout,
  setLoading,
  setError,
  clearError,
  setSessionExpired,
} = authSlice.actions;
export default authSlice.reducer;
