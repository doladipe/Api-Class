import React from "react";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="bg-black text-white mx-auto">
      <Navbar />
      <Hero />
      <Table />
      <Footer />
    </div>
  );
};

export default Home;
