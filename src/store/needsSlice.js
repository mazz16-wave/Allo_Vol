import { createSlice } from '@reduxjs/toolkit';
import initialNeeds from '../data/initialNeeds.json';

const initialState = {
  items: initialNeeds,
  selectedNeedId: null,
};

const needsSlice = createSlice({
  name: 'needs',
  initialState,
  reducers: {
    addNeed: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateNeedStatus: (state, action) => {
      const { id, status } = action.payload;
      const need = state.items.find(n => n.id === id);
      if (need) {
        need.status = status;
      }
    },
    selectNeed: (state, action) => {
      state.selectedNeedId = action.payload;
    },
  },
});

export const { addNeed, updateNeedStatus, selectNeed } = needsSlice.actions;
export default needsSlice.reducer;
