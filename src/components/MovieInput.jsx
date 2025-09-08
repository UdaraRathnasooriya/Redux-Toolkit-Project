import React, { useState } from "react";
import { addMovie } from "../redux/movieSlice";
import { useDispatch } from "react-redux";

const MovieInput = () => {
  const [movieName, setMovieName] = useState("");
  const dispatch = useDispatch();

  const handleAddMovie = () => {
    if (movieName) {
      dispatch(addMovie(movieName));
      setMovieName("");
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="Enter movie name"
        className="center border-2 border-black flex items-center justify-center m-5 p-2 mx-auto"
        value={movieName}
        onChange={(e) => setMovieName(e.target.value)}
      />
      <div className="flex items-center justify-center gap-2 mb-4">
        <button className="border-2 border-black p-2" onClick={handleAddMovie}>
          Add Movie
        </button>
      </div>
    </>
  );
};

export default MovieInput;
