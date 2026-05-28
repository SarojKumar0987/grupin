import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { IoArrowBack } from "react-icons/io5";
import Button from "../../components/ui/button/CustomButton";
import TextInput from "../../components/ui/TextInput";
import SelectInput from "../../components/ui/SelectInput";
import FileUploadInput from "../../components/ui/FileUploadInput";
import { useNavigate } from "react-router";
import { authApi } from "../../utils/api";
import siteConfig from "../../utils/siteConfig";
import { toast } from "react-toastify";
import axios from "axios";

const SupportTicketForm: React.FC = () => {
  const navigate = useNavigate();

  const initialValues = {
    subject: "",
    description: "",
    category: "",
    priority: "",
    file: null as File | null,
  };

  const validationSchema = Yup.object({
    subject: Yup.string().required("Subject is required"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Minimum 10 characters required"),
    category: Yup.string().required("Category is required"),
    priority: Yup.string().required("Priority is required"),
  });

  const handleSubmit = async (values: typeof initialValues) => {
    try {
      const formData = new FormData();
      formData.append("subject", values.subject);
      formData.append("description", values.description);
      formData.append("category", values.category.toLowerCase());
      formData.append("priority", values.priority.toLowerCase());
      if (values.file) {
        formData.append("file", values.file);
      }

      const response = await authApi.post(siteConfig.TICKET_STORE, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200 || response.status === 201) {
        toast.success(response.data.message || "Ticket created successfully");
        navigate("/app/support/tickets");
      }
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error?.response?.data?.message ||
            "Failed to create ticket. Please try again."
        );
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div>
      <div className="mb-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Create Support Ticket
        </h1>
        <Button
          name="Back to List"
          onClick={() => navigate("/app/support/tickets")}
          icons={<IoArrowBack />}
        />
      </div>

      <div className="rounded-sm border border-stroke bg-white p-6 shadow-default dark:bg-gray-900">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput
                  label="Subject"
                  name="subject"
                  placeholder="Enter subject"
                />
                <SelectInput
                  label="Category"
                  name="category"
                  options={["Policy", "Ecard", "General"]}
                />
              </div>

              <div className="mt-4">
                <SelectInput
                  label="Priority"
                  name="priority"
                  options={["Low", "Medium", "High"]}
                />
              </div>

              <div className="mt-4">
                <TextInput
                  label="Description"
                  name="description"
                  type="textarea"
                  placeholder="Describe your issue"
                />
              </div>

              <div className="sm:col-span-2">
                <FileUploadInput name="file" label="Attach Document" />
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => alert("Cancelled")}
                  className="px-6 py-3 border border-gray-400 text-gray-700 rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-opacity-90 cursor-pointer"
                >
                  Save
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SupportTicketForm;
