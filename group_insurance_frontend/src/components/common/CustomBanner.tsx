import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

interface Breadcrumb {
  label: string;
  path?: string;
}

interface CustomBannerProps {
  title: string;
  backgroundImage: string;
  breadcrumbs: Breadcrumb[];
}

const CustomBanner: React.FC<CustomBannerProps> = ({
  title,
  backgroundImage,
  breadcrumbs,
}) => {
  return (
    <section className="relative w-full">
      {/* Background Image */}
      <div className="relative h-[250px] md:h-[350px] lg:h-[450px] w-full">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#113a5f]/70"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 lg:px-24">
          <div className="max-w-[1280px] mx-auto w-full">
            {/* Title with animation */}
            <motion.h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {title}
            </motion.h1>

            {/* Breadcrumbs */}
            <motion.nav
              className="mt-3 flex items-center gap-2 text-white text-sm md:text-base"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
              {breadcrumbs.map((item, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className="text-green-400">●</span>}
                  {item.path ? (
                    <Link
                      to={item.path}
                      className="hover:underline cursor-pointer"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </React.Fragment>
              ))}
            </motion.nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomBanner;
