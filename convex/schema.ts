import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // User profiles extending auth
  profiles: defineTable({
    userId: v.id("users"),
    role: v.union(v.literal("student"), v.literal("teacher"), v.literal("admin")),
    firstName: v.string(),
    lastName: v.string(),
    phone: v.optional(v.string()),
    address: v.optional(v.string()),
    dateOfBirth: v.optional(v.string()),
    profileImage: v.optional(v.id("_storage")),
    studentId: v.optional(v.string()),
    employeeId: v.optional(v.string()),
    department: v.optional(v.string()),
    semester: v.optional(v.number()),
    year: v.optional(v.number()),
  }).index("by_user", ["userId"]).index("by_role", ["role"]),

  // Departments
  departments: defineTable({
    name: v.string(),
    code: v.string(),
    description: v.string(),
    headOfDepartment: v.optional(v.id("profiles")),
    image: v.optional(v.id("_storage")),
    established: v.optional(v.string()),
    totalStudents: v.optional(v.number()),
    totalFaculty: v.optional(v.number()),
  }).index("by_code", ["code"]),

  // Courses
  courses: defineTable({
    title: v.string(),
    code: v.string(),
    description: v.string(),
    credits: v.number(),
    semester: v.number(),
    year: v.number(),
    departmentId: v.id("departments"),
    teacherId: v.optional(v.id("profiles")),
    syllabus: v.optional(v.string()),
    prerequisites: v.optional(v.array(v.string())),
    maxStudents: v.optional(v.number()),
  }).index("by_department", ["departmentId"]).index("by_teacher", ["teacherId"]),

  // Course Enrollments
  enrollments: defineTable({
    studentId: v.id("profiles"),
    courseId: v.id("courses"),
    enrollmentDate: v.string(),
    status: v.union(v.literal("active"), v.literal("completed"), v.literal("dropped")),
    grade: v.optional(v.string()),
    attendance: v.optional(v.number()),
  }).index("by_student", ["studentId"]).index("by_course", ["courseId"]),

  // Assignments
  assignments: defineTable({
    title: v.string(),
    description: v.string(),
    courseId: v.id("courses"),
    teacherId: v.id("profiles"),
    dueDate: v.string(),
    maxMarks: v.number(),
    instructions: v.optional(v.string()),
    attachments: v.optional(v.array(v.id("_storage"))),
  }).index("by_course", ["courseId"]).index("by_teacher", ["teacherId"]),

  // Assignment Submissions
  submissions: defineTable({
    assignmentId: v.id("assignments"),
    studentId: v.id("profiles"),
    submissionDate: v.string(),
    content: v.optional(v.string()),
    attachments: v.optional(v.array(v.id("_storage"))),
    marks: v.optional(v.number()),
    feedback: v.optional(v.string()),
    status: v.union(v.literal("submitted"), v.literal("graded"), v.literal("late")),
  }).index("by_assignment", ["assignmentId"]).index("by_student", ["studentId"]),

  // News & Events
  news: defineTable({
    title: v.string(),
    content: v.string(),
    excerpt: v.string(),
    authorId: v.id("profiles"),
    category: v.union(v.literal("news"), v.literal("event"), v.literal("announcement")),
    publishDate: v.string(),
    eventDate: v.optional(v.string()),
    eventLocation: v.optional(v.string()),
    image: v.optional(v.id("_storage")),
    featured: v.optional(v.boolean()),
  }).index("by_category", ["category"]).index("by_author", ["authorId"]),

  // Admissions
  admissions: defineTable({
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    phone: v.string(),
    address: v.string(),
    dateOfBirth: v.string(),
    program: v.string(),
    previousEducation: v.string(),
    documents: v.optional(v.array(v.id("_storage"))),
    applicationDate: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("under_review"),
      v.literal("accepted"),
      v.literal("rejected")
    ),
    applicationId: v.string(),
  }).index("by_email", ["email"]).index("by_status", ["status"]),

  // Notices
  notices: defineTable({
    title: v.string(),
    content: v.string(),
    authorId: v.id("profiles"),
    targetAudience: v.union(v.literal("all"), v.literal("students"), v.literal("teachers")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    expiryDate: v.optional(v.string()),
    attachments: v.optional(v.array(v.id("_storage"))),
  }).index("by_audience", ["targetAudience"]).index("by_priority", ["priority"]),

  // Attendance
  attendance: defineTable({
    studentId: v.id("profiles"),
    courseId: v.id("courses"),
    date: v.string(),
    status: v.union(v.literal("present"), v.literal("absent"), v.literal("late")),
    markedBy: v.id("profiles"),
  }).index("by_student_course", ["studentId", "courseId"]).index("by_course_date", ["courseId", "date"]),

  // Results
  results: defineTable({
    studentId: v.id("profiles"),
    courseId: v.id("courses"),
    semester: v.number(),
    year: v.number(),
    internalMarks: v.optional(v.number()),
    externalMarks: v.optional(v.number()),
    totalMarks: v.number(),
    grade: v.string(),
    gpa: v.number(),
  }).index("by_student", ["studentId"]).index("by_course", ["courseId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
