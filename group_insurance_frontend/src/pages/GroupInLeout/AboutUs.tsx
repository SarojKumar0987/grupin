import React from "react";
import MissionVisionSection from "./MissionVisionSection";
import CustomBanner from "../../components/common/CustomBanner";
import InsuranceOverview from "./InsuranceOverview";
import WhyChooseUs from "./WhyChoose";
import GetQuotesBanner from "./GetQuotesBanner";
import PartnersSlider from "./PartnersSlider";
import bg_img from "../../images/logo/page-header-bg2.jpg";
import MetaTags from "../../components/common/MetaTags";

const AboutUs: React.FC = () => {
  return (
    <>
      {/* ✅ SEO Meta Tags Section */}
      <MetaTags
        title="About Grupin – Leading Group Insurance Advisors in India"
        description="Learn about Grupin’s 10+ years of expertise delivering tailored group health, life, and accident insurance solutions for businesses across India."
        keywords="group insurance advisor, insurance consultant India, employee benefits provider"
        ogTitle="About Grupin – Trusted Group Insurance Experts"
        ogDescription="Discover how Grupin has been helping Indian businesses with comprehensive group health, life, and accident insurance for over a decade."
        ogImage="https://grupin.in/images/og-image.jpg"
        ogUrl="https://grupin.in/about-us"
        twitterTitle="About Grupin – India's Leading Group Insurance Consultants"
        twitterDescription="Learn how Grupin delivers expert insurance solutions for corporates, SMEs, and associations across India."
      />

      {/* ✅ Page Content */}
      <div>
        <CustomBanner
          title="About Us"
          backgroundImage={bg_img}
          breadcrumbs={[
            { label: "Home", path: "/" },
            { label: "About Us", path: "/about-us" },
          ]}
        />
        <InsuranceOverview />
        <MissionVisionSection />
        <WhyChooseUs />
        <GetQuotesBanner />
        <PartnersSlider />
      </div>
    </>
  );
};

export default AboutUs;
