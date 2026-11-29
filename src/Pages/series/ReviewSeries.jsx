import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  getReviewSeries,
  getSeriesDetails,
} from "../../SystmeRdx/Slices/seriesSlices/homeSeriesSlice";
import { Button } from "@material-tailwind/react";
import ShowMoreText from "react-show-more-text";
import { FaStar } from "react-icons/fa";

const ReviewSeries = () => {
  const { idseries, nameSeries } = useParams();

  const {
    seriesDetails,
    seriesHomeLoading,
    seriesDetails: { genres },

    //
    reviewsSeries: { results },
    reviewsSeriesLoading,
    seriesReviewError,
  } = useSelector((state) => state.series);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSeriesDetails(idseries));
    dispatch(getReviewSeries(idseries));
  }, []);
  const navigate = useNavigate();

  const backAstep = () => {
    navigate(-1);
  };
  return (
    <div className="w-full">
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
     <div className="w-full text-white">

  {/* HEADER */}
  <div className="w-full bg-[#212529] px-6 md:px-10 py-6 flex flex-col md:flex-row items-center md:items-start gap-6">

    <img
      src={`https://image.tmdb.org/t/p/w600_and_h900_bestv2${seriesDetails.poster_path}`}
      alt="logo"
      className="rounded-xl w-[40%] md:w-[12%] shadow-lg"
    />

    <div className="w-full flex flex-col justify-center md:justify-start text-center md:text-start">

      <h1 className="text-white font-bold text-3xl">
        {seriesDetails.name}
      </h1>

      <div className="mt-5">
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

  {/* REVIEWS */}
  {results && results.length >= 1 ? (
    <div className="container mx-auto mt-10 space-y-8">

      {results.map((review, i) => (
        <div key={i} className="flex justify-center">

          <div className="w-full md:w-[80%] bg-[#212529] rounded-2xl p-6 hover:scale-[1.01] transition-all duration-300">

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

              <h1 className="text-xl md:text-2xl font-semibold">
                A Review by{" "}
                <span className="text-[#0DCAF0] font-bold">
                  {review.author}
                </span>
              </h1>

              <div className="flex items-center gap-2 border border-gray-700 px-4 py-2 rounded-xl w-fit">
                <FaStar className="text-yellow-500" />
                {review.author_details?.rating}
              </div>

            </div>

            {/* DATE */}
            <div className="mt-3 text-gray-300 text-sm md:text-base">
              Written on{" "}
              <span className="text-[#0DCAF0]">
                {review.created_at?.slice(0, 10)}
              </span>
            </div>

            {/* CONTENT */}
            <div className="mt-5 text-gray-300">
              <span className="text-[#0DCAF0] font-bold text-lg">
                Content:
              </span>

              <div className="mt-2">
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
    <div className="container mx-auto mt-10">
      <div className="text-xl md:text-2xl bg-[#212529] rounded-2xl py-6 font-bold text-center">
        We don't have any reviews for{" "}
        <span className="text-[#0DCAF0] ms-2">
          {seriesDetails.name}
        </span>
      </div>
    </div>
  )}

</div>
      )}
    </div>
  );
};

export default ReviewSeries;
