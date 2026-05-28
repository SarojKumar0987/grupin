// import { FaClock, FaHandshake, FaUsers, FaFileAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { FaPeopleGroup } from "react-icons/fa6";
import { MdHealthAndSafety } from "react-icons/md";
import { FaBuildingShield } from "react-icons/fa6";
import { FaPeopleRoof } from "react-icons/fa6";
import { IoPeopleCircleSharp } from "react-icons/io5";
import { RiFileEditFill } from "react-icons/ri";

const infoCards = [
  {
    icon: (
      <MdHealthAndSafety className="text-[#317dac] text-4xl transition-colors duration-500 group-hover:text-white" />
    ),
    title: "Affinity Health Insurance",
    description:
      "Customized group health insurance plans designed for association members with exclusive benefits and discounts.",
  },
  {
    icon: (
      <FaPeopleGroup className="text-[#317dac] text-4xl transition-colors duration-500 group-hover:text-white" />
    ),
    title: "Group Life Insurance",
    description:
      "Protect your employees or members with financial security through term or whole life group insurance policies.",
  },
  {
    icon: (
      <FaBuildingShield className="text-[#317dac] text-4xl transition-colors duration-500 group-hover:text-white" />
    ),
    title: "SME Corporate Plans",
    description:
      "Affordable, scalable insurance solutions for small and medium enterprises to cover health, life, and accidents.",
  },
  {
    icon: (
      <FaPeopleRoof className="text-[#317dac] text-4xl transition-colors duration-500 group-hover:text-white" />
    ),
    title: "Institutional Staff Plans",
    description:
      "Group insurance coverage designed for faculty and staff in schools, colleges, and institutions.",
  },
  {
    icon: (
      <IoPeopleCircleSharp className="text-[#317dac] text-4xl transition-colors duration-500 group-hover:text-white" />
    ),
    title: "Association / Union Coverage",
    description:
      "Exclusive plans for unions, professional associations, and clubs offering tailored benefits to members.",
  },
  {
    icon: (
      <RiFileEditFill className="text-[#317dac] text-4xl transition-colors duration-500 group-hover:text-white" />
    ),
    title: "Customizable Add-Ons",
    description:
      "Enhance your plan with wellness programs, critical illness cover, or additional benefits.",
  },
];

const InsurancePlan = () => (
  <div className="relative overflow-hidden">
    {/* Background with bottom curve */}
    <div
      className="absolute inset-0 z-[-1] bg-[#f2f4f7] [--c:160px] 
      [-webkit-mask:radial-gradient(70%_var(--c)_at_bottom,#0000_calc(100%-2px),#000)] 
      [mask:radial-gradient(70%_var(--c)_at_bottom,#0000_calc(100%-2px),#000)]"
    />

    <div className="w-full max-w-[1280px] mx-auto px-4 py-20">
      {/* Section Heading */}
      <motion.div
        className="text-center mb-12 flex flex-col items-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p className="text-green-500 font-semibold tracking-wide uppercase mb-3">
          Affinity Plans
        </p>
        {/* <h1 className="font-bold text-4xl mb-3 text-[#113a5f]">
          Exclusive Insurance Plans for Associations, Clubs & Corporate Groups
        </h1> */}
        <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#113a5f]">
          Expert Advice That Protects Your Workforce.
        </h2>
        <p className="text-lg text-[#3d4f5c] max-w-3xl">
          We offer tailored group insurance solutions for associations, unions,
          clubs, and corporate organizations. Our affinity health insurance,
          group life coverage, and corporate benefit plans provide flexible,
          cost-effective, and comprehensive protection for all members and
          employees.
        </p>
      </motion.div>

      {/* Info Cards */}
      <div className="flex flex-wrap justify-center gap-8">
        {infoCards.map((card, idx) => (
          <motion.div
            key={idx}
            className="group bg-white shadow-md w-80 min-h-[240px] p-8 flex flex-col items-start
                       transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] transform
                       hover:-translate-y-3 hover:scale-105
                       hover:bg-gradient-to-br hover:from-[#113a5f] hover:to-[#317dac]
                       hover:text-white hover:shadow-2xl cursor-pointer"
            style={{ borderRadius: "30px 30px 30px 0px" }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">{card.icon}</div>
            <h3 className="font-bold text-xl mb-2 transition-colors duration-500 group-hover:text-white text-[#113a5f]">
              {card.title}
            </h3>
            <p className="text-base text-[#3d4f5c] transition-colors duration-500 group-hover:text-white">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default InsurancePlan;
