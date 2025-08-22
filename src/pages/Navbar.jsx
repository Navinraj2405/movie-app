import React, { useContext } from "react";
import {Link} from "react-router-dom";
import { watchListContext } from "../context/WatchListContext";

function Navbar(){
    const {watchlist} =useContext(watchListContext);
    return(
<nav className="bg-gray-900 p-5 text-white flex justify-between top-0 fixed w-full z-10">
 <Link to="/" className="text-xl font-bold">Movie app</Link>
 <Link to="/watchlist" className="text-xl">Watchlist({watchlist.length})</Link>
</nav>
    )
}
export default Navbar;