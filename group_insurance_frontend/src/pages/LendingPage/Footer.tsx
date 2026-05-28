import React from "react";
import { motion, Variants } from "framer-motion";
import { FaFacebook } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";
import { IoLogoLinkedin } from "react-icons/io5";
import antpay_logo from "/images/logo/antworkslogo.png";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const socialHover = {
  scale: 1.15,
  backgroundColor: "#2563eb",
  transition: { duration: 0.3 },
};

const linkHover = {
  color: "#2563eb",
  transition: { duration: 0.3 },
};

const Footer: React.FC = () => {

  return (
    <footer className="relative text-white pt-16 pb-8 px-4 bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: `url(${'https://media.istockphoto.com/id/963121676/photo/insurance-concept.jpg?s=612x612&w=0&k=20&c=PP-P2G40I_CPsFJ3tVvvz_GsVr1mES69u4uUOfCLWHU='})`,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-80"></div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-sm"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo & About */}
        <motion.div variants={itemVariants}>
          <div className="text-lg font-semibold mb-4">
            <img
              src={antpay_logo}
              alt="Antworks Money Logo"
              className="h-12 md:h-14"
            />
          </div>
          <p className="text-gray-300 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            suscipit, erat eu tristique fermentum, justo felis luctus est, eget
            ullamcorper lectus enim at mauris. Aenean vel turpis sit amet augue
            elementum ultricies. Integer pharetra, augue vitae sodales
            condimentum, nisl arcu tempus erat, a semper elit odio vitae risus.
            Fusce tincidunt, ligula non posuere malesuada, elit orci dapibus
            turpis, et ullamcorper sem sem vel est.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-5 mt-6">
            {[
              {
                icon: <FaFacebook />,
                label: "Facebook",
                link: "https://www.facebook.com/antworksmoney",
              },
              {
                icon: <AiFillTwitterCircle size={22} />,
                label: "Twitter",
                link: "https://twitter.com/AntworksMoney",
              },
              {
                icon: <IoLogoLinkedin />,
                label: "LinkedIn",
                link: "https://www.linkedin.com/company/antworks-money-llp",
              },
            ].map(({ icon, label, link }) => (
              <motion.a
                key={label}
                href={link}
                aria-label={label}
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer text-white text-lg"
                whileHover={socialHover}
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Links */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold mb-6">Group Insurance</h3>
          <ul className="space-y-3 text-gray-300">
            {[
              { label: "About Us", to: "#" },
              { label: "Privacy Policy", to: "#" },
              { label: "Terms & Conditions", to: "#" },
              { label: "Claim Process", to: "#" },
              { label: "Contact Us", to: "#" },
            ].map(({ label, to }) => (
              <li key={label}>
                <motion.div whileHover={linkHover}>
                  <a
                    href={to}
                    className="hover:underline cursor-pointer text-gray-300"
                  >
                    {label}
                  </a>
                </motion.div>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Address */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-semibold mb-6">ADDRESS</h3>
          <p className="text-gray-300 leading-relaxed">
            <strong>
              Antworks Financial Buddy Technologies Private Limited
            </strong>
            <br />
            <br />
            <strong>Registered office:</strong> UL-03, Eros EF3 Mall, Sector-20
            A, Mathura Road, Faridabad, 121001, Haryana
            <br />
            <strong>Corporate Address:</strong> B-3, 326, Spaze I-Tech Park,
            Sector 49, Gurgaon, Haryana
            <br />
            <strong>Ask Anything Here:</strong>{" "}
            <a
              href="mailto:support@antworksmoney.com"
              className="underline hover:text-blue-400"
            >
              support@antworksmoney.com
            </a>
          </p>
        </motion.div>
      </motion.div>

      {/* Bottom Copyright */}
      <motion.div
        className="relative z-10 mt-16 text-center text-gray-400 text-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
      >
        Copyrights © 2017 - 2025 All Rights Reserved.
      </motion.div>
    </footer>
  );
};

export default Footer;
