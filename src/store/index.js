import { configureStore } from '@reduxjs/toolkit';
import needsReducer from './needsSlice';
import volunteersReducer from './volunteersSlice';

export const store = configureStore({
  reducer: {
    needs: needsReducer,
    volunteers: volunteersReducer,
  },
});
