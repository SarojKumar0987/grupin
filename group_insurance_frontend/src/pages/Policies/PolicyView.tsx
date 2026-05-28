import React, { useEffect } from "react";
import CustomPageHeader from "../../components/common/CustomPageHeader";
import { useParams } from "react-router";
import { getRoleTitle } from "../../utils/CommonUtilityFunction";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchPolicyById } from "../../store/slices/Auth/PolicyByIdSlice";
import { IMG_URL } from "../../utils/siteConfig";

const PolicyView: React.FC = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { data: policyDataById } = useSelector(
    (state: RootState) => state.getPolicyById
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchPolicyById(id));
    }
  }, [dispatch, id]);

  const roleTitle = getRoleTitle();

  const handleView = (url: string) => {
    const fileUrl = `${IMG_URL}/${url}`;
    window.open(fileUrl, "_blank");
  };

  const policy = policyDataById as any;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <CustomPageHeader
        pageName={id && roleTitle === "employee" ? "View Policy" : "Add Policy"}
        backRoute="/app/policy/policy-list"
      />

      <h2 className="text-2xl font-bold text-center text-blue-700 dark:text-blue-400 my-6">
        Policy Details
      </h2>

      {policy ? (
        <div  className="mb-6 border rounded-xl p-6 shadow-sm bg-white dark:bg-gray-800 dark:bg-boxdark dark:border-strokedark dark:border-gray-700 transition-colors duration-300">
          {/* Policy Info */}
          <h3 className="text-lg font-semibold mb-3 text-blue-600 dark:text-blue-400">
            Policy Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Organization:</span>{" "}
              {policy.organization?.name}
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Org Code:</span>{" "}
              {policy.organization?.org_code}
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Policy Name:</span>{" "}
              <span className="capitalize">{policy.name || "N/A"}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Policy Type:</span>{" "}
              <span className="capitalize">{policy.type || "N/A"}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Start Date:</span>{" "}
              {policy.start_date}
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">End Date:</span>{" "}
              {policy.end_date}
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Status:</span>{" "}
              <span
                className={`${
                  policy.status === "active" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                } font-medium capitalize`}
              >
                {policy.status}
              </span>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-5 border-gray-300 dark:border-gray-700" />

          {/* Organization Info */}
          <h3 className="text-lg font-semibold mb-3 text-blue-600 dark:text-blue-400">
            Contact Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Contact Person:</span>{" "}
              {policy.organization?.contact_person_name}
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Email:</span>{" "}
              {policy.organization?.contact_person_email}
            </div>
            <div>
              <span className="font-medium text-gray-600 dark:text-gray-400">Phone:</span>{" "}
              {policy.organization?.contact_person_phone}
            </div>
            <div className="sm:col-span-2 md:col-span-3">
              <span className="font-medium text-gray-600 dark:text-gray-400">Address:</span>{" "}
              {policy.organization?.address_line1},{" "}
              {policy.organization?.address_line2}, {policy.organization?.city},{" "}
              {policy.organization?.state}, {policy.organization?.pincode}
            </div>
          </div>

          {/* Divider */}
          <hr className="my-5 border-gray-300 dark:border-gray-700" />

          {/* Policy Documents */}
          <h3 className="text-lg font-semibold mb-3 text-blue-600 dark:text-blue-400">
            Policy Documents
          </h3>
          {policy.document_urls && policy.document_urls.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {policy.document_urls.map((docUrl: string, index: number) => (
                <div
                  key={index}
                  className="border rounded-2xl shadow-md p-5 flex flex-col justify-between bg-gray-50 dark:bg-gray-700 dark:border-gray-600 transition-colors duration-300"
                >
                  <div>
                    <h2 className="text-lg font-semibold mb-1 text-gray-800 dark:text-gray-200">
                      Document #{index + 1}
                    </h2>
                  </div>

                  <div className="mt-4">
                    <button
                      onClick={() => handleView(docUrl)}
                      className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition"
                    >
                      View / Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400 italic">
              No documents available.
            </p>
          )}
        </div>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400 mt-8">Loading policy...</p>
      )}
    </div>
  );
};

export default PolicyView;
