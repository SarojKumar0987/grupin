import React, { useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import GroupInBanner from "../../pages/GroupInLeout/GroupInBanner";
import Testimonials from "../../pages/GroupInLeout/Testimonials";
import FAQAccordion from "../../pages/GroupInLeout/FAQAccordion";
import InsuranceOverview from "../../pages/GroupInLeout/InsuranceOverview";
import WhyChoose from "../../pages/GroupInLeout/WhyChoose";
import TrustedExpertise from "../../pages/GroupInLeout/TrustedExpertise";
import HowWeWork from "../../pages/GroupInLeout/HowWeWork";
import PartnersSlider from "../../pages/GroupInLeout/PartnersSlider";
import InsurancePlan from "../../pages/GroupInLeout/InsurancePlane";
import GetQuotesBanner from "../../pages/GroupInLeout/GetQuotesBanner";
import ExpertConsultation from "../../pages/GroupInLeout/ExpertConsultation";
import MetaTags from "../common/MetaTags";
import { RootState } from "../../store/storeRout";
import { setScrollTarget } from "../../store/slices/Auth/scrollSlice";

const GroupInSestion: React.FC = () => {
  const consultationRef = useRef<HTMLDivElement | null>(null);
  const faqRef = useRef<HTMLDivElement | null>(null);

  const { target } = useSelector((state: RootState) => state.scroll);
  const dispatch = useDispatch();

  useEffect(() => {
    if (target === "consultation") {
      let headerOffset = 70;
      if (window.innerWidth <= 480) headerOffset = 20;
      else if (window.innerWidth <= 768) headerOffset = 60;

      const element = consultationRef.current;
      if (element) {
        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        // reset target after scrolling
        dispatch(setScrollTarget(null));
      }
    } else if (target === "faq") {
      let headerOffset = 70;
      if (window.innerWidth <= 480) headerOffset = 20;
      else if (window.innerWidth <= 768) headerOffset = 60;

      const element = faqRef.current;
      if (element) {
        const elementPosition =
          element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        // reset target after scrolling
        dispatch(setScrollTarget(null));
      }
    }
  }, [target, dispatch]);

  return (
    <>
      <MetaTags
        title="Group Health & Life Insurance Experts in India | Corporate & SME Insurance Consultants | Grupin"
        description="Get expert group insurance consultation for corporates, SMEs, and associations. Grupin offers customized health, life, and accident coverage backed by India’s top insurers. Fast claims, secure support, and 100% compliance."
        keywords="group health insurance India, corporate insurance consultants, SME insurance plans, employee benefits India, group life insurance, accident insurance, affinity plans, wellness programs, corporate insurance advisor, workforce protection solutions"
        ogTitle="Group Health & Life Insurance Experts in India | Grupin"
        ogDescription="India’s trusted insurance consultants for corporates, SMEs, and associations. Get tailored health, life, and accident coverage solutions."
        ogImage="https://grupin.in/images/og-image.jpg"
        ogUrl="https://grupin.in/"
        twitterTitle="Group Health & Life Insurance Experts | Grupin"
        twitterDescription="Tailored group insurance plans for corporates, SMEs, and associations in India."
      />

      <div>
        <GroupInBanner />
        <div ref={consultationRef}>
          <ExpertConsultation />
        </div>
        <InsuranceOverview />
        <TrustedExpertise />
        <WhyChoose />
        <HowWeWork />
        <div ref={faqRef}>
          <FAQAccordion />
        </div>
        <InsurancePlan />
        <Testimonials />
        <GetQuotesBanner />
        <PartnersSlider />
      </div>
    </>
  );
};

export default GroupInSestion;
