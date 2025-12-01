import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function DepartmentsPage() {
  const departments = useQuery(api.departments.getAllDepartments) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Departments</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover our diverse academic departments, each committed to excellence in education, research, and innovation.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard
          title="Total Departments"
          value={departments.length.toString()}
          icon="🏛️"
          color="bg-blue-500"
        />
        <StatCard
          title="Faculty Members"
          value="500+"
          icon="👨‍🏫"
          color="bg-green-500"
        />
        <StatCard
          title="Research Projects"
          value="150+"
          icon="🔬"
          color="bg-purple-500"
        />
      </div>

      {/* Departments Grid */}
      {departments.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏛️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No departments found</h3>
          <p className="text-gray-600">Departments will be displayed here once they are added.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((department) => (
            <DepartmentCard key={department._id} department={department} />
          ))}
        </div>
      )}

      {/* Call to Action */}
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to Join Our Academic Community?
        </h2>
        <p className="text-xl text-blue-100 mb-6">
          Explore our programs and find the perfect department for your academic journey.
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          View All Programs
        </button>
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

function DepartmentCard({ department }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
        <div className="text-6xl">🏛️</div>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-blue-600">{department.code}</span>
          {department.established && (
            <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
              Est. {department.established}
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{department.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{department.description}</p>
        
        <div className="space-y-2 mb-4">
          {department.totalStudents && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Students:</span>
              <span className="font-medium">{department.totalStudents}</span>
            </div>
          )}
          {department.totalFaculty && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Faculty:</span>
              <span className="font-medium">{department.totalFaculty}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            Learn More →
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            View Courses
          </button>
        </div>
      </div>
    </div>
  );
}
