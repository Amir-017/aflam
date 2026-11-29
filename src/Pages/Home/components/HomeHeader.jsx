import { Button } from "@material-tailwind/react";
import React from "react";
import { Link } from "react-router-dom";

const HomeHeader = () => {
  return (
    <div className="text-white mb-10">
      <h1 className="font-bold text-center text-blue-400 text-4xl pt-7 h-[3em]">
        Home
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 items-center justify-items-center gap-8 w-full px-4">
        <div className="w-full">
          <h1 className="font-bold text-2xl md:text-3xl text-center mb-3">SORT BY</h1>
          <div className="flex flex-row flex-wrap gap-3 justify-center items-center">
            <Button
              variant="outlined"
              className="text-white hover:bg-white hover:text-black border-white"
            >
              Title
            </Button>
            <Button
              variant="outlined"
              className="text-white hover:bg-white hover:text-black border-white"
            >
              Poplarity
            </Button>
            <Button
              variant="outlined"
              className="text-white hover:bg-white hover:text-black border-white"
            >
              Date
            </Button>
            <Button
              variant="outlined"
              className="text-white hover:bg-white hover:text-black border-white"
            >
              Ratin
            </Button>
          </div>
        </div>
        <div className="w-full">
          <h1 className="font-bold text-2xl md:text-3xl text-center mb-3">SORT ORDER</h1>
          <div className="flex flex-row flex-wrap gap-3 justify-center items-center">
            <Button
              variant="outlined"
              className="text-white hover:bg-white hover:text-black border-white"
            >
              DESENDING
            </Button>
            <Button
              variant="outlined"
              className="text-white hover:bg-white hover:text-black border-white"
            >
              ASENDING
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeHeader;
