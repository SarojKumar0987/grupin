import React, { useEffect, useState } from "react";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import { authApi } from "../../utils/api";
import siteConfig, { IMG_URL } from "../../utils/siteConfig";
import { getRoleTitle, getUserId } from "../../utils/CommonUtilityFunction";

const ECardView: React.FC = () => {
  const [memberData, setMemberData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true); 

  const roleTitle = getRoleTitle();
  const userId = getUserId();

  const userMemberData = async () => {
    try {
      if (roleTitle === "employee") {
        const response = await authApi.get(
          `${siteConfig.MEMBER_USER_BY_USER_ID}/${userId}`
        );
        setMemberData(response?.data?.members || []);
      }
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    userMemberData();
  }, []);

  const handleView = (ecardUrl: string) => {
    const fullUrl = `${IMG_URL}/${ecardUrl}`;
    window.open(fullUrl, "_blank");
  };

  return (
    <>
      <Breadcrumb pageName="E-Card" />
      <div className="p-6">
        {loading ? (
          <div className="text-center text-gray-500 py-10">Loading...</div>
        ) : memberData.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            No E-Cards available
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {memberData.map((member) => (
              <div
                key={member.id}
                className="border rounded-2xl shadow-md p-5 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-lg font-semibold mb-1">
                    Member #{member.member_number}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Employee Code: {member.employee_code}
                  </p>
                  <p className="text-sm text-gray-600">DOB: {member.dob}</p>
                  <p className="text-sm text-gray-600 capitalize">
                    Status:{" "}
                    <span
                      className={`${
                        member.status === "active"
                          ? "text-green-600"
                          : "text-red-600"
                      } font-medium`}
                    >
                      {member.status}
                    </span>
                  </p>
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => handleView(member.ecard_url)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg text-sm font-medium transition"
                  >
                    View / Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ECardView;
