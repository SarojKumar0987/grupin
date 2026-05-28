import { useState, useRef, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  {
    question: "What is group health insurance?",
    answer:
      "A policy designed to cover a group of employees or members, providing comprehensive medical benefits, hospitalization, and wellness programs at an affordable collective rate.",
  },
  {
    question: "How do affinity plans work?",
    answer:
      "Affinity plans are customized insurance solutions for associations, unions, clubs, or professional networks, offering flexible coverage and exclusive benefits to members.",
  },
  {
    question: "Can SMEs customize coverage?",
    answer:
      "Yes, SMEs can tailor group insurance policies for health, life, accident, and employee benefits to match budget and workforce needs.",
  },
  {
    question: "How long does the claim process take?",
    answer:
      "Our streamlined claim process ensures quick approvals and settlements, typically within [X] business days depending on the insurance provider.",
  },
  {
    question: "What employee benefits are included?",
    answer:
      "Health, life, and accident coverage, wellness programs, preventive care, and optional add-ons like critical illness and corporate perks are included depending on the plan.",
  },
  {
    question: "How do I get a customized quote?",
    answer:
      "Submit your organization’s details through our consultation form, and our experts will provide a tailored group insurance proposal quickly.",
  },
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
      {/* Left Column */}
      <div className="col-span-1">
        <p className="text-xs sm:text-sm font-semibold text-green-500 uppercase mb-2">
          FAQS
        </p>
        {/* <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#113a5f] mb-4 leading-snug">
          Have Questions?{" "}
          <span className="font-extrabold">We Have Answers.</span>
        </h2> */}
        <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#113a5f]">
          Have Questions? We Have Answers.
        </h2>
        <p className="text-gray-600 text-sm sm:text-base mb-6">
          We understand that navigating group insurance, employee benefits, and
          corporate coverage can be complex. Our FAQ section provides clear
          answers to common queries for corporates, SMEs, institutions, and
          associations, helping you make informed decisions.
        </p>

        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <span className="text-green-600 text-lg sm:text-xl">✅</span>
            <div>
              <p className="font-semibold text-[#004F4C] text-sm sm:text-base">
                20+ Years of Experience
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                In the new era of technology we look in the future with
                certainty and pride, that's why so.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-green-600 text-lg sm:text-xl">✅</span>
            <div>
              <p className="font-semibold text-[#004F4C] text-sm sm:text-base">
                24/7 Support Available
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                In the new era of technology we look in the future with
                certainty and pride, that's why so.
              </p>
            </div>
          </div>
        </div>
        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link
            to="/contact-us"
            className="inline-block mt-8 px-6 py-3 bg-[#317dac] text-white font-medium shadow hover:bg-[#113a5f] transition"
            style={{ borderRadius: "12px 12px 12px 0px" }}
          >
            Contact Now
          </Link>
        </motion.div>
      </div>

      {/* Right Column */}
      <div className="col-span-1 space-y-2">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <AccordionItem
              key={index}
              index={index}
              isOpen={isOpen}
              question={faq.question}
              answer={faq.answer}
              onClick={() => toggleOpen(index)}
            />
          );
        })}
      </div>
    </div>
  );
};

type AccordionItemProps = {
  index: number;
  isOpen: boolean;
  question: string;
  answer: string;
  onClick: () => void;
};

const AccordionItem = ({
  index,
  isOpen,
  question,
  answer,
  onClick,
}: AccordionItemProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300">
      <button
        onClick={onClick}
        className={`w-full flex justify-between items-center px-4 sm:px-6 py-4 sm:py-5 text-left text-sm sm:text-base font-semibold transition-colors duration-300 focus:outline-none ${
          isOpen ? "bg-[#113a5f] text-white" : "bg-white text-[#113a5f]"
        }`}
      >
        <span className="pr-4">
          {index + 1}. {question}
        </span>
        <div
          className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border transition-all ${
            isOpen
              ? "rotate-180 border-white text-white"
              : "border-[#113a5f] text-[#113a5f]"
          }`}
        >
          <FaChevronDown size={14} />
        </div>
      </button>
      <div
        ref={contentRef}
        className="transition-all duration-500 ease-in-out overflow-hidden bg-white"
        style={{ height }}
      >
        <div className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800">
          {answer}
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;
