import React from "react";
import CustomPopup from "../CustomPopUp/CustomPopup";
import { IMG_URL } from "../../utils/siteConfig";

interface FileViewerProps {
  isOpen: boolean;
  filePath: string;
  onClose: () => void;
}

const FileViewer: React.FC<FileViewerProps> = ({
  isOpen,
  filePath,
  onClose,
}) => {
  if (!filePath) return null;

  const fileUrl = `${IMG_URL}/${filePath}`;
  const ext = filePath.split(".").pop()?.toLowerCase();
  const isPDF = ext === "pdf";
  const isVideo = ["mp4", "webm", "ogg"].includes(ext || "");

  return (
    <CustomPopup
      isOpen={isOpen}
      onClose={onClose}
      title="File Preview"
      showSaveButton={false}
      showCancelButton={false}
      isForm={false}
      className="max-w-lg w-full"
    >
      {isPDF ? (
        <iframe
          src={`https://docs.google.com/gview?url=${fileUrl}&embedded=true`}
          className="w-full rounded"
          style={{ height: "400px" }}
          title="PDF Viewer"
        />
      ) : isVideo ? (
        <video
          controls
          className="w-full rounded"
          preload="metadata"
          style={{ maxHeight: "400px" }}
        >
          <source src={fileUrl} type={`video/${ext}`} />
          Your browser does not support the video tag.
        </video>
      ) : (
        <p className="text-red-500 font-medium">Unsupported file type: {ext}</p>
      )}
    </CustomPopup>
  );
};

export default FileViewer;
