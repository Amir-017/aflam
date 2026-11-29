import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getEpisodes } from "../../SystmeRdx/Slices/seriesSlices/aboutSeasonsAndEpisodesSlice";
import { getSeriesDetails } from "../../SystmeRdx/Slices/seriesSlices/homeSeriesSlice";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@material-tailwind/react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Avatar,
  Tooltip,
} from "@material-tailwind/react";
import fakeImg from "../../Photos/avatar-black-and-white-clipart-7.jpg";
import { FaStar } from "react-icons/fa";
import ShowMoreText from "react-show-more-text";

const AllEpisodes = () => {
  const { idseries, season_number, nameseries } = useParams();

  const { seriesDetails } = useSelector((state) => state.series);

  const { episodes, episodesLoading } = useSelector(
    (state) => state.episodesAndCastCrew
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getEpisodes({ idseries, season_number }));
    dispatch(getSeriesDetails(idseries));
  }, []);
  // console.log(episodes);
  const backAstep = () => {
    navigate(-1);
  };
  return (
    <div className="w-full">
      {episodesLoading ? (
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
        <div className="w-full">
          <div className=" w-full  bg-[#212529] px-10 pt-5 flex justify-center items-center flex-col md:flex-row md:justify-start ">
            {/* <div className=""> */}
            <img
              src={`https://image.tmdb.org/t/p/w600_and_h900_bestv2${seriesDetails.backdrop_path}`}
              alt="logo"
              // width="20%"
              className="rounded-2xl mb-5 w-[30%] md:w-[12%]"
            />
            {/* </div> */}

            <div className="w-full flex  flex-col justify-start   px-0 md:justify-center md:px-10 ">
              <h1 className="text-white font-bold  text-3xl text-center md:text-start">
                {seriesDetails.name}
              </h1>
              <div className="my-5 flex justify-center md:justify-start">
                <Button
                  onClick={backAstep}
                  variant="outlined"
                  className=" border-[#0DCAF0]  text-[#0DCAF0] hover:bg-[#0DCAF0] hover:text-black"
                >
                  Back a step
                </Button>
              </div>
            </div>
          </div>

          <div className="container mx-auto flex flex-col gap-8">

            {/* Title */}
            <h1 className="text-3xl text-[#0DCAF0] font-bold text-center md:text-start">
              All Episodes
            </h1>

            {episodes?.map((episode) => (

              <Card
                key={episode.id || episode.episode_number}
                className="bg-gray-900 flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-lg hover:scale-[1.01] transition-all duration-300"
              >

                {/* IMAGE */}
                <div className="lg:w-1/5 w-full flex justify-center items-center p-4">

                  <img
                    src={
                      episode.still_path
                        ? `https://image.tmdb.org/t/p/w500${episode.still_path}`
                        : fakeImg
                    }
                    alt={episode.name}
                    className="rounded-xl w-full max-w-[220px] object-cover"
                  />

                </div>

                {/* CONTENT */}
                <CardBody className="w-full text-white flex flex-col gap-4 p-6">

                  {/* HEADER ROW */}
                  <div className="flex flex-col lg:flex-row justify-between gap-4">

                    <h1 className="text-xl font-bold">
                      Episode{" "}
                      <span className="text-[#0DCAF0]">
                        {episode.episode_number}
                      </span>
                    </h1>

                    <h1 className="text-xl font-bold">
                      Name:{" "}
                      <span className="text-[#0DCAF0]">
                        {episode.name}
                      </span>
                    </h1>

                    {/* RATING */}
                    <div className="flex items-center gap-2 bg-white text-black px-3 py-1 rounded-lg w-fit">
                      ⭐ {episode.vote_average}
                    </div>

                  </div>

                  {/* DATE */}
                  <div className="text-[#0DCAF0] text-sm">
                    {episode.air_date}
                  </div>

                  {/* OVERVIEW */}
                  <div className="text-gray-300 text-sm leading-relaxed">
                    {episode.overview ? (
                      <ShowMoreText
                        width={550}
                        lines={4}
                        more="Show more"
                        less="Show less"
                      >
                        {episode.overview}
                      </ShowMoreText>
                    ) : (
                      <span className="text-white">
                        No overview available for this episode.
                      </span>
                    )}
                  </div>

                  {/* LINK */}
                  <Link
                    to={`/detailssereis/${idseries}/season/${episode.season_number}/episode/${episode.episode_number}`}
                    className="text-[#0DCAF0] hover:underline font-bold text-sm"
                  >
                    View Cast & Crew
                  </Link>

                </CardBody>

              </Card>

            ))}

          </div>
        </div>
      )}
    </div>
  );
};

export default AllEpisodes;
