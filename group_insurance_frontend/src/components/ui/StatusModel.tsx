import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { IoIosCloseCircle } from "react-icons/io";
import SelectInput from "./SelectInput";

interface StatusModelProps {
  onSubmit: (values: { status: string }) => void;
  onCancel?: () => void;
  currentStatus?: string; // API format: "new", "in_process", etc.
}

const StatusModel: React.FC<StatusModelProps> = ({
  onSubmit,
  onCancel,
  currentStatus,
}) => {
  // Map API status to display value
  const statusOptions = ["New", "Pending", "Hold", "Rejected", "In Process"];
  const apiToDisplayMap: Record<string, string> = {
    new: "New",
    pending: "Pending",
    hold: "Hold",
    rejected: "Rejected",
    in_process: "In Process",
  };
  const displayToApiMap = Object.fromEntries(
    Object.entries(apiToDisplayMap).map(([k, v]) => [v, k])
  );

  const formattedCurrentStatus = currentStatus
    ? apiToDisplayMap[currentStatus.toLowerCase()] || ""
    : "";

  const initialValues = {
    status: formattedCurrentStatus,
  };

  const validationSchema = Yup.object({
    status: Yup.string().required("Status is required"),
  });

  const handleSubmit = (values: { status: string }) => {
    const apiStatus = displayToApiMap[values.status]; // convert back to API format
    onSubmit({ status: apiStatus });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center" onClick={onCancel}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xs" />
      <div
        className="relative z-10 bg-white dark:bg-boxdark border border-gray-300 dark:border-gray-600 rounded-2xl shadow-2xl w-[90%] sm:w-[80%] md:w-[400px] p-5 sm:p-6 md:p-8 animate-fade-in transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <IoIosCloseCircle
          className="absolute top-3.5 right-3.5 text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
          size={26}
          onClick={onCancel}
        />

        <h3 className="text-xl md:text-2xl font-semibold text-center text-gray-800 dark:text-white mb-5">
          Update Enquiry Status
        </h3>

        <Formik
          initialValues={initialValues}
          enableReinitialize={true}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div className="w-full rounded border border-dashed border-primary bg-gray px-4 py-6 dark:bg-meta-4 hover:bg-gray-50 dark:hover:bg-graydark transition-all duration-200">
                <SelectInput
                  label="Select Status"
                  name="status"
                  options={statusOptions}
                />
                <p className="text-sm text-gray-500 mt-2 text-center">
                  Choose the updated status for this enquiry
                </p>
              </div>

              <div className="flex justify-between gap-4 mt-4">
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-1/2 py-2.5 rounded-md text-gray-700 dark:text-white font-medium text-base transition duration-300 border border-gray-300 dark:border-strokedark hover:bg-gray-100 dark:hover:bg-[#1f1f1f]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-1/2 py-2.5 rounded-md text-white font-medium text-base transition duration-300 bg-blue-600 hover:bg-blue-700"
                >
                  {isSubmitting ? "Saving..." : "Save"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default StatusModel;
