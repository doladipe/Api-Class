import React from "react";

const Hero = () => {
  return (
    <div>
      <div className=" p-6 max-w-6xl max-auto flex flex-col md:flex-row justify-center items-center m-8 py-9">
        {/* Left Side  */}

        <div className="ml-6 max-w-lg">
          <h1 className="text-7xl lg:text-7xl font-light">
            Latest Crypto Rates
          </h1>
          <p className="py-6">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Consectetur, necessitatibus.
          </p>
          <button className="bg-amber-500 hover:bg-amber-300 transition rounded px-5 py-2">
            Get Started
          </button>
        </div>

        {/* Right Side  */}
        <div className="m-4 max-w-xl rounded-3xl">
          <video
            className="h-180 v-180 rounded-3xl"
            loop
            autoPlay
            muted
            src="/Videoone.mp4"
          ></video>
        </div>
      </div>
    </div>
  );
};

export default Hero;
