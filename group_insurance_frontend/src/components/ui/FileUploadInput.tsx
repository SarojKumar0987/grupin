import { useField, useFormikContext } from "formik";
import { useRef } from "react";
import toast from "react-hot-toast";

export const formatDuration = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
};

interface Props {
  name: string;
  label: string;
  docUrl?: string;
  onFileSelected?: (
    file: File,
    setFieldValue: (field: string, value: any) => void
  ) => void;
}

const FileUploadInput = ({ name, label, docUrl, onFileSelected }: Props) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];

    if (!file) return;

    // Reset input value to allow re-selecting the same file
    e.target.value = "";

    // XLS-only validation
    if (name === "XLSFile") {
      if (
        file &&
        !(
          file.type === "application/vnd.ms-excel" ||
          file.type ===
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        )
      ) {
        toast.error("Please upload a valid Excel file (.xls or .xlsx).");
        e.target.value = "";
        return;
      }
    }

    if (name === "uploadFile") {
      if (file && file.size > 20 * 1024 * 1024) {
        toast.error("File size exceeds 20MB limit.");
        e.target.value = ""; // Clear the input
        return;
      }
      if (file.type.startsWith("video/")) {
        const video = document.createElement("video");
        video.preload = "metadata";

        video.onloadedmetadata = function () {
          window.URL.revokeObjectURL(video.src);
          const durationInSeconds = video.duration;

          const formattedDuration = formatDuration(durationInSeconds);

          //  Save both file and duration
          setFieldValue(name, file);
          setFieldValue("duration", formattedDuration);
        };

        video.onerror = function () {
          toast.error("Unable to read video metadata.");
        };

        video.src = URL.createObjectURL(file);
        return;
      }
    }

    if (name === "pdf") {
      if (file && file.size > 5 * 1024 * 1024) {
        toast.error("File size exceeds 5MB limit.");
        e.target.value = ""; // Clear the input
        return;
      }
    }

    if (name === "document_url") {
      if (file && file.size > 2 * 1024 * 1024) {
        toast.error("File size exceeds 2048KB limit.");
        e.target.value = ""; // Clear the input
        return;
      }
    }

    // If parent passed a file callback (e.g. to parse Excel) call it with setFieldValue
    if (file && onFileSelected) {
      onFileSelected(file, setFieldValue);
    }

    if (file) setFieldValue(name, file);
  };

  return (
    // <div className="mb-4 w-full max-w-md">
    <div className="mb-1 sm:mb-4">
      <div className="flex justify-between mb-2">
        <label className="font-medium text-black dark:text-white">
          {label}
        </label>
        {docUrl && (
          <button
            type="button"
            onClick={() => window.open(docUrl, "_blank")}
            className="text-sm text-blue-600 hover:underline"
          >
            View Doc
          </button>
        )}
      </div>

      <div className="relative w-full cursor-pointer rounded border border-dashed border-primary bg-gray px-4 py-6 dark:bg-meta-4">
        <input
          ref={inputRef}
          type="file"
          accept={
            name === "csvFile" || name === "csvSelect"
              ? ".csv"
              : name === "uploadFile"
              ? "video/mp4,video/x-msvideo,video/quicktime"
              : name === "pdf"
              ? ".pdf"
              : name === "XLSFile"
              ? ".xls,.xlsx"
              : name === "document_url"
              ? ".pdf"
              : "image/*"
          }
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleChange}
        />
        <div className="flex flex-col items-center text-center space-y-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border bg-white dark:bg-boxdark">
            {/* Upload Icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 9.3a.67.67 0 01.67.67v2.67c0 .18.07.35.2.47.12.13.3.2.47.2h9.33c.18 0 .35-.07.47-.2.13-.12.2-.3.2-.47V10a.67.67 0 111.33 0v2.67a2 2 0 01-2 2H3.33a2 2 0 01-2-2V10a.67.67 0 01.67-.67z"
                fill="#3C50E0"
              />
              <path
                d="M7.53 1.53a.67.67 0 01.94 0l3.34 3.33a.67.67 0 01-.94.94L8 2.94 5.14 5.8a.67.67 0 01-.94-.94L7.53 1.53z"
                fill="#3C50E0"
              />
              <path
                d="M8 1.33a.67.67 0 01.67.67v8a.67.67 0 11-1.33 0v-8A.67.67 0 018 1.33z"
                fill="#3C50E0"
              />
            </svg>
          </span>
          <p>
            <span className="text-primary font-medium">Click to upload</span> or
            drag and drop
          </p>
          <p className="text-sm text-gray-500">
            {name === "XLSFile" || name === "xlsx"
              ? "XLS or XLSX only"
              : name === "profilePic"
              ? "PNG or JPG"
              : name === "logo"
              ? "PNG or SVG"
              : name === "uploadFile"
              ? "MP4, AVI or MOV"
              : name === "pdf"
              ? "PDF only"
              : name === "document_url"
              ? "PDF only"
              : name === "file"
              ? "PDF, JPG or CSV"
              : "PNG, JPG or PDF"}
          </p>
          {name !== "XLS" && name !== "XLSX" && name !== "XLSFile" && (
            <p className="text-sm text-gray-400">
              {name === "logo"
                ? "(File size up to 50KB)"
                : name === "uploadFile"
                ? "(MAX, 20MB)"
                : name === "pdf"
                ? "(MAX, 5MB)"
                : name === "document_url"
                ? "(MAX, 2048KB)"
                : name === "file"
                ? "(max, 500KB)"
                : "(max, 800 x 800px)"}
            </p>
          )}
        </div>
      </div>

      {meta.touched && meta.error && (
        <p className="text-sm text-red-500 mt-1">{meta.error}</p>
      )}
      {name === "XLSSelect" &&
      field.value &&
      typeof field.value === "object" ? (
        <></>
      ) : (
        field.value &&
        typeof field.value === "object" && (
          <p className="text-sm text-green-600">{field.value.name}</p>
        )
      )}
    </div>
  );
};

export default FileUploadInput;
