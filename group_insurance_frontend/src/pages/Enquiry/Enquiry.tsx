import React, { useEffect, useState } from "react";
import { authApi } from "../../utils/api";
import siteConfig from "../../utils/siteConfig";
import ActionIconWithTooltip from "../../components/ui/ActionIconWithTooltip";
import { actionIcons } from "../../components/ui/CustomAction";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import Notice from "../../components/ui/notice/Notice";
import CustomTable from "../../components/ui/table/CustomTable";
import { fetchEnquiries } from "../../store/slices/Auth/AllEnquiries";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import StatusModel from "../../components/ui/StatusModel";
import { toast } from "react-toastify";
import CustomPagination from "../../components/CustomPagination";

const Enquiry = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { enquiries, loading, pagination } = useSelector(
    (state: RootState) => state.allEnquiries
  );

  const [statusModel, setStatusModel] = useState<boolean>(false);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10)


  useEffect(() => {
    dispatch(fetchEnquiries({ page: currentPage, per_page: pageSize }));
  }, [dispatch,pageSize,currentPage]);

  const totalPages = pagination?.last_page || 0;

  // Delete enquiry
  const handleDelete = async (id: number) => {
    try {
      await authApi.delete(`${siteConfig.DELETE_ENQUIRY}/${id}`);
      dispatch(fetchEnquiries({ page: currentPage, per_page: pageSize }));
      toast.success("Enquiry deleted successfully!");
    } catch (err) {
      console.error("Failed to delete enquiry:", err);
      toast.error("Failed to delete enquiry.");
    }
  };

  // Open modal
  const handleUpdateStatus = (id: number) => {
    setSelectedEnquiryId(id);
    setStatusModel(true);
  };

  // Submit new status
  const handleStatusSubmit = async (values: { status: string }) => {
    if (!selectedEnquiryId) return;

    try {
      await authApi.post(`${siteConfig.UPDATE_ENQUIRY_STATUS}/${selectedEnquiryId}`, {
        status: values.status.toLowerCase(),
      });
      toast.success("Status updated successfully!");
      setStatusModel(false);
      dispatch(fetchEnquiries({ page: currentPage, per_page: pageSize }));
    } catch (err) {
      console.error("Failed to update status:", err);
      toast.error("Failed to update status.");
    }
  };

  const renderActions = (id: number) => {
    const actions = ["delete", "updateStatus"];

    return (
      <div className="flex items-center space-x-3.5">
        {actions.map((action) => (
          <ActionIconWithTooltip
            key={action}
            id={id}
            action={action}
            onClick={() =>
              action === "delete" ? handleDelete(id) : handleUpdateStatus(id)
            }
            icon={actionIcons[action]}
          />
        ))}
      </div>
    );
  };

  const renderStatusBadge = (status: string) => {
    let colorClasses = "";

    switch (status?.toLowerCase()) {
      case "new":
        colorClasses = "bg-blue-100 text-blue-700 border border-blue-300";
        break;
      case "pending":
        colorClasses = "bg-yellow-100 text-yellow-700 border border-yellow-300";
        break;
      case "hold":
        colorClasses = "bg-gray-200 text-gray-700 border border-gray-300";
        break;
      case "rejected":
        colorClasses = "bg-red-100 text-red-700 border border-red-300";
        break;
      case "in_process":
        colorClasses = "bg-purple-100 text-purple-700 border border-purple-300";
        break;
      default:
        colorClasses = "bg-gray-100 text-gray-600 border border-gray-300";
    }
    return (
      <span
        className={`px-3 py-1 text-xs font-medium rounded-full ${colorClasses}`}
      >
        {status?.replace("_", " ")?.toUpperCase()}
      </span>
    );
  };

  const columns = [
    {
      header: "Actions",
      accessor: "id",
      render: (_: any, row: any) => renderActions(row.id),
    },
    {
      header: "Organization",
      accessor: "org_name",
    },
    {
      header: "Full Name",
      accessor: "full_name",
    },
    {
      header: "Phone",
      accessor: "phone",
    },
    {
      header: "Email",
      accessor: "email",
    },
    {
      header: "Employees",
      accessor: "number_of_employee",
    },
    {
      header: "Insurance Type",
      accessor: "insurance_type",
    },
    {
      header: "Status",
      accessor: "status",
      render: (_: any, row: any) => renderStatusBadge(row.status),
    },
  ];

  // Get current enquiry status for modal pre-selection
  const currentStatus = selectedEnquiryId
    ? enquiries.find((e) => e.id === selectedEnquiryId)?.status
    : "";

  return (
    <div>
      <Breadcrumb pageName="Enquiry" />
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
      <div className="hidden sm:block rounded-sm border bg-white px-5 py-6 shadow-default dark:border-strokedark dark:bg-boxdark">
        {loading ? (
          <Notice type="info" message="Loading..." />
        ) : enquiries.length > 0 ? (
          <CustomTable data={enquiries} columns={columns} />
        ) : (
          <div className="text-center text-gray-500">No enquiries found.</div>
        )}
      </div>

      {statusModel && (
        <StatusModel
          currentStatus={currentStatus}
          onCancel={() => setStatusModel(false)}
          onSubmit={handleStatusSubmit}
        />
      )}
    </div>
  );
};

export default Enquiry;
