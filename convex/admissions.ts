import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const submitApplication = mutation({
  args: {
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    phone: v.string(),
    address: v.string(),
    dateOfBirth: v.string(),
    program: v.string(),
    previousEducation: v.string(),
  },
  handler: async (ctx, args) => {
    // Generate application ID
    const applicationId = `APP${Date.now()}${Math.floor(Math.random() * 1000)}`;

    return await ctx.db.insert("admissions", {
      ...args,
      applicationId,
      applicationDate: new Date().toISOString(),
      status: "pending",
    });
  },
});

export const getApplicationStatus = query({
  args: { applicationId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("admissions")
      .filter((q) => q.eq(q.field("applicationId"), args.applicationId))
      .first();
  },
});

export const getAllApplications = query({
  handler: async (ctx) => {
    return await ctx.db.query("admissions").order("desc").collect();
  },
});

export const updateApplicationStatus = mutation({
  args: {
    applicationId: v.id("admissions"),
    status: v.union(
      v.literal("pending"),
      v.literal("under_review"),
      v.literal("accepted"),
      v.literal("rejected")
    ),
  },
  handler: async (ctx, args) => {
    return await ctx.db.patch(args.applicationId, {
      status: args.status,
    });
  },
});
