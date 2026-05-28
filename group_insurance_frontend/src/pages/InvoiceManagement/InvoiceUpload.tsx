import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { AppDispatch, RootState } from "../../store/storeRout";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchOrganizationList } from "../../store/slices/Auth/OrganisationList";
import Select from "react-select";
import FileUploadInput from "../../components/ui/FileUploadInput";
import CustomPageHeader from "../../components/common/CustomPageHeader";
import DatePicker from "../../components/form/date-picker";
import { authApi } from "../../utils/api";
import siteConfig, { BASE_URL, IMG_URL } from "../../utils/siteConfig";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router";
import {
  clearInvoiceByNumber,
  getInvoiceByInvoiceNumber,
} from "../../store/slices/Auth/InvoicesByInvoiveNoSlice";

const InvoiceUpload = () => {
  // const pathname = window.location.pathname;
  // const id = pathname.includes("/app/invoice-upload")
  //     ? pathname.split("/app/invoice-upload/")[1]
  //     : pathname.split("/").pop();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { data: orgs } = useSelector((state: RootState) => state.organization);
  const { invoice } = useSelector(
    (state: RootState) => state.invoiceByInvoiveNumber
  );

  useEffect(() => {
    dispatch(fetchOrganizationList());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getInvoiceByInvoiceNumber(id as string));
    return () => {
      dispatch(clearInvoiceByNumber());
    };
  }, [dispatch, id]);

  const initialValues = {
    org_id: invoice ? String(invoice.org_id) : "",
    invoice_number: invoice?.invoice_number || "",
    invoice_date: invoice?.invoice_date || "",
    amount: invoice?.amount || "",
    status: invoice?.status || "",
    pdf: null, // file cannot be prefilled
  };

  const validationSchema = Yup.object().shape({
    org_id: Yup.string().required("Organization is required"),
    invoice_number: Yup.string().required("Invoice Number is required"),
    invoice_date: Yup.string().required("Invoice date is required"),
    amount: Yup.string().required("Amount is required"),
    status: Yup.string().required("Status is required"),
     pdf: id
    ? Yup.mixed().nullable() // NOT required on update
    : Yup.mixed().required("File is required"),
  });

  console.log("invoice: ", invoice);
  const Orgoptions = orgs.map((org) => ({
    label: org.name,
    value: String(org.id),
  }));
  const statusOptions = [
    { label: "Overdue", value: "Overdue" },
    { label: "Paid", value: "Paid" },
    { label: "Pending", value: "Pending" },
  ];

  const handleRegister = async (values: any) => {
    const formdata = new FormData();
    formdata.append("org_id", values.org_id);
    formdata.append("invoice_number", values.invoice_number);
    formdata.append("invoice_date", values.invoice_date);
    formdata.append("amount", values.amount);
    formdata.append("status", values.status);
    if (values.pdf){
      formdata.append("pdf_file", values.pdf);
    }
    try {
      const response = id
        ? await authApi.post(
            `${BASE_URL}${siteConfig.INVOICE_UPDATE_FORM}/${id}`,
            formdata,
            { headers: { "Content-Type": "multipart/form-data" } }
          )
        : await authApi.post(
            `${BASE_URL}${siteConfig.INVOICE_UPLOAD}`,
            formdata,
            { headers: { "Content-Type": "multipart/form-data" } }
          );

      if (response.data?.status || response.data?.success) {
        toast.success(id ? "Invoice Updated" : "Invoice Uploaded");
        navigate("/app/invoice-management");
      }
    } catch (error) {
      console.error("Error submitting invoice", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <div>
        <CustomPageHeader
          pageName={"Invoice Update"}
          backRoute="/app/invoice-management"
        />
        <div className="rounded-sm border border-stroke bg-white shadow-default dark:bg-gray-900">
          <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleRegister}
              enableReinitialize
            >
              {({ setFieldValue, values, isSubmitting }) => (
                <Form className="space-y-6">
                  <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                      Invoice Details
                    </h1>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-6 mb-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Organization
                      </label>
                      <Select
                        options={Orgoptions}
                        onChange={(option) =>
                          setFieldValue("org_id", option ? option.value : null)
                        }
                        placeholder="Select Organization"
                        className="text-sm dark:text-black"
                        value={
                          Orgoptions.find((o) => o.value === values.org_id) ||
                          null
                        }
                      />
                      <ErrorMessage
                        name="org_id"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Invoice Number
                      </label>
                      <Field
                        name="invoice_number"
                        placeholder="Enter Invoice Number"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                      />
                      <ErrorMessage
                        name="invoice_number"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                    <div>
                      <DatePicker
                        id="invoice_date"
                        label="Date"
                        mode="single"
                        placeholder="Invoice Date"
                        value={
                          values.invoice_date
                            ? new Date(values.invoice_date)
                                .toISOString()
                                .split("T")[0]
                            : undefined
                        }
                        onChange={(selectedDates) => {
                          if (selectedDates[0]) {
                            const d = selectedDates[0];
                            const year = d.getFullYear();
                            const month = String(d.getMonth() + 1).padStart(
                              2,
                              "0"
                            );
                            const day = String(d.getDate()).padStart(2, "0");

                            const formatted = `${year}/${month}/${day}`;
                            setFieldValue("invoice_date", formatted);
                          } else {
                            setFieldValue("invoice_date", "");
                          }
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6 mb-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Amount
                      </label>
                      <Field
                        name="amount"
                        placeholder="Enter Amount"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                      />
                      <ErrorMessage
                        name="amount"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Satus
                      </label>
                      <Select
                        options={statusOptions}
                        onChange={(option) =>
                          setFieldValue("status", option ? option.value : null)
                        }
                        placeholder="Select Status"
                        className="text-sm dark:text-black"
                        value={
                          statusOptions.find(
                            (o) => o.label === values.status
                          ) || null
                        }
                      />
                      <ErrorMessage
                        name="status"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                  </div>
                  <FileUploadInput
                    docUrl={
                      invoice?.pdf_file ? `${IMG_URL}/${invoice?.pdf_file}` : ""
                    }
                    name="pdf"
                    label="Upload PDF"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526eff] to-[#3d52d9] text-white text-sm font-semibold shadow-lg hover:opacity-90 transition mt-6"
                  >
                    {"Upload Invoice"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default InvoiceUpload;
