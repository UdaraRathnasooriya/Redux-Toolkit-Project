import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  movies: [
    { id: 1, name: "The Shawshank Redemption" },
    { id: 2, name: "The Godfather" },
    { id: 3, name: "The Dark Knight" },
    // { id: 4, name: "Pulp Fiction" },
    // { id: 5, name: "Forrest Gump" },
    // { id: 6, name: "Inception" },
    // { id: 7, name: "Fight Club" },
    // { id: 8, name: "The Matrix" },
    // { id: 9, name: "Goodfellas" },
    // { id: 10, name: "Interstellar" },
  ],
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addMovie: (state, action) => {
      const newMovie = {
        id: state.movies[state.movies.length - 1] + 1,
        name: action.payload,
      };
      state.movies.push(newMovie);
    },
    removeMovie: (state, action) => {
      state.movies = state.movies.filter(
        (movie) => movie.id !== action.payload
      );
    },
  },
});

export const { addMovie, removeMovie } = movieSlice.actions;

export default movieSlice.reducer;
