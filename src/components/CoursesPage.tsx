import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";

export default function CoursesPage() {
  const courses = useQuery(api.courses.getAllCourses) || [];
  const departments = useQuery(api.departments.getAllDepartments) || [];
  const profile = useQuery(api.users.getCurrentProfile);
  
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");

  const enrollInCourse = useMutation(api.courses.enrollInCourse);

  const handleEnroll = async (courseId: string) => {
    try {
      await enrollInCourse({ courseId: courseId as any });
      toast.success("Successfully enrolled in course!");
    } catch (error) {
      toast.error("Failed to enroll in course");
      console.error(error);
    }
  };

  // Filter courses based on selected filters
  const filteredCourses = courses.filter((course) => {
    if (selectedDepartment && course.department !== selectedDepartment) return false;
    if (selectedYear && course.year.toString() !== selectedYear) return false;
    if (selectedSemester && course.semester.toString() !== selectedSemester) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Courses</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore our comprehensive range of courses designed to provide you with the knowledge and skills needed for success.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Department
            </label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept._id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Years</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Semester
            </label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Semesters</option>
              <option value="1">1st Semester</option>
              <option value="2">2nd Semester</option>
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSelectedDepartment("");
                setSelectedYear("");
                setSelectedSemester("");
              }}
              className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Course Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Courses"
          value={courses.length.toString()}
          icon="📚"
          color="bg-blue-500"
        />
        <StatCard
          title="Departments"
          value={departments.length.toString()}
          icon="🏛️"
          color="bg-green-500"
        />
        <StatCard
          title="Filtered Results"
          value={filteredCourses.length.toString()}
          icon="🔍"
          color="bg-purple-500"
        />
        <StatCard
          title="Available Credits"
          value={filteredCourses.reduce((sum, course) => sum + course.credits, 0).toString()}
          icon="🎓"
          color="bg-orange-500"
        />
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more courses.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              onEnroll={handleEnroll}
              canEnroll={profile?.role === "student"}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          <span className="text-white text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course, onEnroll, canEnroll }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
        <div className="text-6xl">📚</div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-blue-600">{course.code}</span>
          <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
            {course.credits} Credits
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{course.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Department:</span>
            <span className="font-medium">{course.department}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Year:</span>
            <span className="font-medium">{course.year}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Semester:</span>
            <span className="font-medium">{course.semester}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            View Details →
          </button>
          {canEnroll && (
            <button
              onClick={() => onEnroll(course._id)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Enroll
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
