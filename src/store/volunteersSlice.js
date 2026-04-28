import { createSlice } from '@reduxjs/toolkit';
import initialVolunteers from '../data/initialVolunteers.json';

const initialState = {
  items: initialVolunteers,
};

const volunteersSlice = createSlice({
  name: 'volunteers',
  initialState,
  reducers: {
    assignVolunteer: (state, action) => {
      const { volunteerId, needId } = action.payload;
      const volunteer = state.items.find(v => v.id === volunteerId);
      if (volunteer) {
        volunteer.assignedNeedId = needId;
      }
    },
    addVolunteer: (state, action) => {
      state.items.push(action.payload);
    },
  },
});

export const { assignVolunteer, addVolunteer } = volunteersSlice.actions;
export default volunteersSlice.reducer;
