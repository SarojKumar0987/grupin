import React from "react";
import CustomBanner from "../../components/common/CustomBanner";
import HowWeWork from "./HowWeWork";
import InsurancePlan from "./InsurancePlane";
import TrustedExpertise from "./TrustedExpertise";
import bg_img from "../../images/logo/page-header-bg2.jpg";
import MetaTags from "../../components/common/MetaTags";

interface Breadcrumb {
  label: string;
  path?: string;
}

interface ServicesProps {
  title: string;
  breadcrumbs: Breadcrumb[];
}

const Services: React.FC<ServicesProps> = ({ title, breadcrumbs }) => {
  return (
    <>
      {/* ✅ SEO Meta Tags Section */}
      <MetaTags
        title="Corporate Group Insurance Solutions – Health, Life & Accident Plans"
        description="Discover customized insurance plans for your workforce — health, life, accident, and wellness programs tailored for corporates, SMEs, and associations."
        keywords="group health plans, employee insurance, SME insurance India"
        ogTitle="Corporate Group Insurance Solutions – Grupin"
        ogDescription="Grupin offers expert corporate insurance plans — health, life, accident, and wellness benefits for companies and SMEs across India."
        ogImage="https://grupin.in/images/og-image.jpg"
        ogUrl="https://grupin.in/services"
        twitterTitle="Corporate Group Insurance Solutions – Grupin"
        twitterDescription="Explore customized insurance plans for corporates, SMEs, and associations. Grupin provides complete workforce protection."
      />

      {/* ✅ Page UI */}
      <div className="mb-10">
        <CustomBanner
          title={title}
          backgroundImage={bg_img}
          breadcrumbs={breadcrumbs}
        />
        <div>
          <TrustedExpertise />
          <HowWeWork />
          <InsurancePlan />
        </div>
      </div>
    </>
  );
};

export default Services;
