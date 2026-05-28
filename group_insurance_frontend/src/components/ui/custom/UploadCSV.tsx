import React, { useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import { Formik, Form } from "formik";
import toast from "react-hot-toast";
import FileUploadInput from "../FileUploadInput";
import { Loader } from "lucide-react";
import Swal from "sweetalert2";
import { authApi } from "../../../utils/api";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";

interface CustomUploadXLSProps {
  closeModal: () => void;
  handleUploadXLS: () => void;
  data: {
    org_id: number | string;
    policy_id: number | string;
  };
}

const CustomUploadXLS: React.FC<CustomUploadXLSProps> = ({
  closeModal,
  handleUploadXLS,
  data,
}) => {
  const initialValues = {
    XLSFile: null,
  };
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    if (values.XLSFile) {
      setLoading(true);
      try {
        const formData = new FormData();
        formData.append("org_id", String(data.org_id));
        formData.append("policy_id", String(data.policy_id));
        formData.append("file", values.XLSFile);

        const response = await authApi.post(
          BASE_URL + siteConfig.MEMEBER_UPLOAD,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        if (response.status === 200 || response.status === 201) {
          // toast.success(response.data.message || 'File uploaded successfully!');
          Swal.fire({
            position: "center",
            icon: "success",
            title: response.data.message,
            showConfirmButton: true,
            timer: 1500,
          });
          handleUploadXLS();
        } else {
          toast.error(response.data.message || "Upload failed");
        }
      } catch (err: any) {
        toast.error(err.response?.data?.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    } else {
      toast.error("Please select a file before submitting.");
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      onClick={closeModal}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xs" />
      <div
        className="relative z-10 bg-white dark:bg-boxdark border border-gray-300 dark:border-gray-600 rounded-2xl shadow-2xl w-[90%] sm:w-[80%] md:w-[500px] p-5 sm:p-6 md:p-8 animate-fade-in transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <IoIosCloseCircle
          className="absolute top-3.5 right-3.5 text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 cursor-pointer"
          size={26}
          onClick={closeModal}
        />

        <h2 className="text-xl md:text-2xl font-semibold text-center text-gray-800 dark:text-white mb-5">
          Upload User
        </h2>

        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({}) => (
            <Form className="space-y-4">
              <FileUploadInput name="XLSFile" label=" Upload User XLS" />

              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-1/2 py-2.5 rounded-md text-gray-700 dark:text-white font-medium text-base transition duration-300 border border-gray-300 dark:border-strokedark hover:bg-gray-100 dark:hover:bg-[#1f1f1f]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-md text-white font-medium text-base transition duration-300 bg-green-500 hover:bg-green-600"
                >
                  Upload
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default CustomUploadXLS;
