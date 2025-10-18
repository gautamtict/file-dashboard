import React, { useState, useEffect } from "react";
import { useQuery } from "react-query";
import { Link, useNavigate } from "react-router-dom";
import { fetchFiles } from "../api";
import UploadDialog from "../components/UploadDialog";
const usePersistentState = (key, defaultValue) => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
};

const Dashboard = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [page, setPage] = usePersistentState("dashboardPage", 1);
  const [sort, setSort] = usePersistentState("dashboardSort", {
    column: "uploadedDate",
    direction: "desc",
  });
  const [searchTerm, setSearchTerm] = usePersistentState("dashboardSearch", "");
  const navigate = useNavigate();
  const limit = 5;

  const { data, isLoading, isError, isFetching } = useQuery(
    ["files", { page, limit, sort, searchTerm }],
    () => fetchFiles({ page, limit, sort, searchTerm }),
    { keepPreviousData: true }
  );

  const handleFileClick = (fileId) => {
    localStorage.setItem("selectedFileId", fileId);
  };

  const handleSort = (column) => {
    setSort((prev) => ({
      column,
      direction:
        prev.column === column && prev.direction === "asc" ? "desc" : "asc",
    }));
    setPage(1);
  };

  if (isLoading && !isFetching)
    return <div style={{ padding: "20px" }}>Loading Files...</div>;
  if (isError)
    return (
      <div style={{ padding: "20px", color: "red" }}>
        ❌ Error fetching files. Check JSON Server.
      </div>
    );

  return (
    <div style={dashboardStyles.container}>
      <h2 style={dashboardStyles.heading}>📁 sFile Explorer Dashboard</h2>

      <div style={dashboardStyles.controls}>
        <div style={dashboardStyles.searchInputContainer}>
          <input
            type="text"
            placeholder="Search by name, uploader, or date"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            style={dashboardStyles.searchInput}
          />
        </div>
        <button
          onClick={() => setIsDialogOpen(true)}
          style={dashboardStyles.uploadButton}
        >
        + Add Document
        </button>
      </div>

      {isFetching && (
        <div style={dashboardStyles.fetchingIndicator}>Refreshing Data...</div>
      )}

      <table style={dashboardStyles.table}>
        <thead>
          <tr style={dashboardStyles.tableHeaderRow}>
            <th style={dashboardStyles.tableHeader}>S.NO</th>
            {/* Styled to match the sortable header look (like in your image) */}
            <th
              onClick={() => handleSort("fileName")}
              style={dashboardStyles.sortableHeader}
            >
              File Name{" "}
              {sort.column === "fileName"
                ? sort.direction === "asc"
                  ? "▼"
                  : "▲"
                : "↑↓"}
            </th>
            <th
              onClick={() => handleSort("uploadedDate")}
              style={dashboardStyles.sortableHeader}
            >
              Uploaded Date{" "}
              {sort.column === "uploadedDate"
                ? sort.direction === "asc"
                  ? "▼"
                  : "▲"
                : "↑↓"}
            </th>
            <th style={dashboardStyles.tableHeader}>Uploaded By</th>
          </tr>
        </thead>
        <tbody>
          {data?.files.map((file, index) => (
            <tr key={file.id} style={dashboardStyles.tableRow}>
              <td style={dashboardStyles.tableCell}>
                {(page - 1) * limit + index + 1}
              </td>
              <td style={dashboardStyles.tableCell}>
                <Link
                  to={`/details/${file.id}`}
                  onClick={() => handleFileClick(file.id)}
                  style={dashboardStyles.fileLink}
                >
                  {file.fileName}
                </Link>
              </td>
              <td style={dashboardStyles.tableCell}>{file.uploadedDate}</td>
              <td style={dashboardStyles.tableCell}>{file.uploadedBy}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={dashboardStyles.pagination}>
        <span style={dashboardStyles.pageInfo}>
          Rows per page: {limit} | Showing {(page - 1) * limit + 1} -{" "}
          {Math.min(page * limit, data?.total || 0)} of {data?.total || 0}
        </span>

        <div>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={dashboardStyles.pageButton}
          >
            &lt;
          </button>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page * limit >= data?.total}
            style={dashboardStyles.pageButton}
          >
            &gt;
          </button>
        </div>
      </div>

      <UploadDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
};

// Inline Styles designed to match the clean, corporate UI in your image
const dashboardStyles = {
  container: {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    background: "#f8f8f8",
    minHeight: "100vh",
  },
  heading: {
    borderBottom: "2px solid #ddd",
    paddingBottom: "15px",
    marginBottom: "20px",
    color: "#333",
  },
  controls: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    padding: "10px",
    background: "#fff",
    borderRadius: "4px",
    border: "1px solid #ddd",
  },
  searchInputContainer: { flexGrow: 1, marginRight: "20px" },
  searchInput: {
    padding: "10px",
    width: "100%",
    border: "1px solid #eee",
    borderRadius: "4px",
  },
  uploadButton: {
    padding: "10px 15px",
    background: "#7458e6",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  fetchingIndicator: {
    color: "blue",
    marginBottom: "10px",
    textAlign: "center",
  },

  // Table Styles
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "20px",
    background: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  tableHeaderRow: { background: "#f0f0f0" },
  tableHeader: {
    padding: "12px 15px",
    textAlign: "left",
    borderBottom: "2px solid #ddd",
    fontWeight: "bold",
    color: "#555",
  },
  sortableHeader: {
    cursor: "pointer",
    padding: "12px 15px",
    textAlign: "left",
    borderBottom: "2px solid #ddd",
    fontWeight: "bold",
    color: "#555",
  },
  tableRow: {
    borderBottom: "1px solid #eee",
    transition: "background-color 0.1s",
  },
  tableCell: {
    padding: "12px 15px",
    borderRight: "1px solid #f0f0f0",
    color: "#333",
  },
  fileLink: { color: "#007bff", textDecoration: "none" },

  // Pagination Styles
  pagination: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "15px",
    padding: "10px 0",
    borderTop: "1px solid #ddd",
  },
  pageInfo: { fontSize: "0.9em", color: "#666", marginRight: "20px" },
  pageButton: {
    padding: "5px 10px",
    background: "#fff",
    border: "1px solid #ddd",
    borderRadius: "4px",
    cursor: "pointer",
    marginLeft: "5px",
  },
};

export default Dashboard;
