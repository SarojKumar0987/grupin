import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import CustomPageHeader from "../../components/common/CustomPageHeader";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchOrganizations } from "../../store/slices/Auth/OrganizationSlice";
import DatePicker from "../../components/form/date-picker";
// import FileUploadInput from "../../components/ui/FileUploadInput";
import { fetchPolicyById } from "../../store/slices/Auth/PolicyByIdSlice";
import { authApi } from "../../utils/api";
import siteConfig, { IMG_URL } from "../../utils/siteConfig";
import { toast } from "react-toastify";
import axios from "axios";
import UploadFileInput from "../../components/UploadFileInput";

const PolicyAddUpdate: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { data: organizations } = useSelector(
    (state: RootState) => state.organizationNew
  );

  const { data: policyDataById } = useSelector(
    (state: RootState) => state.getPolicyById // <- you should create/get slice for single policy
  );

  useEffect(() => {
    dispatch(fetchOrganizations());
    // if edit mode, fetch policy by id
    if (id) {
      dispatch(fetchPolicyById(id)); // create this slice if not already
    }
  }, [dispatch, id]);

  const initialValues = {
    org_id: policyDataById?.org_id || "",
    type: policyDataById?.type || "",
    policyName: policyDataById?.name || "",
    document_url: [] as File[], // <-- make it an array
    start_date: policyDataById?.start_date || "",
    end_date: policyDataById?.end_date || "",
    status: policyDataById?.status || "",
  };

  // Validation
  const validationSchema = Yup.object().shape({
    org_id: Yup.string().required("Organization is required"),
    type: Yup.string().required("Policy type is required"),
    policyName: Yup.string().required("Policy name is required"),
    document_url: !id
      ? Yup.array()
          .min(1, "At least one document is required")
          .required("Documents are required")
      : Yup.array(),
    start_date: Yup.date().required("Start date is required"),
    end_date: Yup.date().required("End date is required"),
    status: Yup.string().required("Status is required"),
  });

  const handleSubmit = async (values: typeof initialValues) => {
    const formatDate = (date: any) => {
      if (!date) return "";
      const d = new Date(date);
      return d.toISOString().split("T")[0];
    };

    const formData = new FormData();
    formData.append("org_id", values.org_id.toString());
    formData.append("type", values.type);
    formData.append("name", values.policyName);
    formData.append("start_date", formatDate(values.start_date));
    formData.append("end_date", formatDate(values.end_date));
    formData.append("status", values.status);

    // Append multiple PDFs
    if (values.document_url && values.document_url.length > 0) {
      values.document_url.forEach((file) => {
        formData.append("document_urls[]", file); // <- key as array
      });
    }

    try {
      const response = await authApi.post(
        id
          ? `${siteConfig.POST_UPDATE_POLICY}/${id}`
          : `${siteConfig.POST_UPDATE_POLICY}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success(response?.data?.message || "Policy saved successfully!");
        navigate("/app/policy/policy-list");
      }
    } catch (error) {
      console.error("Error saving policy:", error);
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to save policy.");
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div>
      <CustomPageHeader
        pageName={id ? "Edit Policy" : "Add Policy"}
        backRoute="/app/policy/policy-list"
      />
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:bg-gray-900">
        <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ setFieldValue, values, isSubmitting }) => (
              <Form className="space-y-6">
                <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {id ? "Update Policy" : "Add Policy"}
                  </h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Organization */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Organization
                    </label>
                    <Field
                      as="select"
                      name="org_id"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                    >
                      <option value="">Select Organization</option>
                      {organizations?.map((org) => (
                        <option key={org.id} value={org.id}>
                          {org.name}
                        </option>
                      ))}
                    </Field>
                    <ErrorMessage
                      name="org_id"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Policy Name
                    </label>
                    <Field
                      type="text"
                      name="policyName"
                      placeholder="Enter Policy Name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                    />
                    <ErrorMessage
                      name="type"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Policy Type */}
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Policy Type
                    </label>
                    <Field
                      as="select"
                      name="type"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                    >
                      <option value="">Select Type</option>
                      <option value="health">Health</option>
                      <option value="pa">Accidental</option>
                      <option value="term">Term</option>
                      <option value="affinity">Affinity</option>
                    </Field>
                    <ErrorMessage
                      name="type"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Start Date */}
                  <div>
                    <DatePicker
                      id="start_date"
                      label="Start Date"
                      mode="single"
                      placeholder="Select Start Date"
                      value={values.start_date}
                      onChange={(selectedDates) => {
                        const date = selectedDates[0];
                        setFieldValue(
                          "start_date",
                          date ? date.toISOString().split("T")[0] : ""
                        );
                      }}
                    />
                    <ErrorMessage
                      name="start_date"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* End Date */}
                  <div>
                    <DatePicker
                      id="end_date"
                      label="End Date"
                      mode="single"
                      placeholder="Select End Date"
                      value={values.end_date}
                      onChange={(selectedDates) => {
                        const date = selectedDates[0];
                        setFieldValue(
                          "end_date",
                          date ? date.toISOString().split("T")[0] : ""
                        );
                      }}
                    />
                    <ErrorMessage
                      name="end_date"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Status
                    </label>
                    <Field
                      as="select"
                      name="status"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                    >
                      <option value="">Select Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </Field>
                    <ErrorMessage
                      name="status"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>
                  {id && policyDataById?.document_urls?.length ? (
                    <div className="mt-3 space-y-2">
                      <h4 className="font-semibold text-gray-700 dark:text-gray-200">
                        Existing Documents
                      </h4>
                      <ul className="space-y-1 list-disc list-inside">
                        {policyDataById.document_urls.map(
                          (url: string, index: number) => (
                            <li key={index}>
                              <a
                                href={`${IMG_URL}/${url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline text-sm"
                              >
                                View Document {index + 1}
                              </a>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  ) : null}

                  {/* File Upload */}
                  <div className="sm:col-span-2">
                    <UploadFileInput
                      name="document_url"
                      label="Upload Policy Documents"
                      multiple={true}
                      // docUrl={
                      //   policyDataById?.document_url
                      //     ? `${IMG_URL}/${policyDataById.document_url}`
                      //     : ""
                      // }
                      onFileSelected={(files: File | File[]) => {
                        const fileArray = Array.isArray(files)
                          ? files
                          : [files];
                        setFieldValue("document_url", fileArray);
                      }}
                    />

                    <ErrorMessage
                      name="document_url"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Status */}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526eff] to-[#3d52d9] 
                    text-white text-sm font-semibold shadow-lg hover:opacity-90 transition mt-6"
                >
                  {id ? "Update Policy" : "Save Policy"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default PolicyAddUpdate;
