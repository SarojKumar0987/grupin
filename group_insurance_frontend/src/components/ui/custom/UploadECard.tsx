import React, { useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import { Formik, Form } from "formik";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
// import { Loader } from "lucide-react";
// import FileUploadInput from "../FileUploadInput";
import { authApi } from "../../../utils/api";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import UploadFileInput from "../../UploadFileInput";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Loading from "../../Loader/LoaderComponent";

interface UploadEcardProps {
  closeModal: () => void;
  handleUploadSuccess: () => void;
  org_id: number;
  policy_id: number;
}

const UploadEcard: React.FC<UploadEcardProps> = ({
  closeModal,
  handleUploadSuccess,
  org_id,
  policy_id,
}) => {
  const initialValues = {
    ecardFiles: [] as File[],
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    if (!values.ecardFiles || values.ecardFiles.length === 0) {
      toast.error("Please select at least one PDF file.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("org_id", String(org_id));
      formData.append("policy_id", String(policy_id));

      // Append each selected PDF file
      values.ecardFiles.forEach((file: File) => {
        formData.append("ecard_url[]", file);
      });

      const response = await authApi.post(
        BASE_URL + siteConfig.ECARD_UPLOAD,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        Swal.fire({
          position: "center",
          icon: "success",
          title: response.data.message || "E-cards uploaded successfully!",
          showConfirmButton: true,
          timer: 1500,
        });
        handleUploadSuccess();
        closeModal();
        setLoading(false);
      } else {
        toast.error(response.data.message || "Upload failed");
        // setLoading(false);
      }
    } catch (err: any) {
      setLoading(false);

      if (err.response) {
        const { status, data } = err.response;

        if (status === 422) {
          // Safely extract Laravel validation errors
          const message =
            data?.error ||
            data?.message ||
            "Validation error occurred during upload.";

          const details = Array.isArray(data?.details)
            ? data.details.join(", ")
            : "";

          toast.error(`${message}${details ? ": " + details : ""}`);
        } else {
          toast.error(data?.message || "Something went wrong.");
        }
      } else {
        toast.error("Network error. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center py-20">
  //       <Loader className="animate-spin text-primary" />
  //     </div>
  //   );
  // }

  return (
    <>
      {loading && <Loading icon={AiOutlineLoading3Quarters} size={50} />}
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
            Upload E-Card
          </h2>

          <Formik initialValues={initialValues} onSubmit={handleSubmit}>
            {({ setFieldValue }) => (
              <Form className="space-y-4">
                {/* Using your custom FileUploadInput */}
                <div>
                  <input
                    type="file"
                    accept="application/pdf"
                    multiple
                    onChange={(e) => {
                      const files = e.currentTarget.files
                        ? Array.from(e.currentTarget.files)
                        : [];
                      const invalidFiles = files.filter(
                        (file) => file.type !== "application/pdf"
                      );
                      if (invalidFiles.length > 0) {
                        toast.error("Only PDF files are allowed!");
                        e.target.value = "";
                        return;
                      }
                      setFieldValue("ecardFiles", files);
                    }}
                    className="hidden"
                    id="ecard-upload"
                  />
                  <UploadFileInput
                    name="ecard-pdf"
                    label="Click to upload multiple PDFs"
                    multiple
                    onFileSelected={(files) =>
                      setFieldValue("ecardFiles", files)
                    }
                  />
                </div>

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
    </>
  );
};

export default UploadEcard;
