import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlusCircle } from "react-icons/fa";
// import { FaFilter } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import Button from "../../components/ui/button/CustomButton";
import CustomTable from "../../components/ui/table/CustomTable";
import siteConfig, { IMG_URL } from "../../utils/siteConfig";
import { actionIcons } from "../../components/ui/CustomAction";
import ActionIconWithTooltip from "../../components/ui/ActionIconWithTooltip";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchOrganizations } from "../../store/slices/Auth/OrganizationSlice";
import CustomPagination from "../../components/CustomPagination";
import { authApi } from "../../utils/api";
import { toast } from "react-toastify";
import axios from "axios";

const OrganizationList: React.FC = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  // const [isFilterVisible, setIsFilterVisible] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();

  const {
    data: organizations,
    loading,
    error,
    pagination
  } = useSelector((state: RootState) => state.organizationNew);

  useEffect(() => {
    dispatch(fetchOrganizations({ page: currentPage, perPage: pageSize }));
  }, [dispatch,pageSize, currentPage]);

  const totalPages = pagination?.last_page || 0;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB");

  const handleNavigate = () => navigate("/app/organization/add-organization");

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this organization?")) {
      try {
            if (id) {
              const response = await authApi.delete(
                `${siteConfig.DELETE_ORGANIZATION}/${id}`
              );
              console.log("delete response", response);
              if (response?.status === 200 || response?.status === 201) {
                toast.success(response?.data?.message || "Organization deleted successfully");
                  dispatch(fetchOrganizations({ page: currentPage, perPage: pageSize }));
              }
            }
          } catch (error) {
            console.error("Error deleting organization:", error);
            if (axios.isAxiosError(error)) {
              toast.error(
                error?.response?.data?.message ||
                  "Failed to delete organization. Please try again."
              );
            }
          }
    }
  };

  const handleEdit = (id: number) => {
    navigate(`/app/organization/add-organization/${id}`);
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

  const columns = [
    {
      header: "Actions",
      accessor: "id",
      render: (_: string | number, row: any) => renderActions(row.id),
    },
    {
      header: "Logo",
      accessor: "logo_url",
      render: (val: string, row: any) =>
        val ? (
          <img
            src={val.startsWith("http") ? val : `${IMG_URL}/${val}`}
            alt={`${row.name} Logo`}
            className="w-12 h-12 object-cover rounded-full border border-gray-300 shadow-sm"
          />
        ) : (
          <span className="text-gray-400 italic">No Logo</span>
        ),
    },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "contact_person_email" },
    { header: "Phone", accessor: "contact_person_phone" },
    { header: "City", accessor: "city" },
    { header: "State", accessor: "state" },
    { header: "Contact Person", accessor: "contact_person_name" },
    {
      header: "Created At",
      accessor: "created_at",
      render: (val: string) => formatDate(val),
    },
    {
      header: "Status",
      accessor: "status",
      render: (val: string) => (
        <span
          className={`font-medium ${val?.toLowerCase() === "active"
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
            }`}
        >
          {val}
        </span>
      ),
    },
  ];

  return (
    <>
      <Breadcrumb pageName="Organization List" />

      <div className="flex justify-end items-center mb-4 flex-wrap gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {/* <Button
            name={isFilterVisible ? "Hide Filters" : "Show Filters"}
            icons={<FaFilter />}
            onClick={() => setIsFilterVisible((prev) => !prev)}
          /> */}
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
        <div className="hidden sm:block rounded-md border bg-white px-5 py-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
          {loading ? (
            <p className="text-center py-4">Loading...</p>
          ) : error ? (
            <p className="text-center text-red-500 py-4">{error}</p>
          ) : (
            <CustomTable columns={columns} data={organizations} />
          )}
        </div>
      </div>
    </>
  );
};

export default OrganizationList;
