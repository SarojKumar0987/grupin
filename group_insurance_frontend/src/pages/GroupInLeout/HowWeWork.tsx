import { FaFileSignature, FaPeopleArrows } from "react-icons/fa";
import { motion } from "framer-motion";
import { FaFileCircleCheck } from "react-icons/fa6";
import { MdConnectWithoutContact } from "react-icons/md";
import InsuranceProcess from "./InsuranceProcess";
import arrow1 from "../../images/logo/how-work-box-arrow-1.png";
import arrow2 from "../../images/logo/how-work-box-arrow-2.png";

const infoCards = [
  {
    icon: (
      <FaPeopleArrows className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Consultation",
    description:
      "We begin with a discovery session to understand your workforce, budget, and business goals. This helps us identify gaps and opportunities for maximum protection.",
  },
  {
    icon: (
      <FaFileSignature className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Proposal",
    description:
      "Our experts craft tailored insurance solutions using insights from top insurers. No cookie-cutter plans — only what fits your organization perfectly.",
  },
  {
    icon: (
      <FaFileCircleCheck className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Policy Issuance",
    description:
      "We onboard your employees smoothly with digital tools, HR-friendly support, and clear communication of benefits — ensuring everyone feels covered and cared for.",
  },
  {
    icon: (
      <MdConnectWithoutContact className="text-[#317dac] text-4xl group-hover:text-white transition-colors duration-500" />
    ),
    title: "Support Assistance",
    description:
      "Our relationship doesn’t end at onboarding. We provide end-to-end claims assistance, renewals, and proactive plan reviews — so your business and people are always future-ready.",
  },
];

const HowWeWork = () => (
  <div className="relative overflow-hidden">
    {/* Background with bottom curve */}
    <div className="absolute inset-0 z-[-1] bg-[#f2f4f7] [--c:200px] [mask:radial-gradient(70%_var(--c)_at_bottom,#0000_calc(100%-2px),#000)]" />
    <div className="w-full max-w-[1280px] mx-auto px-4 py-20 relative">
      <InsuranceProcess />
      <div className="flex flex-wrap justify-center gap-8 relative z-10">
        {infoCards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.08,
              rotate: [-1, 1, 0],
              transition: { duration: 0.4 },
            }}
            className={`relative group bg-white shadow-md w-72 min-h-[260px] p-8 flex flex-col items-start
            transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] cursor-pointer
            hover:bg-gradient-to-br hover:from-[#113a5f] hover:to-[#317dac] hover:text-white hover:shadow-2xl
            ${[1, 3].includes(idx) ? "mt-30" : "mb-30"}`}
            style={{ borderRadius: "30px 30px 30px 0px" }}
          >
            <div className="mb-6">{card.icon}</div>
            <h3 className="font-bold text-xl mb-2 group-hover:text-white text-[#113a5f]">
              {card.title}
            </h3>
            <p className="text-base text-[#3d4f5c] group-hover:text-white">
              {card.description}
            </p>

            {/* Number Badge */}
            <div
              className={`absolute ${
                [1, 3].includes(idx) ? "-top-6" : "-bottom-6"
              } left-1/2 -translate-x-1/2`}
            >
              <div className="w-12 h-12 rounded-full bg-[#317dac] text-white flex items-center justify-center text-lg font-bold shadow-md">
                {String(idx + 1).padStart(2, "0")}
              </div>
            </div>

            {/* Arrow BETWEEN cards */}
            {idx !== infoCards.length - 1 && (
              <div
                className={`absolute right-[10px] transform -translate-y-1/2 z-0 ${
                  [1, 3].includes(idx) ? "top-[-20%]" : "top-[125%]"
                }`}
              >
                <img
                  src={`${[1, 3].includes(idx) ? arrow2 : arrow1}`}
                  alt="arrow"
                  className="w-38 h-38"
                />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default HowWeWork;
