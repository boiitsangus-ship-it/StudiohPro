import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentBeat: {
    id: '1',
    name: 'Untitled Beat',
    bpm: 120,
    bars: 16,
    tracks: [],
  },
  beats: [],
  isPlaying: false,
};

const beatSlice = createSlice({
  name: 'beats',
  initialState,
  reducers: {
    setBPM: (state, action) => {
      state.currentBeat.bpm = action.payload;
    },
    setIsPlaying: (state, action) => {
      state.isPlaying = action.payload;
    },
  },
});

export const { setBPM, setIsPlaying } = beatSlice.actions;
export default beatSlice.reducer;
