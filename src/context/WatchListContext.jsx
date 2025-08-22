 import { createContext, useState, useEffect } from "react";

export const watchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [genreList, setGenreList] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const url = `https://api.themoviedb.org/3/genre/movie/list?api_key=d2877c74851e57bac1c7728b22986d4a`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => setGenreList(data.genres || []));
  }, []);

  const toggleWatchlist = (movie) => {
    const index = watchlist.findIndex((m) => m.id === movie.id);
    if (index === -1) {
      setWatchlist([...watchlist, movie]);
    } else {
      setWatchlist(watchlist.filter((m) => m.id !== movie.id));
    }
  };

  return (
    <watchListContext.Provider value={{ watchlist, toggleWatchlist, genreList }}>
      {children}
    </watchListContext.Provider>
  );
};
