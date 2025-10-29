import React from "react";
import notFound from "../assets/404.svg";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="h-screen w-full bg-black flex flex-col justify-center items-center text-white text-xs md:text-base ">
      <img src={notFound} alt="" className="w-[40%]" />
      <div className="">
        <p className="mb-4 text-center">Page Not Found</p>
        <Link
          to="/dashboardCalender"
          className="inline-block border border-white py-2 rounded-3xl px-4 transform transition duration-300 hover:scale-110"
        >
          Go to homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
