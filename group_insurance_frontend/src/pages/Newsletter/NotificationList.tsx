import { useEffect } from 'react';
import moment from 'moment';
import { BsBellFill } from 'react-icons/bs';
import Notice from '../../components/ui/notice/Notice';
import CustomTable from '../../components/ui/table/CustomTable';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/storeRout';
import { fetchNotifications } from '../../store/slices/Auth/NotificationSlice';

const NotificationList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data: notifications = [], loading } = useSelector(
    (state: RootState) => state.fetchNotifications
  );

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const columns = [
    {
      header: 'Message',
      accessor: 'message',
      render: (_: any, row: any) => row.message,
    },
    {
      header: 'Type',
      accessor: 'type',
    },
    {
      header: 'Read Status',
      accessor: 'is_read',
      render: (_: any, row: any) => (row.is_read ? 'Read' : 'Not Read'),
    },
    {
      header: 'Date',
      accessor: 'created_at',
      render: (_: any, row: any) =>
        moment(row.created_at).format('MMM D, YYYY h:mm A'),
    },
  ];

  const renderMobileCard = (item: any, index: number) => (
    <div
      key={index}
      className={`rounded-lg border p-4 shadow-sm ${
        item.is_read ? 'bg-gray-100 dark:bg-meta-4' : 'bg-blue-50 dark:bg-blue-900'
      }`}
    >
      <div className="text-sm font-medium text-black dark:text-white">
        {item.message}
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
        {moment(item.created_at).format('MMM D, YYYY h:mm A')}
      </div>
    </div>
  );

  return (
    <div className="mx-auto mt-6 p-4 sm:p-6 bg-white dark:bg-boxdark dark:border dark:border-strokedark rounded-2xl shadow-lg overflow-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-black dark:text-white flex items-center gap-2">
          <BsBellFill /> Notifications
        </h2>
      </div>

      {loading ? (
        <Notice message="Loading notifications..." />
      ) : notifications.length === 0 ? (
        <Notice type="error" message="No notifications found." />
      ) : (
        <>
          {/* Desktop View */}
          <div className="hidden sm:block">
            <CustomTable columns={columns} data={notifications} />
          </div>

          {/* Mobile View */}
          <div className="sm:hidden space-y-4">
            {notifications.map(renderMobileCard)}
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationList;
