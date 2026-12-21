import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./pages/Dashboard";
import TicketsPage from "./pages/tickets/TicketsPage";
import ClientsPage from "./pages/clients/ClientsPage";
import LoginPage from "./pages/auth/LoginPage";
import { AuthProvider } from "./contexts/AuthContext";

import "./App.css";
import ReportsPage from "./pages/reports/ReportsPage";
import SettingsPage from "./pages/settings/SettingsPage";

function AppLayout() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  if (isLoginPage) {
    return <LoginPage />;
  }

  return (
    <div className="app-layout">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {isSidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Fermer le menu"
        />
      )}

      <main className="main-content">
        <Header
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/tickets"
              element={<TicketsPage searchQuery={searchQuery} />}
            />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          <Route
            element={<ProtectedRoute allowedRoles={["technician", "admin"]} />}
          >
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
