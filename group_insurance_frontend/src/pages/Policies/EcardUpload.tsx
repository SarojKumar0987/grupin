import React, { useEffect, useState } from "react";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import Button from "../../components/ui/button/CustomButton";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchOrganizationList } from "../../store/slices/Auth/OrganisationList";
// import { MemerDetailsByOrgId } from "../../store/slices/Auth/MemberDetailsOrgID";
import { fetchPolicyDetails } from "../../store/slices/Auth/PolicyListById";
import UploadEcard from "../../components/ui/custom/UploadECard";
import CustomTable from "../../components/ui/table/CustomTable";
import Notice from "../../components/ui/notice/Notice";
import { fetchMembersByOrgId } from "../../store/slices/Auth/MemberDetailsOrgID";
import { useNavigate } from "react-router";
import ActionIconWithTooltip from "../../components/ui/ActionIconWithTooltip";
import { actionIcons } from "../../components/ui/CustomAction";
import { formatDate } from "../../utils/CommonUtilityFunction";
import { IMG_URL } from "../../utils/siteConfig";
import CustomPagination from "../../components/CustomPagination";
// import CustomUploadXLS from "../../components/ui/custom/UploadCSV";

const EcardUpload: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [org_id, setOrgId] = useState<number>();
  const [policy_id, setpolicy_id] = useState<number>();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [search, setSearch] = useState<string>("");

  const { members, loading, pagination } = useSelector(
    (state: RootState) => state.memberDetailsOrgID,
  );
  const { policies } = useSelector((state: RootState) => state.getPolicyOrgID);

  const { data } = useSelector((state: RootState) => state.organization);

  useEffect(() => {
    dispatch(fetchOrganizationList());
    if (org_id) {
      dispatch(
        fetchMembersByOrgId({
          id: Number(org_id),
          page: currentPage,
          perPage: pageSize,
          search: search,
        }),
      );
      dispatch(fetchPolicyDetails(org_id));
    }
    // dispatch(fetchMemberById())
  }, [dispatch, org_id, currentPage, pageSize, search]);

  useEffect(() => {
    if (data.length > 0 && !org_id) {
      setOrgId(data[0].id); // select first organization by default
    }
  }, [data, org_id]);

  // console.log("org_id", org_id)

  const handleNavigate = (id?: any, action?: "view" | "edit") => {
    const searchParams = new URLSearchParams();
    if (id) searchParams.append("id", id);
    if (action) searchParams.append("action", action);

    navigate({
      pathname: "/app/member-master/add-member",
      search: searchParams.toString(), // results in "?id=123"
    });
  };

  const renderActions = (id: number) => {
    const actions = [
      { name: "edit", condition: true },
      { name: "view", condition: true },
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
              onClick={() => handleNavigate(id, action.name as "view" | "edit")}
              icon={actionIcons[action.name]}
            />
          ))}
      </div>
    );
  };

  const filteredMembers = loading
    ? []
    : policy_id
      ? members.filter(
          (member) =>
            ("policy_id" in member && member.policy_id === policy_id) ||
            member.policy?.id === policy_id,
        )
      : members;

  // console.log("filtered members: ", filteredMembers);

  const Organization = data.map((org) => ({
    label: org.name,
    value: org.id,
  }));

  const totalPages = pagination?.last_page || 1;

  const policyOptions = policies.map((policy: any) => ({
    label: `${policy.name ?? "Unnamed Policy"} (${policy.type})`,
    value: policy.id,
  }));

  const isOrgSelected = !!org_id;
  const hasData = filteredMembers.length > 0;
  const isSearchApplied = search.trim().length > 0;

  const renderMobileCard = (data: any, idx: number) => {
    const details = data || {};

    return (
      <div
        key={idx}
        className="mb-6 rounded-lg border p-6 shadow-md bg-white dark:border-strokedark dark:bg-boxdark"
      >
        {[
          { label: "Member ID", value: details?.id ?? "—" },
          { label: "Employee Code", value: details?.employee_code ?? "—" },
          { label: "Organization", value: details?.organization_name ?? "—" },
          { label: "User Name", value: details?.user_name ?? "—" },
          { label: "Policy Type", value: details?.policy_type ?? "—" },
          {
            label: "Status",
            value: details?.status,
          },
          {
            label: "Created At",
            value: details?.created_at ? formatDate(details.created_at) : "—",
          },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex justify-between text-sm text-black dark:text-white mb-2"
          >
            <span className="text-gray-500">{label}:</span>
            <span>{value}</span>
          </div>
        ))}
        {details?.ecard_url && (
          <div className="mt-3">
            <a
              href={`${IMG_URL}/${details.ecard_url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              View / Download E-Card
            </a>
          </div>
        )}
      </div>
    );
  };

  const columns = [
    {
      header: "Actions",
      accessor: "id",
      render: (_: any, row: any) => renderActions(row.id),
    },
    {
      header: "Member ID",
      accessor: "member_number",
      render: (_: any, row: any) => row?.member_number ?? "",
    },
    {
      header: "Employee Code",
      accessor: "employee_code",
      render: (value: any) => value ?? "—",
    },
    {
      header: "Organization",
      accessor: "organization_name",
      render: (_: any, row: any) => row?.organization_name ?? "—",
    },
    {
      header: "User Name",
      accessor: "user",
      render: (_: any, row: any) => row?.user_name ?? "—",
    },
    {
      header: "Policy Type",
      accessor: "policy",
      render: (_: any, row: any) => row?.policy_type ?? "—",
    },
    {
      header: "E-Card",
      accessor: "ecard_url",
      render: (_: any, row: any) =>
        row.ecard_url ? (
          <a
            href={`${IMG_URL}/${row.ecard_url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 underline"
          >
            View / Download
          </a>
        ) : (
          "—"
        ),
    },
    {
      header: "Status",
      accessor: "status",
      render: (value: any) =>
        value === "active" ? (
          <span className="text-green-600 font-medium">{value}</span>
        ) : (
          <span className="text-red-600 font-medium">{value}</span>
        ),
    },
    {
      header: "Created At",
      accessor: "created_at",
      render: (value: string) => formatDate(value),
    },
  ];

  // console.log("org_id: ", org_id);
  // console.log("policy_id: ", policy_id);

  return (
    <>
      <Breadcrumb pageName="Upload E-Card" />
      <div className="flex flex-wrap justify-end sm:justify-end items-center w-full sm:w-auto mb-4">
        <Button
          name="Upload E-Card"
          onClick={() => setIsUploadModalOpen(true)}
          disabled={!org_id}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-6 mb-2">
        <div>
          <label className="mb-2.5 block font-medium text-black dark:text-white">
            Select Organization
          </label>
          <div className="bg-transparent dark:bg-form-input">
            <select
              value={org_id ?? ""}
              onChange={(e) => setOrgId(Number(e.target.value))}
              className="relative w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition 
                 focus:border-primary active:border-primary 
                 dark:border-form-strokedark dark:bg-form-input 
                 text-black dark:text-white"
            >
              <option value="" disabled>
                Select Organization
              </option>

              {Organization.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="mb-2.5 block font-medium text-black dark:text-white">
            Select Policy
          </label>
          <div className="bg-transparent dark:bg-form-input">
            <select
              value={policy_id ?? ""}
              onChange={(e) => {
                const value = e.target.value;
                setpolicy_id(value ? Number(value) : undefined);
                setSearch("");
                setCurrentPage(1);
              }}
              className="relative w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition 
                 focus:border-primary active:border-primary 
                 dark:border-form-strokedark dark:bg-form-input 
                 text-black dark:text-white"
            >
              <option value="" disabled>
                Select Policy
              </option>

              {policyOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      {isOrgSelected && (
        <div className="mb-4">
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            onPageChange={(page) => setCurrentPage(page)}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            searchValue={search}
            onSearchChange={(value) => {
              setSearch(value);
              setCurrentPage(1);
            }}
          />
        </div>
      )}
      <div className="flex flex-col gap-10">
        {/* Desktop Table with Horizontal Scroll */}
        <div className="hidden sm:block rounded-sm border bg-white px-5 py-6 shadow-default dark:border-gray-700 dark:bg-gray-900">
          {loading ? (
            <Notice message="Member Data Loading..." type="info" />
          ) : !isOrgSelected ? (
            <Notice message="Please Select Organisation" type="warning" />
          ) : hasData ? (
            <CustomTable columns={columns} data={filteredMembers} />
          ) : (
            <Notice
              message={
                isSearchApplied ? "No data found" : "No members available"
              }
              type="info"
            />
          )}
        </div>
        {/* Mobile Cards */}
        <div className="sm:hidden">
          {loading ? (
            <Notice message="Member Data Loading..." type="info" />
          ) : !isOrgSelected ? (
            <Notice type="warning" message="Please Select Organisation" />
          ) : hasData ? (
            filteredMembers.map(renderMobileCard)
          ) : (
            <Notice
              type="info"
              message={
                isSearchApplied ? "No data found" : "No members available"
              }
            />
          )}
        </div>
      </div>
      {isUploadModalOpen && org_id && policy_id && (
        <div className="z-10">
          <UploadEcard
            org_id={org_id}
            policy_id={policy_id}
            closeModal={() => setIsUploadModalOpen(false)}
            handleUploadSuccess={() => {
              // Refresh or fetch updated data
              console.log("E-Card PDFs uploaded successfully!");
            }}
          />
        </div>
      )}
    </>
  );
};

export default EcardUpload;
