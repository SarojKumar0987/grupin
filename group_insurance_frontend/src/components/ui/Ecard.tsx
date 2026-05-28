import { IconType } from "react-icons";

interface ECardListProps<T> {
  loading: boolean;
  data: T[]; // can be any shape
  fields: { label: string; key: keyof T; capitalize?: boolean }[]; // what to show
  onView: (ecardUrl: string, item: T) => void;
  onEdit?: (item: T) => void;
  editIcon?: IconType; // optional icon component, e.g. FaEdit
  ecardUrlKey: keyof T; // key name for ecard URL
}

const ECard = <T extends Record<string, any>>({
  loading,
  data,
  fields,
  onView,
  onEdit,
  editIcon: EditIcon,
  ecardUrlKey,
}: ECardListProps<T>) => {
  return (
    <div className="p-6">
      {loading ? (
        <div className="text-center text-gray-500 dark:text-gray-400 py-10">Loading...</div>
      ) : data.length === 0 ? (
        <div className="text-center text-gray-500 dark:text-gray-400 py-10">
          No E-Cards available
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((item, index) => (
            <div
              key={item.id || index}
              className="border rounded-2xl shadow-md p-5 flex flex-col justify-between group relative bg-white dark:bg-gray-800"
            >
              <div className="flex justify-between items-start">
                <div>
                  {fields.map(({ label, key, capitalize }) => (
                    <p key={String(key)} className="text-sm text-gray-700 dark:text-gray-300 mb-1">
                      <span className="font-medium">{label}: </span>
                      <span
                        className={`${
                          capitalize ? "capitalize" : ""
                        } text-gray-600 dark:text-gray-400`}
                      >
                        {item[key] ?? "N/A"}
                      </span>
                    </p>
                  ))}
                </div>

                {EditIcon && onEdit && (
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-500 opacity-0 group-hover:opacity-100 transition"
                    title="Edit"
                  >
                    <EditIcon size={18} />
                  </button>
                )}
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onView(item[ecardUrlKey], item)}
                  className="w-full bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition"
                >
                  View / Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ECard;
