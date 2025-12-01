import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createNews = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    excerpt: v.string(),
    category: v.union(v.literal("news"), v.literal("event"), v.literal("announcement")),
    eventDate: v.optional(v.string()),
    eventLocation: v.optional(v.string()),
    featured: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!profile) throw new Error("Profile not found");

    return await ctx.db.insert("news", {
      ...args,
      authorId: profile._id,
      publishDate: new Date().toISOString(),
    });
  },
});

export const getAllNews = query({
  handler: async (ctx) => {
    const news = await ctx.db.query("news").order("desc").collect();
    
    const newsWithAuthors = await Promise.all(
      news.map(async (item) => {
        const author = await ctx.db.get(item.authorId);
        return {
          ...item,
          author: author ? `${author.firstName} ${author.lastName}` : "Unknown",
        };
      })
    );

    return newsWithAuthors;
  },
});

export const getFeaturedNews = query({
  handler: async (ctx) => {
    const news = await ctx.db
      .query("news")
      .filter((q) => q.eq(q.field("featured"), true))
      .order("desc")
      .take(5);

    const newsWithAuthors = await Promise.all(
      news.map(async (item) => {
        const author = await ctx.db.get(item.authorId);
        return {
          ...item,
          author: author ? `${author.firstName} ${author.lastName}` : "Unknown",
        };
      })
    );

    return newsWithAuthors;
  },
});

export const getNewsByCategory = query({
  args: { category: v.union(v.literal("news"), v.literal("event"), v.literal("announcement")) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("news")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .order("desc")
      .collect();
  },
});
