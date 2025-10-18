import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "react-query";
import { fetchFiles } from "../api";
import FileViewer from "../components/FileViewer";

const DetailView = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const [selectedFileId, setSelectedFileId] = useState(null);

  const {
    data: fileData,
    isLoading,
    isError,
  } = useQuery("allFiles", () => fetchFiles({ all: true }));
  const files = fileData?.files || [];

  useEffect(() => {
    const urlId = parseInt(fileId);
    const persistedId = parseInt(localStorage.getItem("selectedFileId"));

    let targetId = null;

    if (urlId) {
      targetId = urlId;
    } else if (persistedId) {
      targetId = persistedId;
    } else if (files.length > 0) {
      targetId = files[0].id;
    }

    if (targetId && targetId !== selectedFileId) {
      setSelectedFileId(targetId);
      localStorage.setItem("selectedFileId", targetId);
      navigate(`/details/${targetId}`, { replace: true });
    }
  }, [fileId, files, navigate, selectedFileId]);

  const selectedFile = files.find((f) => f.id === selectedFileId) || null;
  const currentIndex = files.findIndex((f) => f.id === selectedFileId);

  const navigateFile = useCallback(
    (direction) => {
      if (currentIndex === -1) return;

      let newIndex = currentIndex + direction;
      if (newIndex >= 0 && newIndex < files.length) {
        const newFile = files[newIndex];
        setSelectedFileId(newFile.id);
        localStorage.setItem("selectedFileId", newFile.id);
        navigate(`/details/${newFile.id}`);
      }
    },
    [files, currentIndex, navigate]
  );

  const handleFileSelect = (file) => {
    setSelectedFileId(file.id);
    localStorage.setItem("selectedFileId", file.id);
    navigate(`/details/${file.id}`);
  };

  if (isLoading)
    return <div style={{ padding: "20px" }}>Loading file list...</div>;
  if (isError)
    return (
      <div style={{ padding: "20px", color: "red" }}>
        ❌ Error loading file list.
      </div>
    );

  return (
    <div style={detailStyles.container}>
      <div style={detailStyles.listPanel}>
        <div style={detailStyles.listHeader}>
          <h3 style={{ margin: 0, fontSize: "1.2em" }}>Documents</h3>
          <p style={{ margin: 0, color: "#999", fontSize: "0.9em" }}>
            Filter: All
          </p>
        </div>

        <div style={detailStyles.listContainer}>
          {files.map((file) => (
            <div
              key={file.id}
              onClick={() => handleFileSelect(file)}
              style={{
                ...detailStyles.fileItem,
                border:
                  file.id === selectedFileId
                    ? "2px solid #a361a3"
                    : "1px solid #ccc",
                backgroundColor:
                  file.id === selectedFileId ? "#f9f0f9" : "white",
              }}
            >
              <p style={detailStyles.fileTitle}>
                {file.fileName.split(".")[0]}
              </p>
              <div style={detailStyles.fileMetadata}>
                <span style={detailStyles.metadataItem}>
                  Date: {file.uploadedDate}
                </span>
                <span style={detailStyles.metadataItem}>Type: PDF</span>
                <span style={detailStyles.metadataItem}>
                  Status: <strong style={{ color: "#28a745" }}>Success</strong>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer/Pagination Section */}
        <div style={detailStyles.listFooter}>
          <p style={{ margin: 0, color: "#666", fontSize: "0.9em" }}>
            {currentIndex + 1} - {files.length} of {files.length}
          </p>
        </div>
      </div>

      <div style={detailStyles.viewerPanel}>
        {selectedFile ? (
          <>
            <div style={detailStyles.header}>
              <h3 style={detailStyles.headerTitle}>{selectedFile.fileName}</h3>
              <div style={detailStyles.headerNav}>
                <button
                  onClick={() => navigateFile(-1)}
                  disabled={currentIndex <= 0}
                  style={detailStyles.headerNavButton}
                >
                  &lt;
                </button>
                <span style={{ color: "#a361a3", fontWeight: "bold" }}>
                  {currentIndex + 1} / {files.length}
                </span>
                <button
                  onClick={() => navigateFile(1)}
                  disabled={currentIndex >= files.length - 1}
                  style={detailStyles.headerNavButton}
                >
                  &gt;
                </button>
              </div>
            </div>

            <div style={detailStyles.viewerBox}>
              <FileViewer file={selectedFile} />
            </div>
          </>
        ) : (
          <p>Please select a file to view its details.</p>
        )}
      </div>
    </div>
  );
};

const detailStyles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
  },

  listPanel: {
    width: "300px",
    borderRight: "1px solid #ddd",
    padding: "0",
    background: "#f5f5f5",
    display: "flex",
    flexDirection: "column",
  },
  listHeader: {
    padding: "15px",
    borderBottom: "1px solid #ddd",
    background: "#fff",
  },
  listContainer: { overflowY: "auto", flexGrow: 1, padding: "10px" },
  listFooter: {
    padding: "10px 15px",
    borderTop: "1px solid #ddd",
    textAlign: "right",
    background: "#fff",
  },

  fileItem: {
    padding: "10px",
    margin: "5px 0",
    cursor: "pointer",
    borderRadius: "4px",
    transition: "all 0.1s ease-in-out",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  },
  fileTitle: { margin: "0 0 5px 0", fontWeight: "bold", fontSize: "1em" },
  fileMetadata: {
    display: "flex",
    flexDirection: "column",
    fontSize: "0.8em",
    color: "#666",
  },
  metadataItem: { marginBottom: "3px" },

  viewerPanel: {
    flexGrow: 1,
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    background: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
    padding: "10px 0",
    borderBottom: "2px solid #f0f0f0",
  },
  headerTitle: {
    fontSize: "1.2em",
    margin: 0,
    flexGrow: 1,
    textAlign: "center",
    textOverflow: "ellipsis",
    overflow: "hidden",
    whiteSpace: "nowrap",
  },
  headerNav: { display: "flex", alignItems: "center", gap: "15px" },
  headerNavButton: {
    fontSize: "1.5em",
    background: "none",
    border: "1px solid #a361a3",
    cursor: "pointer",
    color: "#a361a3",
    padding: "0 10px",
    borderRadius: "4px",
    lineHeight: "1.5",
    height: "30px",
  },
  viewerBox: {
    flexGrow: 1,
    border: "1px solid #ccc",
    borderRadius: "4px",
    overflow: "hidden",
    background: "#f8f8f8",
  },
};

export default DetailView;
