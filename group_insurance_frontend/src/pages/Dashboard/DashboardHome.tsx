import React from "react";
import groupin_logo from "../../images/logo/group_ins_logo.png"; // adjust logo path

const DashboardHome: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header with Logo */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <img src={groupin_logo} alt="Group Insurance Logo" className="h-12 w-12" />
        <h1 className="text-2xl font-bold text-[#05395c]">Group Insurance Portal</h1>
      </div>

      {/* Welcome Message */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Welcome to Your Dashboard 🎉
        </h2>
        <p className="text-gray-600 leading-relaxed">
          This is your <span className="font-semibold">Group Insurance</span> dashboard.  
          Here you can explore and manage your policies, track benefits, and stay updated 
          with important information related to your organization’s insurance plans.
        </p>
      </div>
    </div>
  );
};

export default DashboardHome;
