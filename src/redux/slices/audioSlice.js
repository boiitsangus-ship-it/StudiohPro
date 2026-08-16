import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  masterVolume: 0.8,
  effects: {
    reverb: 0,
    delay: 0,
  },
};

const audioSlice = createSlice({
  name: 'audio',
  initialState,
  reducers: {
    setMasterVolume: (state, action) => {
      state.masterVolume = action.payload;
    },
  },
});

export const { setMasterVolume } = audioSlice.actions;
export default audioSlice.reducer;
