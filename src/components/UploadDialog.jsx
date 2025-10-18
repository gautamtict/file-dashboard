import React, { useState } from "react";
import { useMutation, useQueryClient } from "react-query";
import { uploadFile } from "../api";

const UploadDialog = ({ isOpen, onClose }) => {
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [uploadedBy, setUploadedBy] = useState("");
  const [error, setError] = useState(null);

  const mutation = useMutation(uploadFile, {
    onSuccess: () => {
      queryClient.invalidateQueries("files");
      handleClose();
    },
    onError: (err) => {
      setError("Upload failed. Check JSON server connection.");
      console.error("Upload Error:", err);
    },
  });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !fileName) {
      setError("Please select a file and provide a name.");
      return;
    }

    const fileExtension = fileName.split(".").pop().toLowerCase();
    const fileType = ["pdf"].includes(fileExtension)
      ? "pdf"
      : ["jpg", "jpeg", "png", "gif"].includes(fileExtension)
      ? "image"
      : "other";

    const fileData = {
      fileName: fileName,
      fileType: fileType,
      fileSize: file.size,
      fileUrl: fileType === "pdf" ? "/files/sample.pdf" : "/files/sample.png",
      uploadedBy: uploadedBy || "Anonymous",
    };

    mutation.mutate(fileData);
  };

  const handleClose = () => {
    setFile(null);
    setFileName("");
    setUploadedBy("");
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={dialogStyles.backdrop}>
      <div style={dialogStyles.content}>
        <h3>⬆️ Upload File</h3>
        <form onSubmit={handleSubmit} style={dialogStyles.form}>
          <input
            type="file"
            accept=".pdf, .jpg, .jpeg, .png, .gif"
            onChange={handleFileChange}
            style={dialogStyles.input}
            required
          />
          <input
            type="text"
            placeholder="File Name"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            style={dialogStyles.input}
            required
          />
          <input
            type="text"
            placeholder="Uploaded By (Optional)"
            value={uploadedBy}
            onChange={(e) => setUploadedBy(e.target.value)}
            style={dialogStyles.input}
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <div style={dialogStyles.buttonGroup}>
            <button
              type="submit"
              disabled={mutation.isLoading}
              style={dialogStyles.primaryButton}
            >
              {mutation.isLoading ? "Uploading..." : "Upload"}
            </button>
            <button
              type="button"
              onClick={handleClose}
              disabled={mutation.isLoading}
              style={dialogStyles.secondaryButton}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const dialogStyles = {
  backdrop: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  content: {
    background: "white",
    padding: "25px",
    borderRadius: "8px",
    minWidth: "400px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", border: "1px solid #ccc", borderRadius: "4px" },
  buttonGroup: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "10px",
  },
  primaryButton: {
    padding: "10px 15px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  secondaryButton: {
    padding: "10px 15px",
    background: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default UploadDialog;
