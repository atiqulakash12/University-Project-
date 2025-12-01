import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Dashboard() {
  const profile = useQuery(api.users.getCurrentProfile);

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {profile.firstName}!
        </h1>
        <p className="text-gray-600">
          {profile.role === "student" && "Student Dashboard"}
          {profile.role === "teacher" && "Teacher Dashboard"}
          {profile.role === "admin" && "Admin Dashboard"}
        </p>
      </div>

      {profile.role === "student" && <StudentDashboard />}
      {profile.role === "teacher" && <TeacherDashboard />}
      {profile.role === "admin" && <AdminDashboard />}
    </div>
  );
}

function StudentDashboard() {
  const courses = useQuery(api.courses.getStudentCourses) || [];

  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Enrolled Courses"
          value={courses.length.toString()}
          icon="📚"
          color="bg-blue-500"
        />
        <StatCard
          title="Assignments Due"
          value="3"
          icon="📝"
          color="bg-orange-500"
        />
        <StatCard
          title="Attendance"
          value="92%"
          icon="✅"
          color="bg-green-500"
        />
        <StatCard
          title="GPA"
          value="3.8"
          icon="🏆"
          color="bg-purple-500"
        />
      </div>

      {/* My Courses */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">My Courses</h2>
        {courses.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">📚</div>
            <p className="text-gray-600 mb-4">No courses enrolled yet</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Browse Courses
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course: any) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
        <div className="space-y-4">
          <ActivityItem
            icon="📝"
            title="Assignment submitted"
            description="Data Structures - Assignment 3"
            time="2 hours ago"
          />
          <ActivityItem
            icon="✅"
            title="Attendance marked"
            description="Database Management Systems"
            time="1 day ago"
          />
          <ActivityItem
            icon="📊"
            title="Grade received"
            description="Web Development - Project 1: A+"
            time="3 days ago"
          />
        </div>
      </div>
    </div>
  );
}

function TeacherDashboard() {
  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="My Courses"
          value="5"
          icon="📚"
          color="bg-blue-500"
        />
        <StatCard
          title="Total Students"
          value="150"
          icon="👥"
          color="bg-green-500"
        />
        <StatCard
          title="Pending Grades"
          value="12"
          icon="📊"
          color="bg-orange-500"
        />
        <StatCard
          title="Assignments"
          value="8"
          icon="📝"
          color="bg-purple-500"
        />
      </div>

      {/* My Courses */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">My Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TeacherCourseCard
            title="Data Structures"
            code="CS201"
            students={45}
            semester="Fall 2024"
          />
          <TeacherCourseCard
            title="Web Development"
            code="CS301"
            students={38}
            semester="Fall 2024"
          />
          <TeacherCourseCard
            title="Database Systems"
            code="CS401"
            students={42}
            semester="Fall 2024"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ActionButton
            icon="📝"
            title="Create Assignment"
            description="Add new assignment for your courses"
          />
          <ActionButton
            icon="✅"
            title="Mark Attendance"
            description="Record student attendance"
          />
          <ActionButton
            icon="📊"
            title="Grade Submissions"
            description="Review and grade student work"
          />
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const departments = useQuery(api.departments.getAllDepartments) || [];
  const applications = useQuery(api.admissions.getAllApplications) || [];

  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value="15,234"
          icon="👥"
          color="bg-blue-500"
        />
        <StatCard
          title="Faculty Members"
          value="567"
          icon="👨‍🏫"
          color="bg-green-500"
        />
        <StatCard
          title="Departments"
          value={departments.length.toString()}
          icon="🏛️"
          color="bg-purple-500"
        />
        <StatCard
          title="Applications"
          value={applications.length.toString()}
          icon="📝"
          color="bg-orange-500"
        />
      </div>

      {/* Recent Applications */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Applications</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Program</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.slice(0, 5).map((app) => (
                <tr key={app._id} className="border-b border-gray-100">
                  <td className="py-3 px-4">{app.firstName} {app.lastName}</td>
                  <td className="py-3 px-4">{app.program}</td>
                  <td className="py-3 px-4">
                    {new Date(app.applicationDate).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      app.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      app.status === 'accepted' ? 'bg-green-100 text-green-700' :
                      app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Management Actions */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ActionButton
            icon="🏛️"
            title="Manage Departments"
            description="Add, edit, or remove departments"
          />
          <ActionButton
            icon="📚"
            title="Course Management"
            description="Oversee all courses and curricula"
          />
          <ActionButton
            icon="👥"
            title="User Management"
            description="Manage students, teachers, and staff"
          />
        </div>
      </div>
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

function CourseCard({ course }: any) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
      <h3 className="font-semibold text-gray-900 mb-2">{course.title}</h3>
      <p className="text-sm text-gray-600 mb-2">{course.code}</p>
      <p className="text-sm text-gray-500">{course.department}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {course.credits} Credits
        </span>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          View →
        </button>
      </div>
    </div>
  );
}

function TeacherCourseCard({ title, code, students, semester }: any) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-2">{code}</p>
      <p className="text-sm text-gray-500 mb-3">{semester}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
          {students} Students
        </span>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          Manage →
        </button>
      </div>
    </div>
  );
}

function ActivityItem({ icon, title, description, time }: any) {
  return (
    <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
      <div className="text-xl">{icon}</div>
      <div className="flex-1">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  );
}

function ActionButton({ icon, title, description }: any) {
  return (
    <button className="text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="text-2xl mb-2">{icon}</div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  );
}
