import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import Dashboard from "./pages/Dashboard";
import DetailView from "./pages/DetailView";
import ErrorBoundary from "./components/ErrorBoundary";
import Sidebar from "./components/SidebarFileList";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary
        fallback={
          <div style={{ padding: "50px", color: "red", textAlign: "center" }}>
            <h1>Application Error</h1>
            <p>Something went wrong. Please try refreshing.</p>
          </div>
        }
      >
        <Router>
          <div style={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <div style={{ flexGrow: 1, marginLeft: "60px" }}>
              <Routes>
                <Route exact path="/" element={<Dashboard />} />
                <Route path="/details/:fileId?" element={<DetailView />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </div>
        </Router>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}

export default App;
