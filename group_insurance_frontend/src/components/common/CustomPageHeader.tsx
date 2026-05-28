// src/components/ui/PageHeader.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import Breadcrumb from "../ui/Breadcrumb/Breadcrumb";
import CustomButton from "../ui/button/CustomButton";

interface PageHeaderProps {
  pageName: string;
  backRoute: string;
  backLabel?: string;
}

const CustomPageHeader: React.FC<PageHeaderProps> = ({
  pageName,
  backRoute,
  backLabel = "Back To List",
}) => {
  const navigate = useNavigate();

  return (
    <>
      <Breadcrumb pageName={pageName} />
      <div className="flex justify-end">
        <CustomButton
          name={backLabel}
          icons={<IoArrowBack />}
          onClick={() => navigate(backRoute)}
        />
      </div>
    </>
  );
};

export default CustomPageHeader;
