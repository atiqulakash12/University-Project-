import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import HomePage from "./components/HomePage";
import Dashboard from "./components/Dashboard";
import AdmissionsPage from "./components/AdmissionsPage";
import CoursesPage from "./components/CoursesPage";
import DepartmentsPage from "./components/DepartmentsPage";
import NewsPage from "./components/NewsPage";
import ContactPage from "./components/ContactPage";
import ProfileSetup from "./components/ProfileSetup";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Authenticated>
        <AuthenticatedApp 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
      </Authenticated>
      <Unauthenticated>
        <UnauthenticatedApp 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
      </Unauthenticated>
      <Toaster position="top-right" />
    </div>
  );
}

function AuthenticatedApp({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }: any) {
  const profile = useQuery(api.users.getCurrentProfile);

  if (profile === undefined) {
    return <LoadingSpinner />;
  }

  if (!profile) {
    return <ProfileSetup />;
  }

  return (
    <>
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        isAuthenticated={true}
        userRole={profile.role}
      />
      <main className="pt-20">
        {currentPage === "home" && <HomePage />}
        {currentPage === "dashboard" && <Dashboard />}
        {currentPage === "admissions" && <AdmissionsPage />}
        {currentPage === "courses" && <CoursesPage />}
        {currentPage === "departments" && <DepartmentsPage />}
        {currentPage === "news" && <NewsPage />}
        {currentPage === "contact" && <ContactPage />}
      </main>
    </>
  );
}

function UnauthenticatedApp({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen }: any) {
  return (
    <>
      <Navigation 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        isAuthenticated={false}
      />
      <main className="pt-20">
        {currentPage === "home" && <HomePage />}
        {currentPage === "login" && <LoginPage />}
        {currentPage === "admissions" && <AdmissionsPage />}
        {currentPage === "courses" && <CoursesPage />}
        {currentPage === "departments" && <DepartmentsPage />}
        {currentPage === "news" && <NewsPage />}
        {currentPage === "contact" && <ContactPage />}
      </main>
    </>
  );
}

function Navigation({ currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen, isAuthenticated, userRole }: any) {
  const menuItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "admissions", label: "Admissions", icon: "📝" },
    { id: "courses", label: "Courses", icon: "📚" },
    { id: "departments", label: "Departments", icon: "🏛️" },
    { id: "news", label: "News & Events", icon: "📰" },
    { id: "contact", label: "Contact", icon: "📞" },
  ];

  if (isAuthenticated) {
    menuItems.splice(1, 0, { id: "dashboard", label: "Dashboard", icon: "📊" });
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">🎓</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Excellence University</h1>
              <p className="text-xs text-gray-500">Shaping Tomorrow's Leaders</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === item.id
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block">
                  <span className="text-sm text-gray-600">
                    {userRole === "student" && "Student Portal"}
                    {userRole === "teacher" && "Teacher Portal"}
                    {userRole === "admin" && "Admin Portal"}
                  </span>
                </div>
                <SignOutButton />
              </div>
            ) : (
              <button
                onClick={() => setCurrentPage("login")}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Login
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <div className={`h-0.5 bg-gray-600 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></div>
                <div className={`h-0.5 bg-gray-600 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`h-0.5 bg-gray-600 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    currentPage === item.id
                      ? "bg-blue-100 text-blue-700 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-3xl">🎓</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Sign in to access your university portal</p>
        </div>
        <SignInForm />
      </div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
