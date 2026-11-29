import React, { useEffect, useState } from "react";
import {
  Navbar,
  MobileNav,
  Collapse,
  Typography,
  Button,
  IconButton,
  Input,
  Avatar,
  Badge,
} from "@material-tailwind/react";
import { BiMoviePlay } from "react-icons/bi";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  aboutMovie,
  aboutSearch,
  aboutSeries,
  hideMenuSearch,
  getSearchMovies,
  getSearchSeries,
} from "../SystmeRdx/Slices/moviesSlices/searchMovies";
import { getMoviesPage } from "../SystmeRdx/Slices/moviesSlices/moviesSlice";

const Head = () => {
  const [openNav, setOpenNav] = useState(false);
  const [checkKeyUp, setMyCheckKeyUp] = useState("");
  useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 660 && setOpenNav(false)
    );
  }, []);

  const navList = (
    <ul className="mt-2 mb-4 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
      <Typography as={Link} to="/" className="font-medium">
        <div className="text-gray-500 hover:bg-transparent   hover:text-white  flex items-center gap-2 py-2 pr-4  ">
          Home
        </div>
      </Typography>
      <Typography as={Link} to="/movies" className="font-medium ">
        <div className="hover:bg-transparent  text-gray-500 hover:bg-black hover:text-white flex items-center gap-2 py-2 pr-4 ">
          Movies
        </div>
      </Typography>
      <Typography as={Link} to="/series" className="font-medium">
        <div className="hover:bg-transparent text-gray-500 hover:bg-black hover:text-white  flex items-center gap-2 py-2 pr-4 ">
          Series
        </div>
      </Typography>
    </ul>
  );

  const { moviesSearch, searchLength, changeOneToAnother, seriesSearch } =
    useSelector((state) => state.aboutSearchMovie);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getMoviesPage());
  }, []);

  const searchAll = (e) => {
    dispatch(getSearchMovies(e.target.value));
    dispatch(getSearchSeries(e.target.value));
    setMyCheckKeyUp(e.target.value);
    // console.log(checkKeyUp);
  };

  return (
    <div className="container mx-auto sticky top-0 z-10 w-full rounded-2xl px-4 py-2 lg:px-8 lg:py-4 flex justify-center items-center">
      <div className="relative w-full">

        <Navbar className="bg-transparent border border-[#0DCAF0] rounded-2xl px-3 py-2">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">

            {/* Logo */}
            <Typography
              as={Link}
              to="/"
              variant="h6"
              className="text-2xl cursor-pointer flex items-center gap-2"
            >
              <em>Redux Movies</em>
              <span className="text-3xl text-[#0DCAF0]">
                <BiMoviePlay />
              </span>
            </Typography>

            {/* Desktop Nav */}
            <div className="hidden lg:block">
              {navList}
            </div>

            {/* Search Section (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 w-full lg:w-[60%]">

              {/* Input */}
              <div className="relative w-full">
                <input
                  className={`w-full placeholder:italic placeholder:text-slate-400 bg-transparent border ${changeOneToAnother === "serie"
                    ? "border-green-500"
                    : "border-red-500"
                    } rounded-lg py-2 pl-10 pr-3 shadow-sm focus:outline-none focus:ring-1 focus:ring-sky-500`}
                  placeholder={
                    changeOneToAnother === "serie"
                      ? "Search Series..."
                      : "Search Movies..."
                  }
                  type="text"
                  name="search"
                  onKeyUp={(e) => searchAll(e)}
                />

                {/* Icon */}
                <div className="absolute left-3 top-2.5">
                  🔍
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-2">
                <Button
                  size="md"
                  className="rounded-lg bg-white px-5 py-3 text-base text-gray-900 border border-white hover:bg-gray-100 hover:text-gray-900"
                  onClick={() => dispatch(aboutMovie())}
                >
                  Movies
                </Button>

                <Button
                  size="md"
                  className="rounded-lg bg-white px-5 py-3 text-base text-gray-900 border border-white hover:bg-gray-100 hover:text-gray-900"
                  onClick={() => dispatch(aboutSeries())}
                >
                  Series
                </Button>
              </div>

            </div>

            {/* Mobile Toggle */}
            <IconButton
              variant="text"
              className="ml-auto lg:hidden text-white"
              ripple={false}
              onClick={() => setOpenNav(!openNav)}
            >
              {openNav ? "✕" : "☰"}
            </IconButton>

          </div>

          {/* Mobile Menu */}
          <Collapse open={openNav}>
            <div className="container mx-auto mt-3 flex flex-col gap-3">

              {navList}

              {/* Mobile Search */}
              <div className="relative w-full">
                <input
                  className={`w-full placeholder:italic placeholder:text-slate-400 bg-transparent border ${changeOneToAnother === "serie"
                    ? "border-green-500"
                    : "border-red-500"
                    } rounded-lg py-2 pl-10 pr-3 shadow-sm focus:outline-none focus:ring-1 focus:ring-sky-500`}
                  placeholder={
                    changeOneToAnother === "serie"
                      ? "Search Series..."
                      : "Search Movies..."
                  }
                  type="text"
                  onKeyUp={(e) => searchAll(e)}
                />

                <div className="absolute left-3 top-2.5">🔍</div>
              </div>

              {/* Mobile Buttons */}
              <div className="flex gap-2">
                <Button
                  size="md"
                  className="flex-1 rounded-lg bg-white px-5 py-3 text-base text-gray-900 border border-white hover:bg-gray-100 hover:text-gray-900"
                  onClick={() => dispatch(aboutMovie())}
                >
                  Movies
                </Button>

                <Button
                  size="md"
                  className="flex-1 rounded-lg bg-white px-5 py-3 text-base text-gray-900 border border-white hover:bg-gray-100 hover:text-gray-900"
                  onClick={() => dispatch(aboutSeries())}
                >
                  Series
                </Button>
              </div>

            </div>
          </Collapse>

        </Navbar>



        {changeOneToAnother === "serie" ? (
          <div className="relative">
            {!searchLength && checkKeyUp.trim() ? (
              <div
                className={`
          absolute left-5 md:left-0 lg:left-32 xl:left-[27em]
          overflow-y-auto
          ${checkKeyUp ? "w-80 md:w-96 max-h-[450px]" : ""}
          rounded-2xl
          bg-[#111827]/95
          backdrop-blur-md
          border border-cyan-400/20
          shadow-2xl shadow-cyan-400/20
          p-2
          z-50
        `}
              >
                <button
                  onClick={() => dispatch(hideMenuSearch())}
                  className="
            absolute
            right-3
            top-3
            w-8
            h-8
            rounded-full
            bg-gray-800
            hover:bg-red-500
            transition-all
            duration-300
            text-white
            flex
            items-center
            justify-center
            text-sm
            font-bold
          "
                >
                  ✕
                </button>

                <div className="mt-10 flex flex-col gap-2">
                  {seriesSearch &&
                    seriesSearch.map((serie) => (
                      <Link
                        key={serie?.id}
                        to={`/series/${serie?.id}/title/${serie?.name}`}
                        onClick={() => dispatch(aboutSearch())}
                        className="
                  flex
                  items-center
                  justify-between
                  gap-3
                  p-3
                  rounded-xl
                  transition-all
                  duration-300
                  hover:bg-[#0DCAF0]
                  hover:text-black
                  hover:scale-[1.02]
                  group
                "
                      >
                        <div className="flex items-center gap-3">
                          <Avatar
                            src={`https://image.tmdb.org/t/p/w600_and_h900_bestv2${serie?.poster_path}`}
                            alt={serie?.name}
                            className="w-14 h-14 rounded-lg shadow-lg"
                          />

                          <div>
                            <h2 className="font-semibold text-[15px] group-hover:text-black text-white">
                              {serie?.name}
                            </h2>

                            <p className="text-xs text-gray-400 group-hover:text-black text-white">
                              TV Series
                            </p>
                          </div>
                        </div>

                        <span className="text-xl font-bold opacity-60 group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="relative">
            {!searchLength && checkKeyUp.trim() ? (
              <div
                className={`
          absolute left-5 md:left-0 lg:left-32 xl:left-[27em]
          overflow-y-auto
          ${checkKeyUp ? "w-80 md:w-96 max-h-[450px]" : ""}
          rounded-2xl
          bg-[#111827]/95
          backdrop-blur-md
          border border-cyan-400/20
          shadow-2xl shadow-cyan-400/20
          p-2
          z-50
        `}
              >
                <button
                  onClick={() => dispatch(hideMenuSearch())}
                  className="
            absolute
            right-3
            top-3
            w-8
            h-8
            rounded-full
            bg-gray-800
            hover:bg-red-500
            transition-all
            duration-300
            text-white
            flex
            items-center
            justify-center
            text-sm
            font-bold
          "
                >
                  ✕
                </button>

                <div className="mt-10 flex flex-col gap-2">
                  {moviesSearch &&
                    moviesSearch.map((movie) => (
                      <Link
                        key={movie?.id}
                        to={`/movies/${movie?.id}/title/${movie?.original_title}`}
                        onClick={() => dispatch(aboutSearch())}
                        className="
                  flex
                  items-center
                  justify-between
                  gap-3
                  p-3
                  rounded-xl
                  transition-all
                  duration-300
                  hover:bg-[#0DCAF0]
                  hover:text-black
                  hover:scale-[1.02]
                  group
                "
                      >
                        <div className="flex items-center gap-3">
                          <Avatar
                            src={`https://image.tmdb.org/t/p/w600_and_h900_bestv2${movie?.poster_path}`}
                            alt={movie?.title}
                            className="w-14 h-14 rounded-lg shadow-lg"
                          />

                          <div>
                            <h2 className="font-semibold text-[15px] group-hover:text-black text-white">
                              {movie?.title}
                            </h2>

                            <p className="text-xs text-gray-400 group-hover:text-black text-white">
                              Movie
                            </p>
                          </div>
                        </div>

                        <span className="text-xl font-bold opacity-60 group-hover:opacity-100">
                          →
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            ) : null}
          </div>
        )}


      </div>
    </div>
  );
};
// };

export default Head;
