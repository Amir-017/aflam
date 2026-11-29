/////////////////////// imports from outside ////////////////////////
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";
import { CgSmileSad } from "react-icons/cg";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import img from "../../Photos/th.jpeg";
import { BiAddToQueue } from "react-icons/bi";
import { IoStarOutline } from "react-icons/io5";
import { FaVideo } from "react-icons/fa6";
import {
  Breadcrumbs,
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@material-tailwind/react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Avatar,
  Tooltip,
} from "@material-tailwind/react";
import ShowMoreText from "react-show-more-text";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";

////////////////// imports frin movies slices //////////////////////////
import { getMovieDetails } from "../../SystmeRdx/Slices/moviesSlices/moviesSlice";

import {
  getCastCrew,
  getReviewMovie,
} from "../../SystmeRdx/Slices/moviesSlices/castAndCrew";

import {
  getBackDrops,
  getVideoMovie,
  getRecommendMovie,
  aboutRecommend,
} from "./../../SystmeRdx/Slices/moviesSlices/mediaSlice";

const MovieDetails = () => {
  const { idMovie, nameMovie, collectionid } = useParams();

  const dispatch = useDispatch();
  /////////////////////// selectors /////////////////////////
   
  const {
    movieDetails,
    movieDetails: { genres },
    movieDetailsLoading,
  } = useSelector((state) => state.myMovies);
  const {
    videoMovie,
    videoLoading,
    checkRecommend,
    recommendationMovie,
    recommendationLoading,

    backDrops: { backdrops, posters },
  } = useSelector((state) => state.myMediaMovie);
  const {
    castAndCrew: { cast, crew },
    castShown,
    reviews,
    castAndCrewLoading,
    reviewsLoading,
  } = useSelector((state) => state.AllcastAndCrew);

  const { moviesSearch, checkSearchMovie } = useSelector(
    (state) => state.aboutSearchMovie
  );
  /////////////////////////// useEffects //////////////////////////
  useEffect(() => {
    dispatch(getMovieDetails(idMovie));

    dispatch(getCastCrew(idMovie));
    dispatch(getReviewMovie(idMovie));
    dispatch(getVideoMovie(idMovie));
    dispatch(getBackDrops(idMovie));

    dispatch(getRecommendMovie(idMovie));
  }, [checkSearchMovie ? checkSearchMovie : checkSearchMovie]);

  useEffect(() => {
    dispatch(getMovieDetails(idMovie));
    dispatch(getCastCrew(idMovie));
    dispatch(getReviewMovie(idMovie));
    dispatch(getVideoMovie(idMovie));
    dispatch(getBackDrops(idMovie));

    dispatch(getRecommendMovie(idMovie));
  }, [checkRecommend ? checkRecommend : checkRecommend]);

  ////////////////////// functions //////////////////////////
  const navigate = useNavigate();
  const backAstep = () => {
    navigate(-1);
  };

  const aboutCastAndCrew = () => {
    navigate(`/movieDetails/${idMovie}/title/${nameMovie}/cast`);
  };
  const aboutVideo = () => {
    navigate(`/movieDetails/${idMovie}/title/${nameMovie}/vid`);
  };
  const aboutBackDropsMovie = () => {
    navigate(`/movieDetails/${idMovie}/title/${nameMovie}/backdrops`);
  };
  const aboutPostersMovie = () => {
    navigate(`/movieDetails/${idMovie}/title/${nameMovie}/posters`);
  };
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);

  //////////////////////tabs ////////////////////////
  const data = [
    {
      label: "Videos",
      value: "html",
    },
    {
      label: "BackDrops",
      value: "react",
    },
    {
      label: "Posters",
      value: "vue",
    },
  ];

  return (
    <div className="">
      <div className="">
        <div className=" w-full ">
          {movieDetailsLoading ? (
            <div className=" grid min-h-[140px] w-full place-items-center  overflow-x-scroll rounded-lg p-6 lg:overflow-visible h-screen justify-items-center items-center">
              <svg
                className="w-16 h-16 animate-spin text-white"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
              >
                <path
                  d="M32 3C35.8083 3 39.5794 3.75011 43.0978 5.20749C46.6163 6.66488 49.8132 8.80101 52.5061 11.4939C55.199 14.1868 57.3351 17.3837 58.7925 20.9022C60.2499 24.4206 61 28.1917 61 32C61 35.8083 60.2499 39.5794 58.7925 43.0978C57.3351 46.6163 55.199 49.8132 52.5061 52.5061C49.8132 55.199 46.6163 57.3351 43.0978 58.7925C39.5794 60.2499 35.8083 61 32 61C28.1917 61 24.4206 60.2499 20.9022 58.7925C17.3837 57.3351 14.1868 55.199 11.4939 52.5061C8.801 49.8132 6.66487 46.6163 5.20749 43.0978C3.7501 39.5794 3 35.8083 3 32C3 28.1917 3.75011 24.4206 5.2075 20.9022C6.66489 17.3837 8.80101 14.1868 11.4939 11.4939C14.1868 8.80099 17.3838 6.66487 20.9022 5.20749C24.4206 3.7501 28.1917 3 32 3L32 3Z"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-900"
                ></path>
              </svg>
            </div>
          ) : (
            //////////////////////// main content ////////////////////////
            <div className="w-full text-white">

              {/* HERO */}
              <div
                className="w-full bg-cover bg-center mb-10"
                style={{
                  backgroundImage: `url('https://image.tmdb.org/t/p/w1280${movieDetails.backdrop_path}')`,
                }}
              >
                <div className="w-full bg-black/60 py-10 text-center space-y-3">

                  <h1 className="text-[#0DCAF0] text-3xl font-bold">
                    Movie Details
                  </h1>

                  <h1 className="text-3xl font-bold">
                    {movieDetails.title}
                  </h1>

                  <div className="flex flex-wrap justify-center gap-2 text-sm md:text-base">

                    <span>
                      {movieDetails.release_date} ({movieDetails.original_language})
                    </span>

                    {genres?.map((g) => (
                      <span key={g.id} className="text-[#0DCAF0]">
                        • {g.name}
                      </span>
                    ))}

                    <span>
                      • {movieDetails.runtime} min
                    </span>

                  </div>

                </div>
              </div>

              {/* MAIN LAYOUT */}
              <div className="container mx-auto flex flex-col lg:flex-row gap-10 px-5">

                {/* LEFT SIDE */}
                <div className="w-full lg:w-[30%] flex justify-center">

                  <img
                    className="rounded-2xl w-[70%] lg:w-full shadow-lg"
                    src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
                    alt={movieDetails.title}
                  />

                </div>

                {/* RIGHT SIDE */}
                <div className="w-full lg:w-[70%] space-y-10">

                  {/* OVERVIEW */}
                  <div>
                    <h1 className="text-[#0DCAF0] text-2xl font-bold mb-3">
                      Overview
                    </h1>

                    <p className="text-gray-300 leading-relaxed">
                      {movieDetails.overview}
                    </p>
                  </div>

                  {/* CAST (clean version) */}
                  <div>
                    <h1 className="text-[#0DCAF0] text-2xl font-bold mb-3">
                      Cast
                    </h1>

                    <div className="flex gap-4 overflow-x-auto pb-2">

                      {cast?.slice(0, 8).map((actor) => (
                        <div
                          key={actor.id}
                          className="min-w-[120px] text-center"
                        >

                          <img
                            className="w-full h-[160px] object-cover rounded-xl"
                            src={
                              actor.profile_path
                                ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                                : img
                            }
                            alt={actor.name}
                          />

                          <p className="text-sm mt-2 font-bold">
                            {actor.name}
                          </p>

                          <p className="text-xs text-yellow-500">
                            Acting
                          </p>

                        </div>
                      ))}

                    </div>
                  </div>

                  {/* CREW (simplified) */}
                  <div>
                    <h1 className="text-[#0DCAF0] text-2xl font-bold mb-3">
                      Crew
                    </h1>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">

                      {crew?.slice(0, 6).map((member) => (
                        <div
                          key={member.credit_id}
                          className="bg-[#212529] p-3 rounded-xl"
                        >
                          <p className="font-bold">{member.name}</p>
                          <p className="text-yellow-500">
                            {member.job}
                          </p>
                        </div>
                      ))}

                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap gap-5 items-center">

                    <div className="flex flex-col items-center">
                      <BiAddToQueue className="text-3xl" />
                      <p>Add Watchlist</p>
                    </div>

                    <div className="flex flex-col items-center">
                      <IoStarOutline className="text-3xl text-yellow-500" />
                      <p>Rate Movie</p>
                    </div>

                    <Button onClick={handleOpen} variant="text">
                      <FaVideo className="text-red-500 text-2xl mx-auto" />
                      Play Trailer
                    </Button>

                  </div>

                  {/* BACK BUTTON */}
                  <div>
                    <Button
                      onClick={backAstep}
                      variant="outlined"
                      className="border-[#0DCAF0] text-[#0DCAF0] hover:bg-[#0DCAF0] hover:text-black"
                    >
                      Back a step
                    </Button>
                  </div>

                </div>

              </div>

            </div>
          )}


        </div>
          ///////////////////////// end of main content ////////////////////////

        ///////////////////////// top billed cast and crew ////////////////////////

        <h1 className="text-3xl text-[#0DCAF0] container mx-auto py-5 font-bold ">
          Top Billed Cast
        </h1>
        {castAndCrewLoading ? (
          <div className=" grid min-h-[140px] w-full place-items-center  overflow-x-scroll rounded-lg p-6 lg:overflow-visible h-screen justify-items-center items-center">
            <svg
              className="w-16 h-16 animate-spin text-white"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
            >
              <path
                d="M32 3C35.8083 3 39.5794 3.75011 43.0978 5.20749C46.6163 6.66488 49.8132 8.80101 52.5061 11.4939C55.199 14.1868 57.3351 17.3837 58.7925 20.9022C60.2499 24.4206 61 28.1917 61 32C61 35.8083 60.2499 39.5794 58.7925 43.0978C57.3351 46.6163 55.199 49.8132 52.5061 52.5061C49.8132 55.199 46.6163 57.3351 43.0978 58.7925C39.5794 60.2499 35.8083 61 32 61C28.1917 61 24.4206 60.2499 20.9022 58.7925C17.3837 57.3351 14.1868 55.199 11.4939 52.5061C8.801 49.8132 6.66487 46.6163 5.20749 43.0978C3.7501 39.5794 3 35.8083 3 32C3 28.1917 3.75011 24.4206 5.2075 20.9022C6.66489 17.3837 8.80101 14.1868 11.4939 11.4939C14.1868 8.80099 17.3838 6.66487 20.9022 5.20749C24.4206 3.7501 28.1917 3 32 3L32 3Z"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-900"
              ></path>
            </svg>
          </div>
        ) : (
          <div className="container mx-auto flex flex-col lg:flex-row gap-10">

            {/* CAST SECTION */}
            <div className="w-full lg:w-[75%]">

              <div className="flex gap-4 overflow-x-auto pb-4 snap-x scroll-smooth">

                {castShown?.map((actor) => (
                  <Link
                    key={actor.id}
                    to={`/person/${actor.id}/hisname/${actor.name}`}
                    className="flex-shrink-0 snap-start"
                  >

                    <Card className="w-44 bg-[#212529] rounded-xl overflow-hidden hover:scale-105 transition duration-300">

                      <CardHeader className="p-0">

                        <img
                          className="w-full h-[200px] object-cover"
                          src={
                            actor.profile_path
                              ? `https://image.tmdb.org/t/p/w300${actor.profile_path}`
                              : img
                          }
                          alt={actor.name}
                        />

                      </CardHeader>

                      <CardBody className="text-center space-y-1 text-white">

                        <h1 className="font-bold text-sm">
                          {actor.name}
                        </h1>

                        <h2 className="text-yellow-500 text-xs">
                          {actor.character}
                        </h2>

                      </CardBody>

                    </Card>

                  </Link>
                ))}

              </div>

            </div>

            {/* SIDEBAR */}
            <div className="w-full lg:w-[25%] space-y-6">

              {/* SOCIAL */}
              <div className="bg-[#212529] p-5 rounded-2xl">

                <div className="flex justify-center gap-5 text-[#0DCAF0] text-2xl">

                  <FaFacebook className="hover:scale-110 transition" />
                  <FaInstagram className="hover:scale-110 transition" />
                  <FaTwitter className="hover:scale-110 transition" />

                </div>

              </div>

              {/* INFO CARD */}
              <div className="bg-[#212529] p-5 rounded-2xl space-y-5">

                <div>
                  <h1 className="text-white text-lg">Status</h1>
                  <p className="text-[#0DCAF0]">
                    {movieDetails.status}
                  </p>
                </div>

                <div>
                  <h1 className="text-white text-lg">Budget</h1>
                  <p className="text-[#0DCAF0]">
                    {movieDetails.budget}
                  </p>
                </div>

                <div>
                  <h1 className="text-white text-lg">Original Language</h1>
                  <p className="text-[#0DCAF0]">
                    {movieDetails.original_language?.toUpperCase()}
                  </p>
                </div>

                <div>
                  <h1 className="text-white text-lg">Revenue</h1>
                  <p className="text-[#0DCAF0]">
                    {movieDetails.revenue}
                  </p>
                </div>

              </div>

            </div>

          </div>
        )}

        <div className="container mx-auto mt-2  text-[#0DCAF0]  ">
          <Button
            onClick={aboutCastAndCrew}
            className="text-gray-500  hover:text-white "
          >
            Full Cast And Crew
          </Button>
        </div>
        //////////////////////// end of top billed cast and crew ////////////////////////
        
        /////////////////////// reviews ////////////////////////
        {reviewsLoading ? (
          <div className=" grid min-h-[140px] w-full place-items-center  overflow-x-scroll rounded-lg p-6 lg:overflow-visible h-screen justify-items-center items-center">
            <svg
              className="w-16 h-16 animate-spin text-white"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
            >
              <path
                d="M32 3C35.8083 3 39.5794 3.75011 43.0978 5.20749C46.6163 6.66488 49.8132 8.80101 52.5061 11.4939C55.199 14.1868 57.3351 17.3837 58.7925 20.9022C60.2499 24.4206 61 28.1917 61 32C61 35.8083 60.2499 39.5794 58.7925 43.0978C57.3351 46.6163 55.199 49.8132 52.5061 52.5061C49.8132 55.199 46.6163 57.3351 43.0978 58.7925C39.5794 60.2499 35.8083 61 32 61C28.1917 61 24.4206 60.2499 20.9022 58.7925C17.3837 57.3351 14.1868 55.199 11.4939 52.5061C8.801 49.8132 6.66487 46.6163 5.20749 43.0978C3.7501 39.5794 3 35.8083 3 32C3 28.1917 3.75011 24.4206 5.2075 20.9022C6.66489 17.3837 8.80101 14.1868 11.4939 11.4939C14.1868 8.80099 17.3838 6.66487 20.9022 5.20749C24.4206 3.7501 28.1917 3 32 3L32 3Z"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-900"
              ></path>
            </svg>
          </div>
        ) : (
          <div className="w-full text-white container mx-auto flex flex-col gap-6">

            {/* HEADER */}
            <div>
              <h1 className="text-[#0DCAF0] text-3xl text-center md:text-start mt-5">
                Social
              </h1>

              <h2 className="text-white font-bold text-2xl text-center md:text-start mt-6">
                REVIEWS <span className="text-[#0DCAF0]">{reviews?.length}</span>
              </h2>
            </div>

            {/* CONTENT */}
            {reviews?.length > 0 ? (

              <div className="flex justify-center md:justify-start">

                {reviews.slice(0, 1).map((review) => (
                  <div
                    key={review.id}
                    className="w-full md:w-[75%] bg-[#212529] rounded-2xl p-6 space-y-4"
                  >

                    {/* AUTHOR + DATE */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">

                      <h3 className="text-xl md:text-2xl font-bold">
                        A review by{" "}
                        <span className="text-[#0DCAF0]">
                          {review.author}
                        </span>
                      </h3>

                      <span className="text-sm text-gray-400">
                        {review.created_at?.slice(0, 10)}
                      </span>

                    </div>

                    {/* WRITTEN BY */}
                    <p className="text-gray-300">
                      Written by{" "}
                      <span className="text-[#0DCAF0]">
                        {review.author}
                      </span>
                    </p>

                    {/* CONTENT */}
                    <div>
                      <span className="text-[#0DCAF0] text-lg font-bold">
                        Content:
                      </span>

                      <div className="mt-2 text-gray-200 leading-7">
                        <ShowMoreText width={550}>
                          {review.content}
                        </ShowMoreText>
                      </div>
                    </div>

                  </div>
                ))}

              </div>

            ) : (

              <div className="bg-[#212529] rounded-2xl py-6 text-center text-xl">
                We don't have any reviews for{" "}
                <span className="text-[#0DCAF0]">
                  {movieDetails.title}
                </span>
              </div>

            )}

            {/* ALL REVIEWS BUTTON */}
            {reviews?.length > 0 && (
              <div className="flex justify-center md:justify-start">
                <Link
                  to={`/movieDetails/${idMovie}`}
                  className="text-[#0DCAF0] text-lg hover:underline transition"
                >
                  View all reviews →
                </Link>
              </div>
            )}

          </div>
        )}
       /////////////////////// end of reviews ////////////////////////

       ////////////////////// media (videos, backdrops, posters) ////////////////////////
        {videoLoading ? (
          <div className=" grid min-h-[140px] w-full place-items-center  overflow-x-scroll rounded-lg p-6 lg:overflow-visible h-screen justify-items-center items-center">
            <svg
              className="w-16 h-16 animate-spin text-white"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
            >
              <path
                d="M32 3C35.8083 3 39.5794 3.75011 43.0978 5.20749C46.6163 6.66488 49.8132 8.80101 52.5061 11.4939C55.199 14.1868 57.3351 17.3837 58.7925 20.9022C60.2499 24.4206 61 28.1917 61 32C61 35.8083 60.2499 39.5794 58.7925 43.0978C57.3351 46.6163 55.199 49.8132 52.5061 52.5061C49.8132 55.199 46.6163 57.3351 43.0978 58.7925C39.5794 60.2499 35.8083 61 32 61C28.1917 61 24.4206 60.2499 20.9022 58.7925C17.3837 57.3351 14.1868 55.199 11.4939 52.5061C8.801 49.8132 6.66487 46.6163 5.20749 43.0978C3.7501 39.5794 3 35.8083 3 32C3 28.1917 3.75011 24.4206 5.2075 20.9022C6.66489 17.3837 8.80101 14.1868 11.4939 11.4939C14.1868 8.80099 17.3838 6.66487 20.9022 5.20749C24.4206 3.7501 28.1917 3 32 3L32 3Z"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-900"
              ></path>
            </svg>
          </div>
        ) : (
          <div className="  flex flex-col gap-8 text-white   container mx-auto mt-10 ">
            <h1 className="text-[#0DCAF0] text-3xl text-center md:text-start">
              Media
            </h1>
            <div className="">
              <Tabs value="html" className="bg-transparent">

                {/* Tabs Header */}
                <TabsHeader className="flex w-full md:w-[50%] mx-auto bg-transparent border border-gray-700 rounded-2xl p-1">

                  {data.map(({ label, value }) => (
                    <Tab
                      key={value}
                      value={value}
                      className="flex-1 text-center py-2 rounded-xl transition-all"
                    >
                      <div className="flex items-center justify-center gap-2 text-purple-900 font-bold">
                        <span>{label}</span>

                        <span className="text-xs bg-purple-900/20 px-2 py-0.5 rounded-full">
                          {value === "html"
                            ? videoMovie?.length
                            : value === "react"
                              ? backdrops?.length
                              : posters?.length}
                        </span>
                      </div>
                    </Tab>
                  ))}

                </TabsHeader>

                {/* Tabs Body */}
                <TabsBody className="mt-6">

                  {data.map(({ value }, i) => (
                    <TabPanel key={i} value={value} className="space-y-6">

                      {/* Videos */}
                      {value === "html" && (
                        <div className="flex gap-4 overflow-x-auto pb-2">
                          {videoMovie?.slice(0, 6).map((movie, i) => (
                            <iframe
                              key={i}
                              width="320"
                              height="220"
                              className="rounded-xl flex-shrink-0"
                              src={`https://www.youtube.com/embed/${movie.key}`}
                              title="video"
                              allowFullScreen
                            />
                          ))}
                        </div>
                      )}

                      {/* Backdrops */}
                      {value === "react" && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {backdrops?.slice(0, 6).map((drop, i) => (
                            <img
                              key={i}
                              className="rounded-xl w-full object-cover"
                              src={`https://image.tmdb.org/t/p/w500${drop.file_path}`}
                              alt=""
                            />
                          ))}
                        </div>
                      )}

                      {/* Posters */}
                      {value === "vue" && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {posters?.slice(0, 6).map((poster, i) => (
                            <img
                              key={i}
                              className="rounded-xl w-full object-cover"
                              src={`https://image.tmdb.org/t/p/w500${poster.file_path}`}
                              alt=""
                            />
                          ))}
                        </div>
                      )}

                      {/* Buttons */}
                      <div className="flex justify-center">
                        {value === "html" && videoMovie?.length > 6 && (
                          <Button onClick={aboutVideo}>
                            All Videos
                          </Button>
                        )}

                        {value === "react" && backdrops?.length > 6 && (
                          <Button onClick={aboutBackDropsMovie}>
                            All Backdrops
                          </Button>
                        )}

                        {value === "vue" && posters?.length > 6 && (
                          <Button onClick={aboutPostersMovie}>
                            All Posters
                          </Button>
                        )}
                      </div>

                    </TabPanel>
                  ))}

                </TabsBody>

              </Tabs>
            </div>
          </div>
        )}
       ////////////////////// end of media (videos, backdrops, posters) ////////////////////////
        

       ///////////////////// recommendations movies ////////////////////////
        {recommendationLoading ? (
          <div className=" grid min-h-[140px] w-full place-items-center  overflow-x-scroll rounded-lg p-6 lg:overflow-visible h-screen justify-items-center items-center">
            <svg
              className="w-16 h-16 animate-spin text-white"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
            >
              <path
                d="M32 3C35.8083 3 39.5794 3.75011 43.0978 5.20749C46.6163 6.66488 49.8132 8.80101 52.5061 11.4939C55.199 14.1868 57.3351 17.3837 58.7925 20.9022C60.2499 24.4206 61 28.1917 61 32C61 35.8083 60.2499 39.5794 58.7925 43.0978C57.3351 46.6163 55.199 49.8132 52.5061 52.5061C49.8132 55.199 46.6163 57.3351 43.0978 58.7925C39.5794 60.2499 35.8083 61 32 61C28.1917 61 24.4206 60.2499 20.9022 58.7925C17.3837 57.3351 14.1868 55.199 11.4939 52.5061C8.801 49.8132 6.66487 46.6163 5.20749 43.0978C3.7501 39.5794 3 35.8083 3 32C3 28.1917 3.75011 24.4206 5.2075 20.9022C6.66489 17.3837 8.80101 14.1868 11.4939 11.4939C14.1868 8.80099 17.3838 6.66487 20.9022 5.20749C24.4206 3.7501 28.1917 3 32 3L32 3Z"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M32 3C36.5778 3 41.0906 4.08374 45.1692 6.16256C49.2477 8.24138 52.7762 11.2562 55.466 14.9605C58.1558 18.6647 59.9304 22.9531 60.6448 27.4748C61.3591 31.9965 60.9928 36.6232 59.5759 40.9762"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-900"
              ></path>
            </svg>
          </div>
        ) : (
          <div className="container mx-auto flex flex-col">

            <h1 className="text-2xl font-bold text-[#0DCAF0] my-10 text-center md:text-start">
              RECOMMENDATIONS
            </h1>

            {recommendationMovie?.length > 0 ? (

              <div className="w-full flex justify-center md:justify-start">

                {/* SCROLL CONTAINER */}
                <div className="w-full md:w-[90%] flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x">

                  {recommendationMovie.map((movie) => (
                    <Link
                      key={movie.id}
                      to={`/movies/${movie.id}/title/${movie.original_title}`}
                      className="flex-shrink-0 snap-start"
                    >

                      <Card className="w-60 md:w-72 bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">

                        {/* IMAGE */}
                        <CardHeader className="p-0 relative">
                          <img
                            className="w-full h-[18rem] object-cover"
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            alt={movie.title}
                          />

                          {/* TOP BADGE */}
                          <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {movie.media_type}
                          </div>
                        </CardHeader>

                        {/* CONTENT */}
                        <CardBody className="text-white space-y-2">

                          {/* TITLE */}
                          <h2 className="font-bold text-sm md:text-base line-clamp-2">
                            {movie.title}
                          </h2>

                          {/* INFO ROW */}
                          <div className="flex items-center justify-between text-xs text-gray-400">

                            {/* RATING */}
                            <div className="flex items-center gap-1">
                              ⭐ {movie.vote_average?.toFixed(1)}
                            </div>

                            {/* YEAR */}
                            <div>
                              {movie.release_date?.slice(0, 4)}
                            </div>

                          </div>

                          {/* EXTRA INFO */}
                          <div className="flex items-center justify-between text-xs text-gray-500">

                            <span>{movie.original_language?.toUpperCase()}</span>

                            <span>{movie.popularity?.toFixed(0)} pop</span>

                          </div>

                        </CardBody>

                      </Card>

                    </Link>
                  ))}

                </div>

              </div>

            ) : (

              <div className="text-white text-xl my-5 w-full md:w-[75%] h-24 bg-gray-900 rounded-2xl flex justify-center items-center gap-2">
                Sorry, we don't have any recommendations for this movie
                <CgSmileSad className="text-[#0DCAF0]" />
              </div>

            )}

          </div>
        )}
        ////////////////////// end of recommendations movies ////////////////////////
      </div>
      {/* )}` */}
    </div>
  );
};

export default MovieDetails;
