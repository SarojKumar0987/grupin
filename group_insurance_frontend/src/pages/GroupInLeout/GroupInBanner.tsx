import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import heroImg1 from "../../images/logo/hero-bg.jpg";
import heroImg2 from "../../images/logo/hero-bg-3.jpg";
import { setScrollTarget } from "../../store/slices/Auth/scrollSlice";
import { useDispatch } from "react-redux";

const GroupInBanner: React.FC = () => {
  const dispatch = useDispatch();
  
  const settings = {
    dots: false,
    infinite: true,
    speed: 1200,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    arrows: false,
    pauseOnHover: true,
  };

  const slides = [
    {
      id: 1,
      title:
        "India’s Trusted Group Insurance Partner for Businesses of All Sizes.",
      desc: "We deliver tailored group health, life, and accident insurance solutions that empower corporates, SMEs, institutions, and associations. By combining expertise with trusted insurer partnerships, we help you safeguard employees, boost morale, and create a culture of security.",
      bg: heroImg1,
    },
    {
      id: 2,
      title: "Scalable Group Insurance Solutions for Enterprises.",
      desc: "Our enterprise-grade insurance programs provide flexible coverage across health, life, and benefits for thousands of employees. Ensure compliance, optimize cost, and strengthen retention with corporate-focused group insurance.",
      bg: heroImg2,
    },
  ];

  return (
    <section className="relative text-white min-h-screen">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={slide.bg}
                alt={`Slide ${index}`}
                className="w-full h-full object-cover"
              />
              {/* Overlay only on LEFT HALF */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#113a5f]/90 to-transparent"></div>
            </div>

            {/* Content (only on left side) */}
            <div className="relative w-full max-w-[1280px] px-6 mx-auto flex items-center min-h-screen">
              <motion.div
                className="w-full md:w-1/2 space-y-6"
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                key={slide.title}
              >
                {/* Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl font-bold leading-snug">
                  {slide.title.split("insurance").map((part, i, arr) =>
                    i < arr.length - 1 ? (
                      <React.Fragment key={i}>
                        {part}
                        <span className="text-[#317dac]">insurance</span>
                      </React.Fragment>
                    ) : (
                      part
                    )
                  )}
                </h1>

                {/* Description */}
                <motion.p
                  className="text-gray-200 max-w-lg text-sm sm:text-base"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {slide.desc}
                </motion.p>

                {/* Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <button
                    className="bg-[#317dac] px-6 py-3 font-medium hover:bg-[#113a5f] transition text-sm sm:text-base"
                    style={{ borderRadius: "12px 12px 12px 0px" }}
                    onClick={() => dispatch(setScrollTarget("consultation"))}
                  >
                    {slide.id === 1
                      ? "Get Expert Consultation"
                      : "Request Corporate Quote"}
                  </button>
                </motion.div>

                {/* Features */}
                <motion.div
                  className="mt-6 flex flex-col sm:flex-row gap-4 text-sm text-gray-200"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                >
                  <div>
                    <span className="font-bold text-green-500">✔</span> Expert
                    advice from{" "}
                    <span className="font-semibold">professionals</span>
                  </div>
                  <div>
                    <span className="font-bold text-green-500">✔</span> Quick
                    claims with{" "}
                    <span className="font-semibold">24/7 support</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default GroupInBanner;
