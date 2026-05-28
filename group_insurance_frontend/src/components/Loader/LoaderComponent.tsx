import React from "react";
import { IconType } from "react-icons";

interface LoadingProps {
  icon?: IconType;       // optional icon component
  text?: string;         // optional text
  size?: number;         // icon size in px
  color?: string;        // Tailwind color class for icon
}

const Loading: React.FC<LoadingProps> = ({
  icon: Icon,
  text = "Loading...",
  size = 40,
  color = "text-blue-500",
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-white/30 dark:bg-gray-900/30">
      <div className="flex flex-col items-center">
        {Icon && (
          <Icon
            className={`animate-spin ${color}`}
            style={{ width: size, height: size }}
          />
        )}
        {text && (
          <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-200 animate-pulse text-center">
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default Loading;
