import React, { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import insLogo from "../../images/logo/group_insurance_logo.png";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import FileViewer from "../Popup/FileViewer";

const QrPage: React.FC = () => {
  const qrUrl = "https://your-insurance-site.com/policy-details";
  const qrRef = useRef<HTMLDivElement>(null);
  const [isViewerOpen, setIsViewerOpen] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<any>("");

  // Download as JPG
  const downloadAsImage = async () => {
    if (!qrRef.current) return;
    const canvas = await html2canvas(qrRef.current);
    const link = document.createElement("a");
    link.download = "insurance-qr.jpg";
    link.href = canvas.toDataURL("image/jpeg", 1.0);
    link.click();
  };

  // Download as PDF
  const downloadAsPDF = async () => {
    if (!qrRef.current) return;
    const canvas = await html2canvas(qrRef.current);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);

    // center align on A4
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 20, pdfWidth, pdfHeight);
    pdf.save("insurance-qr.pdf");
  };

  const handleClose = () => {
    setIsViewerOpen(false);
    setSelectedFile("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={insLogo} alt="Insurance Logo" className="h-16" />
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Insurance QR Code
        </h1>
        <p className="text-gray-600 mb-6 text-sm">
          Scan this QR to access your insurance details securely.
        </p>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div
            ref={qrRef}
            className="bg-gray-50 p-4 rounded-xl shadow-inner inline-block"
          >
            <QRCodeCanvas value={qrUrl} size={220} />
          </div>
        </div>

        {/* Info */}
        <p className="text-gray-500 text-xs mb-6">
          Works with any standard QR scanner on mobile devices.
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <a
            href={qrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-block py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Open Insurance Link
          </a>
          <button
            onClick={downloadAsImage}
            className="w-full py-3 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
          >
            Download as JPG
          </button>
          <button
            onClick={downloadAsPDF}
            className="w-full py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
          >
            Download as PDF
          </button>
        </div>
      </div>

      {/* FileViewer popup */}
      <FileViewer
        isOpen={isViewerOpen}
        filePath={selectedFile}
        onClose={handleClose}
      />
    </div>
  );
};

export default QrPage;
