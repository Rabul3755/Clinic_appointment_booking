
import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row bg-primary rounded-lg overflow-hidden px-5 sm:px-8 md:px-10 lg:px-20">

      {/* Left Side */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center gap-4 py-10 md:py-16 lg:py-[10vw]">

        <p className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold leading-tight text-center md:text-left">
          Book Appointments <br />
          With Trusted Doctors
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 text-white text-sm font-light text-center md:text-left">

          <img
            className="w-28"
            src={assets.group_profiles}
            alt="Trusted patients"
          />

          <p className="leading-relaxed">
            Simply browse through our extensive list of trusted doctors,
            schedule your appointment hassle-free.
          </p>

        </div>

        <a
          id="speciality"
          href="#speciality"
          className="flex items-center bg-white gap-2 px-8 py-3 rounded-full text-gray-600 text-sm hover:scale-105 transition-all duration-300"
        >
          Book appointment
          <img className="w-3" src={assets.arrow_icon} alt="" />
        </a>

      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 flex items-end justify-center">

        <img
          className="w-full h-auto max-w-lg md:max-w-none object-contain"
          src={assets.header_img}
          alt="Doctor appointment"
        />

      </div>

    </div>
  );
};

export default Header;
