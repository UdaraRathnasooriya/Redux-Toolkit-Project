import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeMovie } from "../redux/movieSlice";

const MovieList = () => {
  const movies = useSelector((state) => state.movies.movies);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col gap-2 items-center justify-center text-center">
      <h1>Movies List</h1>
      {movies.map((movie) => (
        <div key={movie.id} className="flex gap-2 items-center">
          <h3>{movie.name}</h3>
          <button
            className="border-2 border-red-500 px-2 py-1 rounded"
            onClick={() => dispatch(removeMovie(movie.id))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default MovieList;
