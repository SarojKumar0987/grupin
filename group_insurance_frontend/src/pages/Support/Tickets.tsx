import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlusCircle } from "react-icons/fa";
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb";
import { actionIcons } from "../../components/ui/CustomAction";
import Button from "../../components/ui/button/CustomButton";
import CustomTable from "../../components/ui/table/CustomTable";
import { getRoleTitle } from "../../utils/CommonUtilityFunction";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchTickets } from "../../store/slices/Auth/GetAllTicketSlice";
import CustomPagination from "../../components/CustomPagination";

const Tickets: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10)

  const { data: tickets, loading, pagination } = useSelector(
    (state: RootState) => state.fetchTickets
  );

  useEffect(() => {
    dispatch(fetchTickets({ page: currentPage, perPage: pageSize }));
  }, [dispatch,pageSize,currentPage]);

  const totalPages = pagination?.last_page || 0;

  const role = getRoleTitle();

  const handleNavigate = (id?: any) => {
    navigate(id ? `/app/chat/${id}` : "/app/support/tickets-form");
  };

  console.log("tickets: ", tickets);

  const renderActions = (id: any) => {
    return (
      <div className="flex items-center space-x-3.5">
        {["chat"].map((action) => (
          <button
            key={action}
            onClick={() => handleNavigate(id)}
            className="hover:text-primary"
          >
            {actionIcons[action]}
          </button>
        ))}
      </div>
    );
  };

  const renderMobileCard = (ticket: any, idx: number) => (
    <div
      key={idx}
      className="mb-6 rounded-lg border p-6 shadow-md bg-white dark:border-strokedark dark:bg-boxdark"
    >
      {[
        { label: "Subject", value: ticket.subject },
        { label: "Priority", value: ticket.priority },
        {
          label: "Status",
          value: ticket.status,
        },
        { label: "Created At", value: ticket.created_at },
      ].map(({ label, value }) => (
        <div
          key={label}
          className="flex justify-between text-sm text-black dark:text-white mb-2"
        >
          <span className="text-gray-500">{label}:</span>
          <span>{value}</span>
        </div>
      ))}

      {/* Action Buttons */}
      <div className="mt-4 pt-3 flex justify-end">
        {renderActions(ticket.id)}
      </div>
    </div>
  );

  const columns = [
    {
      header: "Actions",
      accessor: "id",
      render: (_: any, row: any) => renderActions(row.id),
    },
    { header: "Subject", accessor: "subject" },
    { header: "Priority", accessor: "priority" },
    {
      header: "Status",
      accessor: "status",
      render: (_: any, row: any) => row.status,
    },
    {
      header: "Created At",
      accessor: "created_at",
      render: (_: any, row: any) => row.created_at,
    },
  ];

  return (
    <>
      <Breadcrumb pageName="Ticket List" />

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

      <div className="flex justify-end items-center mb-4 flex-wrap gap-2">
        <div className="flex flex-wrap justify-end sm:justify-start items-center w-full sm:w-auto">
          {/* <Button
            name={isFilterVisible ? "Hide Filters" : "Show Filters"}
            icons={<FaFilter />}
            onClick={() => setIsFilterVisible((prev) => !prev)}
          /> */}
          {(role === "employee" || role === "org_admin") && (
            <Button
              name="Add New"
              icons={<FaPlusCircle />}
              onClick={() => handleNavigate()}
            />
          )}
        </div>
      </div>

      <div className="flex flex-col gap-10">
        {/* Desktop Table */}
        <div className="hidden sm:block rounded-sm border bg-white px-5 py-6 shadow-default dark:border-strokedark dark:bg-boxdark">
          {loading ? (
            <p className="text-center py-4">Loading...</p>
          ) : (
            <CustomTable columns={columns} data={tickets} />
          )}
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden">{tickets.map(renderMobileCard)}</div>
      </div>
    </>
  );
};

export default Tickets;
