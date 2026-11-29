import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link, useNavigate } from "react-router-dom";
import img from "../../Photos/th.jpeg";

import {
  aboutRecommend,
  getBackDropsSeries,
  getCastCrewSeries,
  getRecommendSeris,
  getReviewSeries,
  getSeriesDetails,
  getVideoSeries,
} from "../../SystmeRdx/Slices/seriesSlices/homeSeriesSlice";
import { BiAddToQueue } from "react-icons/bi";
import { IoStarOutline } from "react-icons/io5";
import { FaVideo } from "react-icons/fa6";
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Avatar,
  Tooltip,
} from "@material-tailwind/react";
import {
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import { CgSmileSad } from "react-icons/cg";
import ShowMoreText from "react-show-more-text";
import { FaStar } from "react-icons/fa";
import fakeImg from "../../Photos/avatar-black-and-white-clipart-7.jpg";
import { Breadcrumbs } from "@material-tailwind/react";
///////////////////////////////////////////////////////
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

const DetailsSeries = () => {
  const { idSeries, nameSeries } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

///////////// useSelector /////////////////
  const {
    seriesDetails,
    seriesHomeLoading,
    seriesDetails: { genres },
    //
    castAndCrewSeries: { cast, crew },
    castAndCrewSeries,
    castShownSeries,
    castAndCrewSeriesLoading,
    //
    reviewsSeries: { results },
    reviewsSeries,
    reviewsSeriesLoading,
    seriesReviewError,
    //
    videoSeries,
    videoSeriesLoading,
    //
    backDropsSeries: { backdrops, posters },
    backDropsSeries,
    backDropsSeriesLoading,
    //
    recommendationSeries,
    recommendationLoadingSeries,
    checkRecommendSeries,
  } = useSelector((state) => state.series);

  ////////////////// useEffect /////////////////
  useEffect(() => {
    dispatch(getSeriesDetails(idSeries));
    dispatch(getCastCrewSeries(idSeries));
    dispatch(getReviewSeries(idSeries));
    dispatch(getVideoSeries(idSeries));
    dispatch(getBackDropsSeries(idSeries));
    dispatch(getRecommendSeris(idSeries));
  }, [checkRecommendSeries ? checkRecommendSeries : checkRecommendSeries]);
 
////////////////////////// functions //////////////////////////
  const backAstep = () => {
    navigate(-1);
  };

  const aboutCastAndCrewSeries = () => {
    navigate(`/Detailsseries/${idSeries}/title/${nameSeries}/cast`);
  };
  const aboutVideoSeries = () => {
    navigate(`/Detailsseries/${idSeries}/title/${nameSeries}/vid`);
  };
  const aboutBackDropsSeries = () => {
    navigate(`/Detailsseries/${idSeries}/title/${nameSeries}/backdrops`);
  };
  const aboutPostersSeries = () => {
    navigate(`/Detailsseries/${idSeries}/title/${nameSeries}/posters`);
  };
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);


  return (
    <div className="">
      <div className="">
        <div className=" w-full ">
          {seriesHomeLoading ? (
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
            /////////////////////// page one  ///////////////////////
            <div className="">
              <div className="w-full text-white">

                {/* HERO BACKDROP */}
                <div
                  className="w-full bg-cover bg-center relative"
                  style={{
                    backgroundImage: `url('https://image.tmdb.org/t/p/w1280${seriesDetails.backdrop_path}')`,
                  }}
                >

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-black/70"></div>

                  {/* CONTENT */}
                  <div className="relative container mx-auto px-6 py-10">

                    {/* TITLE SECTION */}
                    <div className="text-center space-y-3">

                      <h1 className="text-[#0DCAF0] text-3xl font-bold">
                        Series Details
                      </h1>

                      <h2 className="text-3xl font-bold">
                        {seriesDetails.name}
                      </h2>

                      {/* META */}
                      <div className="flex flex-wrap justify-center gap-3 text-sm md:text-base text-gray-300">

                        <span>
                          {seriesDetails.first_air_date}
                        </span>

                        <span>
                          ({seriesDetails.original_language})
                        </span>

                        {genres?.map((g) => (
                          <span key={g.id}>
                            {g.name}
                          </span>
                        ))}

                        {seriesDetails.episode_run_time?.[0] && (
                          <span>
                            {seriesDetails.episode_run_time[0]} min
                          </span>
                        )}

                      </div>

                    </div>

                  </div>

                </div>

                {/* MAIN CONTENT */}
                <div className="container mx-auto mt-10 flex flex-col lg:flex-row gap-10">

                  {/* POSTER */}
                  <div className="w-full lg:w-[30%] flex justify-center">
                    <img
                      className="rounded-2xl w-[60%] lg:w-full"
                      src={`https://image.tmdb.org/t/p/w500${seriesDetails.poster_path}`}
                      alt={seriesDetails.name}
                    />
                  </div>

                  {/* INFO */}
                  <div className="w-full lg:w-[70%] space-y-10">

                    {/* OVERVIEW */}
                    <div>
                      <h2 className="text-[#0DCAF0] text-2xl font-bold mb-3">
                        Overview
                      </h2>

                      <p className="text-gray-300 leading-7">
                        {seriesDetails.overview}
                      </p>
                    </div>

                    {/* CAST (SIMPLIFIED) */}
                    <div>
                      <h2 className="text-[#0DCAF0] text-2xl font-bold mb-3">
                        Cast
                      </h2>

                      <div className="flex gap-4 overflow-x-auto pb-2">
                        {cast?.slice(0, 5).map((member) => (
                          <div key={member.id} className="bg-[#212529] p-3 rounded-xl min-w-[150px] text-center">
                            <img
                              className="w-full h-[160px] object-cover rounded-xl"
                              src={
                                member.profile_path
                                  ? `https://image.tmdb.org/t/p/w300${member.profile_path}`
                                  : img
                              }
                              alt={member.name}
                            />
                            <p className="font-bold">{member.name}</p>
                            <p className="text-yellow-500 text-sm">Actor</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CREW (SIMPLIFIED) */}
                    <div>
                      <h2 className="text-[#0DCAF0] text-2xl font-bold mb-3">
                        Crew
                      </h2>

                      <div className="flex gap-4 overflow-x-auto pb-2">
                        {crew?.slice(0, 5).map((member) => (
                          <div key={member.id} className="bg-[#212529] p-3 rounded-xl min-w-[150px] text-center">
                            <p className="font-bold">{member.name}</p>
                            <p className="text-yellow-500 text-sm">
                              {member.job || member.department}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap justify-between items-center gap-6 text-white text-lg">

                      <div className="flex flex-col items-center">
                        <BiAddToQueue className="text-3xl" />
                        <span>Add To Watchlist</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <IoStarOutline className="text-3xl text-yellow-500" />
                        <span>Rate Series</span>
                      </div>

                      {/* TRAILER */}
                      <Button onClick={handleOpen} variant="text" className="text-white">
                        <FaVideo className="text-3xl text-red-500 mx-auto" />
                        Play Trailer
                      </Button>

                    </div>

                    {/* BACK BUTTON */}
                    <div className="flex justify-center lg:justify-start">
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

                {/* TRAILER MODAL */}
                <Dialog open={open} handler={handleOpen}>
                  <DialogBody className="bg-gray-900">

                    {videoSeries?.[0] && (
                      <iframe
                        className="w-full h-[400px] rounded-2xl"
                        src={`https://www.youtube.com/embed/${videoSeries[0].key}`}
                        title="Trailer"
                        allowFullScreen
                      />
                    )}

                  </DialogBody>

                  <DialogFooter className="bg-gray-900">
                    <Button variant="text" color="red" onClick={handleOpen}>
                      Close
                    </Button>
                  </DialogFooter>

                </Dialog>

              </div>
            </div>
          )}
          //////////////////////// end of page one ////////////////////////
          {/* </div> */}
        </div>
        ///////////////////////// page two (top billed cast)  ////////////////////////
        <h1 className="text-3xl text-[#0DCAF0] container mx-auto py-5 font-bold ">
          Top Billed Cast
        </h1>
        {castAndCrewSeriesLoading ? (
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

            {/* CAST SLIDER */}
            <div className="w-full lg:w-[75%]">

              <div className="flex gap-4 overflow-x-auto pb-4 scroll-smooth snap-x">

                {castShownSeries?.map((actor) => (
                  <Link
                    key={actor.id}
                    to={`/person/${actor.id}/hisname/${actor.name}`}
                    className="flex-shrink-0 snap-start"
                  >

                    <Card className="w-48 bg-[#212529] rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300">

                      <CardHeader className="p-0">
                        <img
                          className="w-full h-[18rem] object-cover"
                          src={
                            actor.profile_path
                              ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
                              : img
                          }
                          alt={actor.name}
                        />
                      </CardHeader>

                      <CardBody className="text-white text-center space-y-2">

                        <h1 className="font-bold text-sm">
                          {actor.name}
                        </h1>

                        <h2 className="text-yellow-500 text-sm">
                          {actor.character}
                        </h2>

                      </CardBody>

                    </Card>

                  </Link>
                ))}

              </div>

            </div>

            {/* SIDE PANEL */}
            <div className="w-full lg:w-[25%] space-y-8">

              {/* SOCIAL */}
              <div className="bg-[#212529] p-5 rounded-2xl">

                <div className="flex gap-4 text-[#0DCAF0] text-2xl justify-center">

                  <FaFacebook className="hover:scale-110 transition" />
                  <FaInstagram className="hover:scale-110 transition" />
                  <FaTwitter className="hover:scale-110 transition" />

                </div>

              </div>

              {/* INFO */}
              <div className="bg-[#212529] p-5 rounded-2xl space-y-6">

                <div>
                  <h1 className="text-white text-xl">Status</h1>
                  <p className="text-[#0DCAF0]">
                    {seriesDetails.status}
                  </p>
                </div>

                <div>
                  <h1 className="text-white text-xl">Original Language</h1>
                  <p className="text-[#0DCAF0]">
                    {seriesDetails.original_language?.toUpperCase()}
                  </p>
                </div>

                {/* optional fields safe check */}
                {seriesDetails.budget !== undefined && (
                  <div>
                    <h1 className="text-white text-xl">Budget</h1>
                    <p className="text-[#0DCAF0]">
                      {seriesDetails.budget}
                    </p>
                  </div>
                )}

                {seriesDetails.revenue !== undefined && (
                  <div>
                    <h1 className="text-white text-xl">Revenue</h1>
                    <p className="text-[#0DCAF0]">
                      {seriesDetails.revenue}
                    </p>
                  </div>
                )}

              </div>

            </div>

          </div>
        )}
        <div className="container mx-auto mt-2  text-[#0DCAF0]  ">
          <Button
            onClick={aboutCastAndCrewSeries}
            // to={`/movieDetails/${idMovie}/title/${nameMovie}`}
            className="text-gray-500  hover:text-white "
          >
            Full Cast And Crew
          </Button>
        </div>
        ////////////////////////// end of top billed cast //////////////////////////
        
        ///////////////////////// season (last season) ////////////////////////
        {/* season */}
        <div className="container mx-auto">

          {/* TITLE */}
          <h1 className="text-3xl text-[#0DCAF0] font-bold py-5 text-center md:text-start">
            Last Season
          </h1>

          {seriesDetails?.seasons?.slice(-1).map((last) => (

            <div key={last.id} className="flex flex-col items-center md:items-start">

              {/* CARD */}
              <div className="w-[90%] bg-[#212529] rounded-2xl p-5 flex flex-col lg:flex-row gap-6">

                {/* POSTER */}
                <div className="flex justify-center lg:w-[30%]">

                  <img
                    className="rounded-2xl w-[60%] lg:w-full object-cover"
                    src={
                      last.poster_path
                        ? `https://image.tmdb.org/t/p/w500${last.poster_path}`
                        : fakeImg
                    }
                    alt={`Season ${last.season_number}`}
                  />

                </div>

                {/* INFO */}
                <div className="lg:w-[70%] space-y-6">

                  {/* HEADER INFO */}
                  <div className="flex flex-wrap justify-between items-center text-[#0DCAF0] gap-4">

                    <h1 className="text-xl font-bold">
                      Season {last.season_number}
                    </h1>

                    <div className="flex items-center gap-2 bg-white text-black px-3 py-1 rounded">
                      <FaStar className="text-yellow-500" />
                      {last.vote_average}
                    </div>

                    <span className="text-sm">
                      {last.air_date?.slice(0, 4)} • {last.episode_count} Episodes
                    </span>

                  </div>

                  {/* OVERVIEW */}
                  <div className="text-gray-300">

                    {last.overview ? (
                      <ShowMoreText
                        lines={5}
                        more="Show more"
                        less="Show less"
                      >
                        {last.overview}
                      </ShowMoreText>
                    ) : (
                      <p className="text-white font-semibold">
                        No overview available for this season
                      </p>
                    )}

                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-wrap gap-5">

                    <Link
                      to={`/detailssereis/${idSeries}/season/${last.season_number}`}
                      className="text-[#0DCAF0] hover:underline font-bold"
                    >
                      All Episodes →
                    </Link>

                    <Link
                      to={`/detailssereis/${idSeries}/name/${nameSeries}`}
                      className="text-[#0DCAF0] hover:underline font-bold"
                    >
                      All Seasons →
                    </Link>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

       ////////////////////////// end of season (last season) ////////////////////////
     

       ///////////////////////// reviews ////////////////////////
        {reviewsSeriesLoading ? (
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
          <div className="w-full flex flex-col text-white container mx-auto">
            {/* header */}
            <h1 className="text-[#0DCAF0] text-3xl text-center md:text-start mt-5">
              Social
            </h1>

            <h1 className="text-white font-bold mt-10 text-2xl text-center md:text-start mb-10">
              REVIEWS{" "}
              <span className="text-[#0DCAF0]">
                {results?.length}
              </span>
            </h1>

            {results && results.length >= 1 ? (
              <div className="flex flex-col gap-10">

                {results.slice(0, 1).map((review, i) => (
                  <div key={i} className="flex justify-center md:justify-start">

                    <div className="w-[90%] md:w-[75%] bg-[#212529] rounded-2xl p-6 shadow-lg">

                      {/* author + rating */}
                      <div className="flex flex-col md:flex-row md:justify-between gap-5">

                        <h1 className="text-2xl md:text-3xl font-bold">
                          A Review by{" "}
                          <span className="text-[#0DCAF0]">
                            {review.author}
                          </span>
                        </h1>

                        <div className="flex items-center justify-center gap-2 border border-gray-600 px-4 py-2 rounded-xl w-fit">
                          ⭐ {review.author_details?.rating || "0"}
                        </div>
                      </div>

                      {/* date */}
                      <h1 className="text-lg mt-5 text-gray-300">
                        Written on{" "}
                        <span className="text-[#0DCAF0]">
                          {review.created_at?.slice(0, 10)}
                        </span>
                      </h1>

                      {/* content */}
                      <div className="mt-5 text-gray-300 leading-relaxed">
                        <span className="text-[#0DCAF0] font-bold text-xl">
                          Content:
                        </span>

                        <div className="mt-2 text-lg">
                          <ShowMoreText width={550}>
                            {review.content}
                          </ShowMoreText>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-2xl bg-[#212529] rounded-2xl py-6 font-bold text-center my-10">
                We don't have any reviews for{" "}
                <span className="text-[#0DCAF0] ms-2">
                  {seriesDetails?.name}
                </span>
              </div>
            )}

            {/* all reviews link */}
            {results && results.length >= 1 && (
              <div className="w-full flex justify-center md:justify-start mt-6">
                <Link
                  to={`/Detailsseries/${idSeries}`}
                  className="text-[#0DCAF0] text-lg font-bold hover:underline transition-all duration-200"
                >
                  All Reviews
                </Link>
              </div>
            )}
          </div>
        )}
        ////////////////////////////// end of reviews ////////////////////////
        
        // ///////////////////////// videos, backdrops, posters ////////////////////////
        {videoSeriesLoading ? (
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
          <div className="flex flex-col gap-8 text-white container mx-auto mt-10">

            <h1 className="text-[#0DCAF0] text-3xl text-center md:text-start font-bold">
              Media
            </h1>

            <Tabs value="html" className="bg-transparent">

              {/* Tabs Header (EXACT Movies Style) */}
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
                          ? videoSeries?.length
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
                        {videoSeries?.slice(0, 6).map((video, i) => (
                          <iframe
                            key={i}
                            width="320"
                            height="220"
                            className="rounded-xl flex-shrink-0"
                            src={`https://www.youtube.com/embed/${video.key}`}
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

                    {/* Buttons (same Movies behavior) */}
                    <div className="flex justify-center">

                      {value === "html" && videoSeries?.length > 6 && (
                        <Button onClick={aboutVideoSeries}>
                          All Videos
                        </Button>
                      )}

                      {value === "react" && backdrops?.length > 6 && (
                        <Button onClick={aboutBackDropsSeries}>
                          All Backdrops
                        </Button>
                      )}

                      {value === "vue" && posters?.length > 6 && (
                        <Button onClick={aboutPostersSeries}>
                          All Posters
                        </Button>
                      )}

                    </div>

                  </TabPanel>
                ))}

              </TabsBody>

            </Tabs>
          </div>
        )}
        // ///////////////////////// end of videos, backdrops, posters ////////////////////////
       
       
        /////////////////////////// recommendations videos ///////////////////////////
        {recommendationLoadingSeries ? (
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

            {recommendationSeries?.length > 0 ? (

              <div className="w-full flex justify-center md:justify-start">

                {/* SCROLL CONTAINER */}
                <div className="w-full md:w-[90%] flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x">

                  {recommendationSeries.map((series) => (
                    <Link
                      key={series.id}
                      to={`/series/${series.id}/title/${series.original_name}`}
                      className="flex-shrink-0 snap-start"
                    >

                      <Card className="w-60 md:w-72 bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300">

                        {/* IMAGE */}
                        <CardHeader className="p-0 relative">

                          <img
                            className="w-full h-[18rem] object-cover"
                            src={`https://image.tmdb.org/t/p/w500${series.poster_path}`}
                            alt={series.name}
                          />

                          {/* TOP BADGE */}
                          <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {series.media_type || "tv"}
                          </div>

                        </CardHeader>

                        {/* CONTENT */}
                        <CardBody className="text-white space-y-2">

                          {/* TITLE */}
                          <h2 className="font-bold text-sm md:text-base line-clamp-2">
                            {series.name}
                          </h2>

                          {/* INFO ROW */}
                          <div className="flex items-center justify-between text-xs text-gray-400">

                            {/* RATING */}
                            <div className="flex items-center gap-1">
                              ⭐ {series.vote_average?.toFixed(1)}
                            </div>

                            {/* YEAR */}
                            <div>
                              {series.first_air_date?.slice(0, 4)}
                            </div>

                          </div>

                          {/* EXTRA INFO */}
                          <div className="flex items-center justify-between text-xs text-gray-500">

                            <span>{series.original_language?.toUpperCase()}</span>

                            <span>{series.popularity?.toFixed(0)} pop</span>

                          </div>

                        </CardBody>

                      </Card>

                    </Link>
                  ))}

                </div>

              </div>

            ) : (

              <div className="text-white text-xl my-5 w-full md:w-[75%] h-24 bg-gray-900 rounded-2xl flex justify-center items-center gap-2">
                Sorry, we don't have any recommendations for this series
                <CgSmileSad className="text-[#0DCAF0]" />
              </div>

            )}

          </div>
        )}
      </div>
      
    </div>
  );
};

export default DetailsSeries;
