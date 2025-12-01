import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export default function AdmissionsPage() {
  const [activeTab, setActiveTab] = useState("apply");

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Admissions</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Join Excellence University and embark on a journey of academic excellence and personal growth.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          <button
            onClick={() => setActiveTab("apply")}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === "apply"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Apply Now
          </button>
          <button
            onClick={() => setActiveTab("status")}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === "status"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Check Status
          </button>
          <button
            onClick={() => setActiveTab("info")}
            className={`px-6 py-2 rounded-md font-medium transition-colors ${
              activeTab === "info"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Information
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === "apply" && <ApplicationForm />}
      {activeTab === "status" && <StatusChecker />}
      {activeTab === "info" && <AdmissionInfo />}
    </div>
  );
}

function ApplicationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    dateOfBirth: "",
    program: "",
    previousEducation: "",
  });

  const submitApplication = useMutation(api.admissions.submitApplication);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const result = await submitApplication(formData);
      toast.success("Application submitted successfully!");
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        dateOfBirth: "",
        program: "",
        previousEducation: "",
      });
    } catch (error) {
      toast.error("Failed to submit application");
      console.error(error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const programs = [
    "Computer Science",
    "Information Technology",
    "Electronics Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Business Administration",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Application Form</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Program *
                </label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a program</option>
                  {programs.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {/* Previous Education */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Previous Education *
            </label>
            <textarea
              name="previousEducation"
              value={formData.previousEducation}
              onChange={handleChange}
              rows={4}
              placeholder="Please describe your previous educational background, including institutions attended, degrees earned, and relevant achievements."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

function StatusChecker() {
  const [applicationId, setApplicationId] = useState("");
  const [application, setApplication] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const getApplicationStatus = useQuery(api.admissions.getApplicationStatus, 
    applicationId.trim() ? { applicationId: applicationId.trim() } : "skip"
  );

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicationId.trim()) return;

    setLoading(true);
    // The query will automatically update when applicationId changes
    setTimeout(() => {
      setLoading(false);
      if (getApplicationStatus === null) {
        toast.error("Application not found");
      }
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Check Application Status</h2>
        
        <form onSubmit={handleCheck} className="mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              placeholder="Enter your Application ID (e.g., APP1234567890)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Checking..." : "Check Status"}
            </button>
          </div>
        </form>

        {getApplicationStatus && (
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Application ID:</span>
                <span className="font-medium">{getApplicationStatus.applicationId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium">{getApplicationStatus.firstName} {getApplicationStatus.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Program:</span>
                <span className="font-medium">{getApplicationStatus.program}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Application Date:</span>
                <span className="font-medium">
                  {new Date(getApplicationStatus.applicationDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  getApplicationStatus.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  getApplicationStatus.status === 'under_review' ? 'bg-blue-100 text-blue-700' :
                  getApplicationStatus.status === 'accepted' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {getApplicationStatus.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AdmissionInfo() {
  return (
    <div className="space-y-8">
      {/* Admission Process */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Admission Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <ProcessStep
            step="1"
            title="Apply Online"
            description="Complete the online application form with all required information"
            icon="📝"
          />
          <ProcessStep
            step="2"
            title="Document Review"
            description="Our admissions team reviews your application and documents"
            icon="📋"
          />
          <ProcessStep
            step="3"
            title="Interview"
            description="Selected candidates will be invited for an interview"
            icon="💬"
          />
          <ProcessStep
            step="4"
            title="Final Decision"
            description="Receive your admission decision via email and portal"
            icon="✅"
          />
        </div>
      </div>

      {/* Requirements */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Admission Requirements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Undergraduate Programs</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>High School Diploma or equivalent</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>Minimum GPA of 3.0</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>SAT/ACT scores (if applicable)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>English proficiency test (for international students)</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Graduate Programs</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>Bachelor's degree from accredited institution</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>Minimum GPA of 3.5</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>GRE/GMAT scores (program dependent)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                <span>Letters of recommendation</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Important Dates */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Important Dates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DateCard
            title="Fall Semester 2024"
            dates={[
              { label: "Application Deadline", date: "July 15, 2024" },
              { label: "Decision Notification", date: "August 1, 2024" },
              { label: "Enrollment Deadline", date: "August 15, 2024" },
            ]}
          />
          <DateCard
            title="Spring Semester 2025"
            dates={[
              { label: "Application Deadline", date: "November 15, 2024" },
              { label: "Decision Notification", date: "December 1, 2024" },
              { label: "Enrollment Deadline", date: "December 15, 2024" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function ProcessStep({ step, title, description, icon }: any) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
        {step}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function DateCard({ title, dates }: any) {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {dates.map((date: any, index: number) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-gray-600">{date.label}</span>
            <span className="font-medium text-gray-900">{date.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
