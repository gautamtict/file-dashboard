import React from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

if (typeof pdfjs.GlobalWorkerOptions.workerSrc === "undefined") {
  pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@4.3.136/build/pdf.worker.min.js`;
}

console.log("PDF Worker Source:", pdfjs.GlobalWorkerOptions.workerSrc);

const FileViewer = ({ file }) => {
  console.log(file, "filefile");
  if (!file) return <p>No file selected for preview.</p>;

  const isPDF = file.fileType === "pdf";
  const isImage = file.fileType === "image";

  if (isImage) {
    return (
      <img
        src={file.fileUrl}
        alt={file.fileName}
        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
      />
    );
  }

  if (isPDF) {
    return (
      <div
        style={{ height: "100%", overflowY: "scroll", background: "#e9e9e9" }}
      >
        <Document
          file={file.fileUrl}
          loading={
            <p style={{ textAlign: "center", padding: "20px" }}>
              Loading PDF...
            </p>
          }
          error={
            <p style={{ textAlign: "center", padding: "20px", color: "red" }}>
              Failed to load PDF. Please check console for network errors.
            </p>
          }
        >
          <Page pageNumber={1} width={800} />
        </Document>
      </div>
    );
  }

  return <p>File type not supported: {file.fileType}</p>;
};

export default FileViewer;
