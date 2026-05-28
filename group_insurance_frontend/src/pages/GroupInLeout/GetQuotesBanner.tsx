import React from "react";
import { motion } from "framer-motion";
import BouncingArrow from "./BouncingArrow";
import bg_img from "../../images/logo/page-header-bg.jpg";
import img1 from "../../images/logo/get-quote.jpg";
import { useNavigate } from "react-router";

const GetQuotesBanner: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="relative bg-[#113a5f]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={bg_img}
          alt="Insurance Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#113a5f]/50 to-[#317dac]/70" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-[1280px] mx-auto py-16 md:py-24 flex flex-col lg:flex-row items-center justify-between text-white px-6 md:px-10">
        {/* Left Side (Image) */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center mb-10 lg:mb-0"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={img1}
            alt="Thumbs Up"
            className="w-full max-w-[400px] sm:max-w-[450px] md:max-w-[500px] h-auto shadow-xl object-cover rounded-[30px_30px_30px_0px]"
          />
        </motion.div>

        {/* Right Side (Text) */}
        <motion.div
          className="w-full lg:w-1/2 text-left"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug mb-5 md:mb-6">
            What matters most, get your free insurance{" "}
            <span className="font-extrabold">quote today!</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed mb-6 md:mb-8">
            Whether it’s your home, health, car, or business, we’ve got you
            covered. Get your free insurance quote today and discover the peace
            of mind that comes with reliable, comprehensive protection tailored
            to your needs.
          </p>

          {/* CTA Button with Bouncing Arrow */}
          <div className="relative inline-block">
            <BouncingArrow
              direction="x"
              distance={15}
              speed={5}
              className="absolute -right-60 top-1/2 transform -translate-y-1/2 hidden lg:block"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/contact-us")}
              className="bg-white text-[#113a5f] font-semibold px-6 sm:px-8 py-2 sm:py-3 rounded-full shadow-lg hover:bg-gray-100 transition duration-300"
            >
              Contact Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GetQuotesBanner;
