import React from "react";
import { motion } from "framer-motion";

interface InfoCardProps {
  icon: React.ReactNode;
  bgColor?: string;
  title: string;
  className?: string;
}

const CustomInfoCard: React.FC<InfoCardProps> = ({
  icon,
  bgColor = "bg-green-700",
  title,
  className = "",
}) => {
  return (
    <motion.div
      className={`absolute flex items-center whitespace-nowrap rounded-lg p-4 bg-white shadow-md w-fit ${className}`}
      animate={{ x: [0, 50, 0, -50, 0] }} // aage-piche
      transition={{
        duration: 6, // ek cycle ka time
        repeat: Infinity, // hamesha repeat karega
        ease: "easeInOut",
      }}
    >
      {/* Icon */}
      <div
        className={`flex items-center justify-center w-10 h-10 rounded-full ${bgColor}`}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="ml-4">
        <h3 className="text-green-950 text-lg font-semibold capitalize">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

export default CustomInfoCard;
