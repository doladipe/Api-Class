import React from "react";

const Navbar = () => {
  return (
    <div className="bg-black text-white mx-auto max-w-6xl">
      <div className=" flex items-center space-x-9 justify-between">
        {/* Logo  */}
        <h1 className="text-white font-medium mt-4 text-2xl">Crypto Logo</h1>
        <nav className="hidden md:flex text-sm items-center justify-center space-x-9 mt-4">
          <a href="" className="">
            Home
          </a>
          <a href="" className="">
            Coins
          </a>
          <a href="" className="">
            About Us
          </a>
          <a href="" className="">
            Features
          </a>
        </nav>
        <button className="mt-4 rounded border px-3 py-3 bg-transparent">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Navbar;
