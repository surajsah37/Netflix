import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movie",
  initialState: {
    nowPlayingMovies: null,
    popularMovie: null,
    topRatedMovies: null,
    upcomingMovies: null,

    toggle: false,

    trailerMovie: null,
    open: false,
    id: "",
  },

  reducers: {
    // 🎬 Movie Lists
    getNowPlayingMovies: (state, action) => {
      state.nowPlayingMovies = action.payload;
    },

    getPopularMovie: (state, action) => {
      state.popularMovie = action.payload;
    },

    getTopRatedMovie: (state, action) => {
      state.topRatedMovies = action.payload;
    },

    getUpcomingMovie: (state, action) => {
      state.upcomingMovies = action.payload;
    },

    // 🔍 Search Toggle
    setToggle: (state) => {
      state.toggle = !state.toggle;
    },

    // ▶ Trailer
    getTrailerMovie: (state, action) => {
      state.trailerMovie = action.payload;
    },

    // 🎥 Modal Open/Close
    setOpen: (state, action) => {
      state.open = action.payload;
    },

    // 🎯 Selected Movie ID
    getId: (state, action) => {
      state.id = action.payload;
    },
  },
});

// ✅ Export Actions
export const {
  getNowPlayingMovies,
  getPopularMovie,
  getTopRatedMovie,
  getUpcomingMovie,
  setToggle,
  getTrailerMovie,
  setOpen,
  getId,
} = movieSlice.actions;

// ✅ Export Reducer
export default movieSlice.reducer;
