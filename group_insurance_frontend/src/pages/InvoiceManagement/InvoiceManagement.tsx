import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchInvoices } from "../../store/slices/Auth/InvoiceList";
import ActionIconWithTooltip from "../../components/ui/ActionIconWithTooltip";
import { actionIcons } from "../../components/ui/CustomAction";
import { formatDate } from "@fullcalendar/core/index.js";
import CustomTable from "../../components/ui/table/CustomTable";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import siteConfig, { BASE_URL } from "../../utils/siteConfig";
import { authApi } from "../../utils/api";
import Select from "react-select";
import { ErrorMessage, Formik, Form } from "formik";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import CustomButton from "../../components/ui/button/CustomButton";
import { FaPlusCircle } from "react-icons/fa";
import CustomPagination from "../../components/CustomPagination";
import axios from "axios";
import Notice from "../../components/ui/notice/Notice";

const InvoiceManagement = () => {
  const [editingInvoice, setEditingInvoice] = useState<boolean>(false);
  const [InvoiceId, setInvoiceId] = useState<number | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { invoices, pagination, loading } = useSelector(
    (state: RootState) => state.invoicelist,
  );
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const handleUpdateStatus = (invoice_number: number) => {
    setEditingInvoice(true);
    setInvoiceId(invoice_number);
  };

  const handleEdit = (id: any) => {
    navigate(`/app/invoice-update/${id}`);
  };

  const totalPages = pagination?.last_page || 0;

  useEffect(() => {
    dispatch(fetchInvoices({ page: currentPage, per_page: pageSize }));
  }, [dispatch, pageSize, currentPage]);
  // console.log("total pages", totalPages)

  const handleDelete = async (id: number) => {
    alert("Are you sure you want to delete this user?");

    try {
      if (id) {
        const response = await authApi.delete(
          `${siteConfig.INVOICE_DELETE}/${id}`,
        );
        console.log("delete response", response);
        if (response?.status === 200 || response?.status === 201) {
          toast.success(
            response?.data?.message || "Invoice deleted successfully",
          );
          dispatch(fetchInvoices({ page: currentPage, per_page: pageSize }));
        }
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error?.response?.data?.message ||
            "Failed to delete user. Please try again.",
        );
      }
    }
  };

  const renderActions = (id: number) => {
    const actions = [
      { name: "edit", condition: true },
      { name: "updateStatus", condition: true },
      { name: "delete", condition: true },
    ];

    return (
      <div className="flex items-center space-x-3.5">
        {actions
          .filter((action) => action.condition)
          .map((action) => (
            <ActionIconWithTooltip
              key={action.name}
              id={id}
              action={action.name}
              onClick={() => {
                if (action.name === "delete") {
                  handleDelete(id);
                } else if (action.name === "updateStatus") {
                  handleUpdateStatus(id);
                } else if (action.name === "edit") {
                  handleEdit(id);
                }
              }}
              icon={actionIcons[action.name]}
            />
          ))}
      </div>
    );
  };
  const renderActionsDownload = (id: number) => {
    const actions = [{ name: "download", condition: true }];

    return (
      <div className="flex items-center space-x-3.5">
        {actions
          .filter((action) => action.condition)
          .map((action) => (
            <ActionIconWithTooltip
              key={action.name}
              id={id}
              action={action.name}
              onClick={() => handleDownload(id)}
              icon={actionIcons[action.name]}
            />
          ))}
      </div>
    );
  };

  const handleDownload = async (invoice_number: number) => {
    try {
      const formData = new FormData();
      formData.append("invoice_number", invoice_number.toString());

      const response = await authApi.post(
        BASE_URL + siteConfig.INVOICE_DOWNLOAD,
        formData,
        {
          responseType: "blob",
        },
      );

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${invoice_number}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      alert("Something went wrong while downloading.");
    }
  };

  const columns = [
    {
      header: "Actions",
      accessor: "id",
      render: (_: any, row: any) => renderActions(row.invoice_number),
    },
    {
      header: "Invoice Id",
      accessor: "invoice_id",
      render: (_: any, row: any) => row?.invoice_id ?? "",
    },
    {
      header: "Invoice Number",
      accessor: "invoice_number",
      render: (_: any, row: any) => row.invoice_number ?? "—",
    },
    {
      header: "Amount",
      accessor: "amount",
      render: (_: any, row: any) => row.amount ?? "—",
    },
    {
      header: "Organization Name",
      accessor: "organization.name",
      render: (_: any, row: any) => row.organization?.name ?? "—",
    },
    {
      header: "Status",
      accessor: "status",
      render: (value: any) =>
        value === "Paid" ? (
          <span className="text-green-600 font-medium">{value}</span>
        ) : value === "Overdue" ? (
          <span className="text-orange-400 font-medium">{value}</span>
        ) : (
          <span className="text-red-600 font-medium">{value}</span>
        ),
    },
    {
      header: "Created At",
      accessor: "created_at",
      render: (value: string) => formatDate(value),
    },
    {
      header: "Download",
      accessor: "download",
      render: (_: any, row: any) => renderActionsDownload(row.invoice_number),
    },
  ];

  const statusOptions = [
    { label: "Overdue", value: "Overdue" },
    { label: "Paid", value: "Paid" },
    { label: "Pending", value: "Pending" },
  ];

  return (
    <div>
      <Breadcrumb pageName="Invoice Management" />
      <div className="flex justify-end items-center mb-4">
        <CustomButton
          name={"Add new Invoice"}
          icons={<FaPlusCircle />}
          onClick={() => navigate("/app/invoice-upload")}
        />
      </div>
      <div className="mb-4">
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          onPageChange={(page) => setCurrentPage(page)}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1); // Reset to first page when size changes
          }}
        />
      </div>
      {loading ? (
        <Notice message="Loading invoices..." type="info" />
      ) : invoices && invoices.length > 0 ? (
        <CustomTable data={invoices} columns={columns} />
      ) : (
        <Notice message="No data found" type="info" />
      )}

      {editingInvoice && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-opacity-60 backdrop-blur-sm">
          <div className="bg-white dark:bg-boxdark rounded-lg shadow-lg w-full max-w-md p-6 relative">
            <h2 className="text-xl font-semibold mb-4">Update Invoice</h2>

            <Formik
              initialValues={{ status: "" }}
              onSubmit={async (values) => {
                console.log("invoice number", InvoiceId);
                console.log("status", values);
                const formdata = new FormData();
                if (InvoiceId) {
                  formdata.append("invoice_number", InvoiceId.toString());
                } else {
                  toast.error("Invoice number is missing!");
                  return;
                }

                formdata.append("status", values.status);

                const response = await authApi.post(
                  BASE_URL + siteConfig.INVOICE_UPDATE,
                  formdata,
                );
                if (response.data.success) {
                  toast.success("Invoice Update");
                  dispatch(
                    fetchInvoices({ page: currentPage, per_page: pageSize }),
                  );
                } else {
                  toast.error("Invoice Not Updated");
                }
                setEditingInvoice(false);
                setInvoiceId(null);
              }}
            >
              {({ setFieldValue, values }) => (
                <Form>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Status
                    </label>
                    <Select
                      options={statusOptions}
                      onChange={(option) =>
                        setFieldValue("status", option ? option.value : null)
                      }
                      placeholder="Select Status"
                      className="text-sm dark:text-black"
                      value={
                        statusOptions.find((o) => o.label === values.status) ||
                        null
                      }
                    />
                    <ErrorMessage
                      name="status"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  <div className="flex justify-end mt-4 space-x-2">
                    <button
                      type="button"
                      onClick={() => setEditingInvoice(false)}
                      className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Update
                    </button>
                  </div>
                </Form>
              )}
            </Formik>

            <button
              onClick={() => setEditingInvoice(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceManagement;
