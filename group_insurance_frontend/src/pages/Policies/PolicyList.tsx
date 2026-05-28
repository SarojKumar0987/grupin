import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import Button from "../../components/ui/button/CustomButton";
import { FaPlusCircle } from "react-icons/fa";
import CustomTable from "../../components/ui/table/CustomTable";
import ActionIconWithTooltip from "../../components/ui/ActionIconWithTooltip";
import { actionIcons } from "../../components/ui/CustomAction";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
// import { authApi } from "../../utils/api";
// import siteConfig from "../../utils/siteConfig";
// import { toast } from "react-toastify";
// import axios from "axios";
import {
  clearPolicyList,
  fetchPolicyList,
} from "../../store/slices/Auth/PolicyList";
import { authApi } from "../../utils/api";
import siteConfig from "../../utils/siteConfig";
import { toast } from "react-toastify";
import axios from "axios";
import { getRoleTitle } from "../../utils/CommonUtilityFunction";
import CustomPagination from "../../components/CustomPagination";

// Define the type for a Policy record
interface Policy {
  id: number;
  org_id: number;
  type: string;
  document_url: string;
  start_date: string;
  end_date: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
  organization?: {
    id: number;
    name: string;
  };
}

const roleTitle = getRoleTitle();

const PolicyList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const { data: policies, loading, pagination } = useSelector(
    (state: RootState) => state.policylist
  );

  useEffect(() => {
    dispatch(fetchPolicyList({page:currentPage, per_page:pageSize}));
    return () => {
      dispatch(clearPolicyList());
    };
  }, [dispatch,currentPage,pageSize]);

  console.log("pagination", pagination);

  const totalPages = pagination?.total || 0;

  // format date string to DD-MM-YYYY
  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleNavigate = (id?: number) => {
    navigate(id ? `/app/policy/policy-update/${id}` : "/app/policy/policy-add");
  };

  const handleEdit = (id: number) => {
    navigate(`/app/policy/policy-update/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/app/policy/policy-view/${id}`);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this policy?")) return;
    console.log("id", id);

    try {
      const response = await authApi.delete(
        `${siteConfig.DELETE_POLICY}/${id}`
      );
      if (response?.status === 200 || response?.status === 201) {
        toast.success(response?.data?.message || "Policy deleted successfully");
        dispatch(fetchPolicyList({page: currentPage, per_page: pageSize}));
      }
    } catch (error) {
      console.error("Error deleting policy:", error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error?.response?.data?.message ||
            "Failed to delete policy. Please try again."
        );
      }
    }
  };

  const renderActions = (id: number) => {
    const actions =
      roleTitle === "employee" || roleTitle === "org_admin"
        ? ["view"]
        : ["view", "edit", "delete"];

    return (
      <div className="flex items-center space-x-3.5">
        {actions.map((action) => (
          <ActionIconWithTooltip
            key={action}
            id={id}
            action={action}
            onClick={() => {
              if (action === "delete") {
                handleDelete(id);
              } else if (action === "edit") {
                handleEdit(id);
              } else if (action === "view") {
                handleView(id);
              }
            }}
            icon={actionIcons[action]}
          />
        ))}
      </div>
    );
  };

  // Table Columns
  const columns = [
    {
      header: "Actions",
      accessor: "id",
      render: (_: string | number, row: Policy) => renderActions(row.id),
    },
    {
      header: "Policy Type",
      accessor: "type",
      render: (_: string, row: Policy) => row.type,
    },
    {
      header: "Policy Name",
      accessor: "name",
      render: (_: string, row: any) => row?.name || "N/A",
    },
    {
      header: "Organization",
      accessor: "organization",
      render: (_: string, row: Policy) => row?.organization?.name || "N/A",
    },
    {
      header: "Start Date",
      accessor: "start_date",
      render: (_: string, row: Policy) => formatDate(row.start_date),
    },
    {
      header: "End Date",
      accessor: "end_date",
      render: (_: string, row: Policy) => formatDate(row.end_date),
    },
    {
      header: "Status",
      accessor: "status",
      render: (_: string, row: Policy) =>
        row.status === "active" ? (
          <span className="text-green-600 dark:text-green-400 font-medium">
            Active
          </span>
        ) : (
          <span className="text-red-600 dark:text-red-400 font-medium">
            Inactive
          </span>
        ),
    },
    {
      header: "Created At",
      accessor: "created_at",
      render: (_: string, row: Policy) => formatDate(row.created_at),
    },
  ];

  return (
    <>
      <Breadcrumb pageName="Policy List" />

      <div className="flex justify-end items-center mb-4 flex-wrap gap-2">
        <div className="flex flex-wrap justify-between sm:justify-start items-center w-full sm:w-auto">
          <Button
            name="Add New"
            icons={<FaPlusCircle />}
            onClick={() => handleNavigate()}
          />
        </div>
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

      <div className="flex flex-col gap-10">
        {/* Desktop Table */}
        <div className="hidden sm:block rounded-md border border-gray-200 bg-white px-5 py-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
          {loading ? (
            <p className="text-center py-4">Loading...</p>
          ) : (
            <CustomTable columns={columns} data={policies} />
          )}
        </div>
      </div>
    </>
  );
};

export default PolicyList;
