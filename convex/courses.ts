import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createCourse = mutation({
  args: {
    title: v.string(),
    code: v.string(),
    description: v.string(),
    credits: v.number(),
    semester: v.number(),
    year: v.number(),
    departmentId: v.id("departments"),
    syllabus: v.optional(v.string()),
    prerequisites: v.optional(v.array(v.string())),
    maxStudents: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!profile || (profile.role !== "admin" && profile.role !== "teacher")) {
      throw new Error("Only admins and teachers can create courses");
    }

    return await ctx.db.insert("courses", args);
  },
});

export const getAllCourses = query({
  handler: async (ctx) => {
    const courses = await ctx.db.query("courses").collect();
    
    // Get department info for each course
    const coursesWithDepartments = await Promise.all(
      courses.map(async (course) => {
        const department = await ctx.db.get(course.departmentId);
        return {
          ...course,
          department: department?.name || "Unknown",
        };
      })
    );

    return coursesWithDepartments;
  },
});

export const enrollInCourse = mutation({
  args: {
    courseId: v.id("courses"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!profile || profile.role !== "student") {
      throw new Error("Only students can enroll in courses");
    }

    // Check if already enrolled
    const existingEnrollment = await ctx.db
      .query("enrollments")
      .withIndex("by_student", (q) => q.eq("studentId", profile._id))
      .filter((q) => q.eq(q.field("courseId"), args.courseId))
      .first();

    if (existingEnrollment) {
      throw new Error("Already enrolled in this course");
    }

    return await ctx.db.insert("enrollments", {
      studentId: profile._id,
      courseId: args.courseId,
      enrollmentDate: new Date().toISOString(),
      status: "active",
    });
  },
});

export const getStudentCourses = query({
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!profile || profile.role !== "student") return [];

    const enrollments = await ctx.db
      .query("enrollments")
      .withIndex("by_student", (q) => q.eq("studentId", profile._id))
      .collect();

    const courses = await Promise.all(
      enrollments.map(async (enrollment) => {
        const course = await ctx.db.get(enrollment.courseId);
        const department = course ? await ctx.db.get(course.departmentId) : null;
        return {
          ...course,
          enrollment,
          department: department?.name || "Unknown",
        };
      })
    );

    return courses.filter(Boolean);
  },
});
