import React, { useRef, useState } from "react";
import { toast } from "react-hot-toast";

interface UploadFileInputProps {
  name: string;
  label?: string;
  multiple?: boolean;
  accept?: string;
  onFileSelected: (files: File | File[]) => void;
  docUrl?: string;
}

const UploadFileInput: React.FC<UploadFileInputProps> = ({
  name,
  label = "Click to upload multiple PDFs",
  multiple = false,
  accept = "application/pdf",
  onFileSelected,
  docUrl,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedCount, setSelectedCount] = useState<number>(0);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const MAX_FILE_SIZE =
    name === "document_url" ? 2 * 1024 * 1024 : 10 * 1024 * 1024; // 2MB or 10MB

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) {
      // User canceled selection
      setIsPickerOpen(false);
      return;
    }

    // Validate only PDFs
    const invalidFiles = files.filter((file) => file.type !== "application/pdf");
    if (invalidFiles.length > 0) {
      toast.error("Only PDF files are allowed!");
      e.target.value = "";
      setIsPickerOpen(false);
      return;
    }

    // Validate file size dynamically
    const oversizedFiles = files.filter((file) => file.size > MAX_FILE_SIZE);
    if (oversizedFiles.length > 0) {
      toast.error(
        `One or more files exceed the ${MAX_FILE_SIZE / (1024 * 1024)} MB size limit!`
      );
      e.target.value = "";
      setIsPickerOpen(false);
      return;
    }

    setSelectedCount(files.length);
    if (multiple) onFileSelected(files);
    else onFileSelected(files[0]);

    // Reset input so user can reselect same file later
    e.target.value = "";
    setIsPickerOpen(false);
  };

  const handleBoxClick = () => {
    if (isPickerOpen) return; // Prevent re-trigger
    setIsPickerOpen(true);
    inputRef.current?.click();
  };

  return (
    <div>
      {/* Label and "View Doc" */}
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

      {/* Upload Box */}
      <div
        className="relative w-full cursor-pointer rounded border border-dashed border-primary bg-gray px-4 py-6 dark:bg-meta-4 hover:bg-gray-50 dark:hover:bg-graydark transition-all duration-200"
        onClick={handleBoxClick}
      >
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          multiple={multiple}
          accept={accept}
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={handleFileChange}
          onClick={(e) => e.stopPropagation()} // <--- prevents bubbling up
        />

        <div className="flex flex-col items-center text-center space-y-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border bg-white dark:bg-boxdark">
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
            <span className="text-primary font-medium">{label}</span>
          </p>
          <p className="text-sm text-gray-500">
            PDF only (Max size: {MAX_FILE_SIZE / (1024 * 1024)} MB each)
          </p>
          {multiple && (
            <p className="text-xs text-gray-400">
              (You can select multiple files)
            </p>
          )}
        </div>
      </div>

      {/* Selected files info */}
      {selectedCount > 0 && (
        <p className="mt-2 text-sm text-gray-700">
          <strong>{selectedCount}</strong>{" "}
          {selectedCount === 1 ? "file selected" : "files selected"}
        </p>
      )}
    </div>
  );
};

export default UploadFileInput;
