import { configureStore } from '@reduxjs/toolkit';
import matchesReducer from './slices/matchesSlice';
import teamsReducer from './slices/teamsSlice';
import authReducer from './slices/authSlice';

const store = configureStore({
  reducer: {
    matches: matchesReducer,
    teams: teamsReducer,
    auth: authReducer,
  },
});

export default store;
