import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/storeRout';
import Notice from '../../components/ui/notice/Notice';
import CustomTable from '../../components/ui/table/CustomTable';
import { fetchNewsletters } from '../../store/slices/Auth/GetNewsLetter';
import CustomPagination from '../../components/CustomPagination';

const NewsLetterList = () => {
    const dispatch = useDispatch<AppDispatch>();
    const [currentPage, setCurrentPage] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(10)
    const { newsletters, loading, pagination } = useSelector(
        (state: RootState) => state.newsletter
    );

    useEffect(() => {
        // Dispatch action to fetch newsletters
        dispatch(fetchNewsletters({ page: 1, per_page: 10 }));
    }, [dispatch]);

    console.log("newsletters", newsletters);
    const totalpage = pagination?.last_page || 0;
    const data = newsletters

    const renderStatusBadge = (status: string) => {
        let colorClasses = "";

        switch (status?.toLowerCase()) {
            case "unsubscribe":
                colorClasses = "bg-red-100 text-red-700 border border-red-300";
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
        },

        {
            header: "Email",
            accessor: "email",
        },
        {
            header: "Status",
            accessor: "status",
            render: (_: any, row: any) => renderStatusBadge(row.status),
        },
    ];

    const renderMobileCard = (item: any, index: number) => (
        <div
            key={index}
            className={`rounded-lg border p-4 shadow-sm ${item.id ? 'bg-gray-100 dark:bg-meta-4' : 'bg-blue-50 dark:bg-blue-900'
                }`}
        >
            <div className="text-sm font-medium mb-4 text-black dark:text-white">
                {item.email}
            </div>
            {renderStatusBadge(item.status)}
        </div>
    );

    return (
        <div>
            <div className='mb-4'>
                <CustomPagination
                    currentPage={currentPage}
                    totalPages={totalpage}
                    pageSize={pageSize}
                    onPageChange={(page) => setCurrentPage(page)}
                    onPageSizeChange={(size) => {
                        setPageSize(size);
                        setCurrentPage(1); // Reset to first page when size changes
                    }}
                />
            </div>
            {loading ?
                (<Notice message='Loading' type='info' />) :
                (
                    <div>
                        <div className='hidden sm:block '>
                            <CustomTable columns={columns} data={data} />
                        </div>
                        {/* Mobile View */}
                        <div className="sm:hidden space-y-4">
                            {data.map(renderMobileCard)}
                        </div>
                    </div>
                )
            }

        </div>
    )
}

export default NewsLetterList
