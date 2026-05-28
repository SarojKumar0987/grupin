import React from "react";
import { motion } from "framer-motion";
import arrow from "../../images/logo/arrow-cta-btn.png";

interface BouncingArrowProps {
  direction?: "x" | "y"; // kis axis pe move karna hai
  distance?: number; // kitna aage piche jaye
  speed?: number; // ek cycle ka time (seconds)
  className?: string;
}

const BouncingArrow: React.FC<BouncingArrowProps> = ({
  direction = "x",
  distance = 10,
  speed = 1.5,
  className = "",
}) => {
  return (
    <motion.img
      src={arrow}
      alt="Arrow"
      className={`w-40 h-40 ${className}`}
      animate={{
        [direction]: [0, distance, 0, -distance, 0],
      }}
      transition={{
        duration: speed,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

export default BouncingArrow;
