import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { HiOutlineDocumentCheck } from "react-icons/hi2";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { MdOutlineElectricBolt, MdSupportAgent } from "react-icons/md";
import whyChooseImg from "../../images/logo/why-choose-image.jpg";

const WhyChooseUs: React.FC = () => {
  const items = [
    {
      title: "500+ Businesses Served",
      icon: <HiOutlineDocumentCheck className="text-2xl" />,
    },
    {
      title: "1,00,000+ Lives Covered",
      icon: <FaRegMoneyBillAlt className="text-2xl" />,
    },
    {
      title: "20+ Leading Insurance Partners",
      icon: <MdOutlineElectricBolt className="text-2xl" />,
    },
    {
      title: "98% Claim Support Satisfaction",
      icon: <MdSupportAgent className="text-2xl" />,
    },
  ];

  return (
    <section className="py-12 bg-[#f9fafb]">
      <div className="container max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, rotateY: -90 }}
          whileInView={{ opacity: 1, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <p className="text-green-500 font-medium uppercase tracking-widest">
            Why Choose Us
          </p>
          {/* <h2 className="mt-3 text-[#113a5f] text-2xl sm:text-4xl md:text-4xl font-light leading-snug">
            Empowering Organizations with{" "}
            <span className="font-bold">
              Smarter Insurance & Lasting Trust.
            </span>{" "}
          </h2> */}
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#113a5f]">
            Empowering Organizations with Smarter Insurance & Lasting Trust.
          </h2>
          <p className="mt-5 text-[#113a5f] text-base sm:text-lg leading-relaxed">
            We’re more than just an insurance broker — we’re your strategic
            partner in safeguarding people, strengthening businesses, and
            simplifying employee benefits. With trusted expertise, leading
            insurer partnerships, and cutting-edge digital support, we deliver
            solutions that make organizations future-ready.
          </p>

          {/* Features Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[#317dac] hover:bg-[#113a5f] text-white rounded-full shadow-lg">
                  {item.icon}
                </div>
                <span className="font-medium text-green-950">{item.title}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Link
              to="/contact-us"
              className="inline-block mt-8 px-6 py-3 bg-[#317dac] text-white font-medium shadow hover:bg-[#113a5f] transition"
              style={{ borderRadius: "12px 12px 12px 0px" }}
            >
              Contact Now
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, rotate: 15, scale: 0.8 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          {/* Decorative Shape */}
          <div className="absolute top-6 right-6 w-full h-full bg-[#113a5f] rounded-xl -z-10"></div>
          <img
            src={whyChooseImg}
            alt="Why choose us"
            className="relative rounded-xl shadow-lg w-full max-w-md md:max-w-full"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
