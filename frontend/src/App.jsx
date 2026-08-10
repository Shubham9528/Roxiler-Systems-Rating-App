import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./pages/dashboard/DashboardLayout";

// Public Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";

// Admin Pages
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";
import AdminUsers from "./pages/dashboard/admin/AdminUsers";
import AdminStores from "./pages/dashboard/admin/AdminStores";
import UserDetails from "./pages/dashboard/user/UserDetails";

// User Pages
import UserStores from "./pages/dashboard/user/UserStores";

// Owner Pages
import OwnerDashboard from "./pages/dashboard/user/OwnerDashboard";

// Shared Pages
import ChangePassword from "./pages/dashboard/auth/ChangePassword";

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute roles={["admin", "superadmin"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/users/:id" element={<UserDetails />} />
            <Route path="/admin/stores" element={<AdminStores />} />
          </Route>
        </Route>

        {/* User Routes */}
        <Route element={<ProtectedRoute roles={["user"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/user/stores" element={<UserStores />} />
            <Route path="/user/password" element={<ChangePassword />} />
          </Route>
        </Route>

        {/* Owner Routes */}
        <Route element={<ProtectedRoute roles={["store_owner"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/owner/dashboard" element={<OwnerDashboard />} />
            <Route path="/owner/password" element={<ChangePassword />} />
          </Route>
        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
