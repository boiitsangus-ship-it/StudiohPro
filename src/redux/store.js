import { configureStore } from '@reduxjs/toolkit';
import beatReducer from './slices/beatSlice';
import audioReducer from './slices/audioSlice';
import uiReducer from './slices/uiSlice';

const store = configureStore({
  reducer: {
    beats: beatReducer,
    audio: audioReducer,
    ui: uiReducer,
  },
});

export default store;
