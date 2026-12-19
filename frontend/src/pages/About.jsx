
import React from "react";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10">

      {/* About Heading */}
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          About <span className="text-gray-800 font-medium">Us</span>
        </p>
      </div>

      {/* About Content */}
      <div className="my-10 flex flex-col md:flex-row gap-8 md:gap-12 items-center">

        <img
          className="w-full max-w-md md:max-w-90 rounded-lg object-cover"
          src={assets.about_image}
          alt="About Prescripto"
        />

        <div className="flex flex-col justify-center gap-5 md:w-2/4 text-sm text-gray-600 leading-7">

          <p>
            Welcome to Prescripto, your trusted partner in managing your
            healthcare needs conveniently and efficiently. At Prescripto, we
            understand the challenges individuals face when it comes to
            scheduling doctor appointments and managing their health records.
          </p>

          <p>
            Prescripto is committed to excellence in healthcare technology.
            We continuously strive to enhance our platform, integrating the
            latest advancements to improve user experience and deliver
            superior service. Whether you're booking your first appointment
            or managing ongoing care, Prescripto is here to support you
            every step of the way.
          </p>

          <b className="text-gray-800 text-base">Our Vision</b>

          <p>
            Our vision at Prescripto is to create a seamless healthcare
            experience for every user. We aim to bridge the gap between
            patients and healthcare providers, making it easier for you
            to access the care you need, when you need it.
          </p>
        </div>
      </div>

      {/* Why Choose Us Heading */}
      <div className="text-xl my-8">
        <p className="text-gray-700 font-semibold">
          WHY CHOOSE US
        </p>
      </div>

      {/* Why Choose Us Cards */}
      <div className="flex flex-col sm:flex-row flex-wrap">

        {/* Efficiency */}
        <div className="border px-6 py-10 sm:px-8 md:px-10 lg:px-12 flex-1 min-w-0 flex flex-col gap-4 text-sm sm:text-[15px] text-gray-500 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer">
          <b className="text-gray-800 group-hover:text-white">
            Efficiency:
          </b>
          <p>
            Streamlined appointment scheduling that fits into your busy
            lifestyle.
          </p>
        </div>

        {/* Convenience */}
        <div className="border px-6 py-10 sm:px-8 md:px-10 lg:px-12 flex-1 min-w-0 flex flex-col gap-4 text-sm sm:text-[15px] text-gray-500 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer">
          <b className="text-gray-800">
            Convenience:
          </b>
          <p>
            Access to a network of trusted healthcare professionals in
            your area.
          </p>
        </div>

        {/* Personalization */}
        <div className="border px-6 py-10 sm:px-8 md:px-10 lg:px-12 flex-1 min-w-0 flex flex-col gap-4 text-sm sm:text-[15px] text-gray-500 hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer">
          <b className="text-gray-800">
            Personalization:
          </b>
          <p>
            Tailored recommendations and reminders to help you stay on
            top of your health.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
