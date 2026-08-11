import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./pages/dashboard/DashboardLayout";

// Public Pages
const LandingPage = lazy(() => import("./pages/LandingPage"));
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const SignupPage = lazy(() => import("./pages/auth/SignupPage"));

// Admin Pages
const AdminDashboard = lazy(() => import("./pages/dashboard/admin/AdminDashboard"));
const AdminUsers = lazy(() => import("./pages/dashboard/admin/AdminUsers"));
const AdminStores = lazy(() => import("./pages/dashboard/admin/AdminStores"));
const UserDetails = lazy(() => import("./pages/dashboard/user/UserDetails"));

// User Pages
const UserStores = lazy(() => import("./pages/dashboard/user/UserStores"));

// Owner Pages
const OwnerDashboard = lazy(() => import("./pages/dashboard/user/OwnerDashboard"));

// Shared Pages
const ChangePassword = lazy(() => import("./pages/dashboard/auth/ChangePassword"));

function App() {
  return (
    <>
      <Toaster position="bottom-right" toastOptions={{ duration: 4000 }} />
      <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading...</div>}>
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
      </Suspense>
    </>
  );
}

export default App;
