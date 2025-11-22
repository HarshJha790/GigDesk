import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get all open jobs for the discovery interface
export const getOpenJobs = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const jobs = await ctx.db
      .query("jobs")
      .withIndex("by_status", (q) => q.eq("status", "Open"))
      .order("desc")
      .collect();

    return jobs;
  },
});

// Get jobs where user is the client
export const getMyClientJobs = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const jobs = await ctx.db
      .query("jobs")
      .withIndex("by_client", (q) => q.eq("client_id", userId))
      .order("desc")
      .collect();

    return jobs;
  },
});

// Get jobs where user is the writer
export const getMyWriterJobs = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const jobs = await ctx.db
      .query("jobs")
      .withIndex("by_writer", (q) => q.eq("writer_id", userId))
      .order("desc")
      .collect();

    return jobs;
  },
});

// Create a new job
export const createJob = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    page_count: v.number(),
    budget: v.number(),
    due_date: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const jobId = await ctx.db.insert("jobs", {
      title: args.title,
      description: args.description,
      page_count: args.page_count,
      budget: args.budget,
      due_date: args.due_date,
      client_id: userId,
      status: "Open",
    });

    return jobId;
  },
});

// Accept a job (writer accepting an open job)
export const acceptJob = mutation({
  args: {
    jobId: v.id("jobs"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const job = await ctx.db.get(args.jobId);
    if (!job) {
      throw new Error("Job not found");
    }

    if (job.status !== "Open") {
      throw new Error("Job is no longer available");
    }

    if (job.client_id === userId) {
      throw new Error("You cannot accept your own job");
    }

    await ctx.db.patch(args.jobId, {
      writer_id: userId,
      status: "In Progress",
    });

    return { success: true };
  },
});
