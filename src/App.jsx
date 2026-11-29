import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import { ProtectedRoute, PublicOnlyRoute } from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import Assistant from "./pages/Assistant";
import Dashboard from "./pages/Dashboard";
import Emergency from "./pages/Emergency";
import HealthRecords from "./pages/HealthRecords";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import ResourceDetail from "./pages/ResourceDetail";
import Resources from "./pages/Resources";
import Signup from "./pages/Signup";
import SymptomChecker from "./pages/SymptomChecker";

function NotFoundPage() {
  return (
    <div className="auth-page">
      <div className="auth-card" style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 28, marginBottom: 8 }}>Page Not Found</h1>
        <p style={{ color: "var(--color-text-muted)", marginBottom: 20 }}>
          The page you are looking for does not exist or may have moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/login"
              element={
                <PublicOnlyRoute>
                  <Login />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicOnlyRoute>
                  <Signup />
                </PublicOnlyRoute>
              }
            />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/:id" element={<ResourceDetail />} />
            <Route path="/emergency" element={<Emergency />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="assistant" element={<Assistant />} />
              <Route path="symptoms" element={<SymptomChecker />} />
              <Route path="health-records" element={<HealthRecords />} />
              <Route path="resources" element={<Resources />} />
              <Route path="resources/:id" element={<ResourceDetail />} />
              <Route path="emergency" element={<Emergency />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
