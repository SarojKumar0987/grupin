import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { FaUserCircle } from "react-icons/fa";

const testimonials = [
  {
    name: "Amit Verma",
    role: "Corporate HR Lead",
    text: `Our corporate insurance program was simplified with Grupin.in. The process was smooth, claims were settled quickly, and employees now feel fully protected and valued. It has truly brought peace of mind to both management and staff.`,
    logo: <FaUserCircle className="w-9 h-9 sm:w-10 sm:h-10 rounded-full" />,
  },
  {
    name: "Neha Sharma",
    role: "SME Owner",
    text: `Affordable SME insurance solutions with expert guidance from Grupin.in made our journey easy. Onboarding was seamless, support was always available, and we felt confident knowing our business is in safe hands.`,
    logo: <FaUserCircle className="w-9 h-9 sm:w-10 sm:h-10 rounded-full" />,
  },
  {
    name: "Rakesh Iyer",
    role: "Institution Administrator",
    text: `Our educational staff is now fully covered with comprehensive health and life insurance plans through Grupin.in. The support team was professional, timely, and always ready to help. It has created a strong sense of security for our institution.`,
    logo: <FaUserCircle className="w-9 h-9 sm:w-10 sm:h-10 rounded-full" />,
  },
  {
    name: "Pooja Mehta",
    role: "Association President",
    text: `With Grupin.in, we received custom affinity plans that perfectly suited our members. The benefits were excellent, communication was clear, and it gave everyone real peace of mind. A truly reliable partner in safeguarding our community.`,
    logo: <FaUserCircle className="w-9 h-9 sm:w-10 sm:h-10 rounded-full" />,
  },
];

const Arrow = ({
  onClick,
  direction,
}: {
  onClick?: () => void;
  direction: "left" | "right";
}) => (
  <button
    onClick={onClick}
    className={`absolute -top-10 md:-top-13 lg:-top-18 sm:-top-12 left-1/2 transform ${
      direction === "right" ? "translate-x-12" : "-translate-x-12"
    } bg-white p-2 md:p-3 rounded-full shadow-md hover:bg-gray-100 z-10`}
  >
    {direction === "right" ? (
      <FaChevronRight className="text-[#113a5f] w-5 h-5 md:w-6 md:h-6" />
    ) : (
      <FaChevronLeft className="text-[#113a5f] w-5 h-5 md:w-6 md:h-6" />
    )}
  </button>
);

const Testimonials: React.FC = () => {
  const navigate = useNavigate();
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <Arrow direction="right" />,
    prevArrow: <Arrow direction="left" />,
    appendDots: (dots: React.ReactNode) => (
      <div style={{ bottom: "-20px" }}>
        <ul className="flex justify-center space-x-2">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-2.5 h-2.5 md:w-3 md:h-3 bg-gray-300 rounded-full hover:bg-[#113a5f]" />
    ),
  };

  return (
    <section className="bg-gray-50 py-12 md:py-16 lg:px-20">
      {/* grid-cols-1 on mobile, grid-cols-2 on md+ */}
      <div className="max-w-[1280px] px-4 mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, rotateY: -90 }}
          whileInView={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <p className="text-green-500 font-semibold tracking-wide uppercase mb-3">
            Testimonials
          </p>
          {/* <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Real stories, real trust hear <br />
            from our <span className="text-black">satisfied clients</span>
          </h2> */}
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#113a5f]">
            Real stories, real trust hear satisfied clients
          </h2>
          <p className="text-gray-600 mb-8 text-sm sm:text-base leading-relaxed">
            We take pride in the trust our clients place in us. Through
            real-life stories and testimonials, hear how our comprehensive
            insurance solutions have made a positive impact on their lives.
          </p>
          <button
            className="bg-[#317dac] text-white px-5 sm:px-6 py-2.5 sm:py-3 font-semibold hover:bg-[#113a5f] transition text-sm sm:text-base"
            style={{ borderRadius: "12px 12px 12px 0px" }}
            onClick={() => {navigate("/contact-us")} }
          >
            Contact Now
          </button>
        </motion.div>

        {/* Right Testimonial Slider */}
        <motion.div
          initial={{ opacity: 0, rotateX: -90 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="relative min-h-[350px] sm:min-h-[400px] md:min-h-[500px] bg-[#113a5f] px-4 md:px-8 flex items-center justify-center rounded-[30px_30px_30px_0px] max-w-lg w-full mx-auto overflow-visible"
        >
          <Slider {...settings} className="w-full max-w-xl -mx-4 sm:-mx-6">
            {testimonials.map((t, index) => (
              <div key={index} className="flex justify-center">
                <motion.div
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.7 }}
                  className="relative w-full"
                >
                  {/* Shadow Layers */}
                  <div className="absolute -bottom-2 left-2 right-2 h-full bg-white rounded-[30px_0px_30px_0px] shadow-md"></div>
                  <div className="absolute -bottom-4 left-4 right-4 h-full bg-white rounded-[30px_0px_30px_0px] shadow-sm"></div>

                  {/* Main Card */}
                  <div className="relative bg-white p-6 sm:p-8 min-h-[220px] sm:min-h-[260px] flex flex-col justify-between rounded-[30px_0px_30px_0px] shadow-lg max-w-xl">
                    <p className="text-gray-700 italic mb-6 leading-relaxed text-sm sm:text-base">
                      {t.text}
                    </p>
                    <div className="flex items-center gap-3">
                      {/* <img
                        src={t.logo}
                        alt={t.name}
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full"
                      /> */}
                      {t.logo}
                      <div>
                        <h4 className="font-bold text-[#113a5f] text-sm sm:text-base">
                          {t.name}
                        </h4>
                        <p className="text-gray-500 text-xs sm:text-sm">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
