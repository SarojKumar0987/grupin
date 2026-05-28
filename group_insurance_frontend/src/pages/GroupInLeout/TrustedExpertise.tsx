import { motion } from "framer-motion";
import { GiHealing } from "react-icons/gi";
import { MdHealthAndSafety } from "react-icons/md";
import {
  FaPeopleGroup,
  FaFileContract,
  FaBuildingShield,
  FaPersonFallingBurst,
} from "react-icons/fa6";

const infoCards = [
  {
    icon: (
      <MdHealthAndSafety className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Group Health Insurance",
    description:
      "Protect employees and their families with complete medical coverage, including hospitalization, outpatient care, maternity benefits, and wellness programs.",
  },
  {
    icon: (
      <FaPeopleGroup className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Group Life Insurance",
    description:
      "Provide long-term financial security to your employees’ families with affordable group term and life cover solutions.",
  },
  {
    icon: (
      <FaPersonFallingBurst className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Employee Accident Insurance",
    description:
      "Ensure financial stability in case of accidents with coverage for disability, hospitalization, and critical illnesses.",
  },
  {
    icon: (
      <FaFileContract className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Affinity Plans",
    description:
      "Exclusive, value-driven plans for associations, trade bodies, and member groups, offering flexible coverage and added perks.",
  },
  {
    icon: (
      <FaBuildingShield className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Custom Corporate Plans",
    description:
      "Modular solutions tailored for corporates, SMEs, and institutions — built to align with HR strategies and budgets.",
  },
  {
    icon: (
      <GiHealing className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Wellness & Employee Benefits",
    description:
      "Beyond insurance — engage employees with preventive health checks, fitness programs, and workplace wellness initiatives.",
  },
];

const TrustedExpertise = () => (
  <div className="relative overflow-hidden">
    {/* Background with carved bottom */}
    <div className="absolute inset-0 z-[-1] bg-gray-100 [--c:150px] [mask:radial-gradient(100%_var(--c)_at_bottom,#0000_calc(100%-2px),#000)]" />

    <div className="w-full max-w-[1280px] mx-auto px-4 py-20">
      {/* Section Heading */}
      <div className="text-center mb-12 flex flex-col items-center">
        {/* <h1 className="font-bold text-4xl mb-3 text-[#113a5f]">
          Smart Insurance. Stronger Workforce. Scalable Business Solutions
        </h1> */}
        <p className="text-green-500 font-semibold tracking-wide uppercase">
          Our Services
        </p>
        <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#113a5f]">
          Smart Insurance. Stronger Workforce. Scalable Business Solutions
        </h2>
        <p className="text-lg text-[#3d4f5c] max-w-3xl">
          Every organization is unique — so are its workforce protection needs.
          From employee health and life insurance to accident, affinity, and
          wellness programs, our comprehensive solutions are designed to boost
          employee satisfaction, improve retention, and safeguard your business
          against future risks.
        </p>
      </div>

      {/* Info Cards with Motion */}
      <div className="flex flex-wrap justify-center gap-8">
        {infoCards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            whileHover={{
              scale: 1.08,
              rotate: [-1, 1, 0],
              transition: { duration: 0.4 },
            }}
            className="group relative bg-white shadow-md w-80 min-h-[240px] p-8 flex flex-col items-start
                       transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer overflow-hidden"
            style={{ borderRadius: "30px 30px 30px 0px" }}
          >
            {/* Hover water ripple effect */}
            <span className="absolute inset-0 bg-gradient-to-br from-[#113a5f] to-[#317dac] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[30px_30px_30px_0px]" />

            <div className="relative z-10 mb-6">{card.icon}</div>
            <h3 className="relative z-10 font-bold text-xl mb-2 transition-colors duration-500 group-hover:text-white">
              {card.title}
            </h3>
            <p className="relative z-10 text-gray-700 text-base transition-colors duration-500 group-hover:text-white">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default TrustedExpertise;
