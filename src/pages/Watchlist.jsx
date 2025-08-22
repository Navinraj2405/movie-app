 import React, { useContext, useState } from "react";
import GenerFilter from "../components/GenerFilter";
import { watchListContext } from "../context/WatchListContext";
import Moviecard from "../components/Moviecard";

function Watchlist() {
  const { watchlist, genreList } = useContext(watchListContext);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredMovies = watchlist
    .filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((movie) => !selectedGenre || movie.genre_ids.includes(Number(selectedGenre)));

  return (
    <div>
      <input
        type="text"
        placeholder="Search Movies..."
        className="p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/2 transform -translate-x-1/2 mt-8 z-10"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="mt-36 flex justify-center">
        <GenerFilter genreList={genreList} setSelectedGenre={setSelectedGenre} />
      </div>
      <div className="movies-container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mt-20 gap-4">
        {filteredMovies.length === 0 ? (
          <p className="text-center text-white col-span-full">No movies in watchlist</p>
        ) : (
          filteredMovies.map((movie) => <Moviecard key={movie.id} movie={movie} />)
        )}
      </div>
    </div>
  );
}

export default Watchlist;
