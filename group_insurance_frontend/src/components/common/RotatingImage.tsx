import React from "react";

const RotatingImage: React.FC = () => {
  return (
    <div className="w-32 h-32">
      <img
        src="https://demo.awaikenthemes.com/levis/wp-content/uploads/2024/10/cta-contact-circle.svg"
        alt="Rotating Circle"
        className="w-full h-full animate-spin-slow"
      />
    </div>
  );
};

export default RotatingImage;
