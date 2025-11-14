import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchMatches = createAsyncThunk('matches/fetchMatches', async () => {
  const { data } = await axios.get('http://localhost:5000/api/matches');
  return data;
});

const matchesSlice = createSlice({
  name: 'matches',
  initialState: {
    matches: [],
    loading: false,
    error: null,
  },
  reducers: {
    updateMatch: (state, action) => {
      const updatedMatch = action.payload;
      const index = state.matches.findIndex((match) => match._id === updatedMatch._id);
      if (index !== -1) {
        state.matches[index] = updatedMatch;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.loading = false;
        state.matches = action.payload;
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { updateMatch } = matchesSlice.actions;
export default matchesSlice.reducer;
