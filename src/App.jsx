import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import DiaryPage from "./pages/DiaryPage";
import AddEntryPage from "./pages/AddEntryPage";
import MemoryDiary from "./pages/MemoryDiary";
import MemoryDiaryLandingPage from "./pages/MemoryDiaryLandingPage";
import ThemeSelector from "./pages/ThemeSelector";
import Calendar from "./pages/Calender";
import ImagesPage from "./pages/ImagesPage";
import MoodPage from "./pages/MoodPage";
import SecureLogin from "./components/auth/SecureLogin";
import SecureRegister from "./components/auth/SecureRegistration";
import ResetPassword from "./components/auth/ResetPassword";
import ForgotPassword from "./components/auth/ForgotPassword";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-700">Loading...</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-sm text-purple-600 hover:text-purple-800"
          >
            Taking too long? Click to refresh
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated() ? <Navigate to="/diary" replace /> : children;
};

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<MemoryDiaryLandingPage />} />
        <Route path="/memory" element={<MemoryDiary />} />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <SecureLogin />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <SecureRegister />
            </PublicRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route
          path="/diary"
          element={
            <ProtectedRoute>
              <DiaryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-entry"
          element={
            <ProtectedRoute>
              <AddEntryPage />
            </ProtectedRoute>
          }
        />
        <Route path="/theme-selector" element={<ThemeSelector />} />
        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <Calendar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/images"
          element={
            <ProtectedRoute>
              <ImagesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mood"
          element={
            <ProtectedRoute>
              <MoodPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
