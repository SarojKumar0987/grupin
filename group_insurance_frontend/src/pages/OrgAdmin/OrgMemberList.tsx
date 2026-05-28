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
import { clearOrganizationUserList, fetchOrganizationUserList } from "../../store/slices/Auth/OrgListSlice";
import { authApi } from "../../utils/api";
import siteConfig from "../../utils/siteConfig";
import { toast } from "react-toastify";
import axios from "axios";
import CustomPagination from "../../components/CustomPagination";

// Define the type for an Org Admin record
interface OrgAdmin {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  org_name: string;
  is_verified: boolean;
  created_at: string;
  organization?: {
    id: number;
    name: string;
  }
}

const OrgMemberList: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const {
    data: orgMembers,
    loading,
    pagination
  } = useSelector((state: RootState) => state.orgUserlist);


  useEffect(() => {
    dispatch(fetchOrganizationUserList({ page: currentPage, per_page: pageSize }));
    return () => {
      dispatch(clearOrganizationUserList());
    };
  }, [dispatch, currentPage, pageSize]);

  const totalPages = pagination?.last_page || 1;
  console.log("total pages", totalPages);

  // const orgAdmins = orgMembers?.filter(user => user.role === "org_admin") || [];
  // console.log("org admins", orgAdmins);


  // format date string to DD-MM-YYYY
  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleNavigate = (id?: number) => {
    navigate(
      id
        ? `/app/organization-admin/update/${id}`
        : "/app/organization-admin/add"
    );
  };

  const handleEdit = (id: number) => {
    navigate(`/app/organization-admin/update/${id}`);
  };

  const handleDelete = async (id: number) => {
    alert("Are you sure you want to delete this user?");
    try {
      if (id) {
        const response = await authApi.delete(
          `${siteConfig.DELETE_ORG_EMPLOYEE}/${id}`
        );
        console.log("delete response", response);
        if (response?.status === 200 || response?.status === 201) {
          toast.success(
            response?.data?.message || "User deleted successfully"
          );
          dispatch(fetchOrganizationUserList({ page: currentPage, per_page: pageSize }) );
        }
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error?.response?.data?.message ||
          "Failed to delete user. Please try again."
        );
      }
    }
  };

  const renderActions = (id: number) => {
    const actions = ["edit", "delete"];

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
      render: (_: string | number, row: OrgAdmin) =>
        renderActions(row.id),
    },
    {
      header: "Name",
      accessor: "name",
      render: (_: string, row: OrgAdmin) => row.name,
    },
    {
      header: "Email",
      accessor: "email",
      render: (_: string, row: OrgAdmin) => row.email,
    },
    {
      header: "Phone",
      accessor: "phone",
      render: (_: string, row: OrgAdmin) => row.phone,
    },
    {
      header: "Organization Name",
      accessor: "org_name",
      render: (_: string, row: OrgAdmin) => row?.organization?.name || 'N/A',
    },
    {
      header: "Role",
      accessor: "role",
      render: (_: string, row: OrgAdmin) => row.role,
    },
    {
      header: "Joining Date",
      accessor: "created_at",
      render: (_: string, row: OrgAdmin) => formatDate(row.created_at),
    },
    // {
    //   header: "Verified",
    //   accessor: "is_verified",
    //   render: (value: boolean) =>
    //     value ? (
    //       <span className="text-green-600 dark:text-green-400 font-medium">
    //         Yes
    //       </span>
    //     ) : (
    //       <span className="text-red-600 dark:text-red-400 font-medium">No</span>
    //     ),
    // },
  ];

  return (
    <>
      <Breadcrumb pageName="Organization Member List" />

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
            <CustomTable columns={columns} data={orgMembers} />
          )}
        </div>
      </div>
    </>
  );
};

export default OrgMemberList;
