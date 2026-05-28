import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
// import UserAddressCard from "../components/UserProfile/UserAddressCard";
import PageMeta from "../components/common/PageMeta";
import DependentsCard from "../components/UserProfile/DependentsCard";
import { getRoleTitle } from "../utils/CommonUtilityFunction";
import { authApi } from "../utils/api";
import siteConfig from "../utils/siteConfig";
import { useEffect, useState } from "react";

export default function UserProfiles() {
  const [dependent, setDependent] = useState<any>([]);

  const roleTitle = getRoleTitle();
  const userProfile = JSON.parse(localStorage.getItem("user_profile") || "{}");

  const userMemberData = async () => {
    try {
      if (roleTitle === "employee") {
        const response = await authApi.get(
          `${siteConfig.MEMBER_USER_BY_USER_ID}/${userProfile.id}`
        );
        setDependent(response?.data?.dependent || []);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    userMemberData();
  }, []);

  return (
    <>
      <PageMeta
        title="Group Insurance | Profile"
        description="This is Group Insurance Site"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>
        <div className="space-y-6">
          <UserMetaCard userProfile={userProfile} />
          <UserInfoCard userProfile={userProfile} />
          {/* <UserAddressCard /> */}
          {roleTitle === "employee" && <DependentsCard dependent={dependent} />}
        </div>
      </div>
    </>
  );
}
