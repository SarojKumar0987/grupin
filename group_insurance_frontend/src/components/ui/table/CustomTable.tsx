import React from "react";

interface Column {
  header: string;
  accessor: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface CustomTableProps {
  columns: Column[];
  data: any[];
  rowClassName?: (row: any, index: number) => string;
}

const CustomTable: React.FC<CustomTableProps> = ({
  columns,
  data,
  rowClassName,
}) => {
  return (
    <div className="overflow-x-auto rounded-md border border-gray-200 dark:border-gray-700">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="bg-gray-100 dark:bg-gray-800 text-left">
            {columns.map((col) => (
              <th
                key={col.accessor}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-900">
          {data.map((row, idx) => (
            <tr
              key={idx}
              className={`border-b border-gray-200 dark:border-gray-700 ${
                rowClassName ? rowClassName(row, idx) : ""
              }`}
            >
              {columns.map((col) => (
                <td
                  key={col.accessor}
                  className="px-4 py-2 text-sm text-gray-800 dark:text-gray-300 whitespace-nowrap"
                >
                  {col.render
                    ? col.render(row[col.accessor], row)
                    : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomTable;
