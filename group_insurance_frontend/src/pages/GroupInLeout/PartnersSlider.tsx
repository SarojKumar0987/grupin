import React from "react";
import Slider from "react-slick";
import img1 from "../../images/logo/hdfc-ergo.png";
import img2 from "../../images/logo/bajaj.png";
import img3 from "../../images/logo/icici-lombard.png";
import img4 from "../../images/logo/lic.png";
import img5 from "../../images/logo/tata-aig.png";

const logos = [
  {
    src: img1,
    alt: "HDFC Ergo",
  },
  {
    src: img2,
    alt: "Yes Bank",
  },
  {
    src: img3,
    alt: "RuPay",
  },
  {
    src: img4,
    alt: "Experian",
  },
  {
    src: img5,
    alt: "Aetna",
  },
];

const PartnersSlider: React.FC = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // mobile small
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-white py-12">
      <div className="w-full max-w-[1280px] mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-green-500 font-semibold tracking-wide uppercase mb-3">
            Associated Insurers
          </p>
          {/* <h2 className="text-xl text-[#113a5f] md:text-2xl lg:text-5xl font-bold mb-4 leading-snug">
            Partnered with India’s Leading Insurance Companies <br />
            for Reliable Coverage
          </h2> */}
          <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#113a5f]">
            Partnered with India’s Leading Insurance Companies for Reliable
            Coverage
          </h2>

          <p className="text-base md:text-lg text-[#113a5f] max-w-5xl mx-auto">
            We collaborate with top-rated insurance providers to offer
            corporates, SMEs, institutions, and associations the best group
            health insurance, group life insurance, employee accident coverage,
            and corporate benefits solutions. Our strong insurer network ensures
            competitive pricing, comprehensive coverage, and fast claims
            support.
          </p>
        </div>

        {/* Slider */}
        <Slider {...settings}>
          {logos.map((logo, idx) => (
            <div key={idx} className="px-2">
              <div className="border rounded-lg flex items-center justify-center bg-white h-24 md:h-28 shadow-sm">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="w-full h-full max-w-[80%] max-h-[80%] object-contain"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default PartnersSlider;
