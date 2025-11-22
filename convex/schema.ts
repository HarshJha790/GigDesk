import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  jobs: defineTable({
    title: v.string(),
    description: v.string(),
    page_count: v.number(),
    budget: v.number(),
    due_date: v.number(), // timestamp
    client_id: v.id("users"),
    writer_id: v.optional(v.id("users")),
    status: v.union(
      v.literal("Open"),
      v.literal("In Progress"),
      v.literal("Completed"),
      v.literal("Awaiting Payment")
    ),
  })
    .index("by_status", ["status"])
    .index("by_client", ["client_id"])
    .index("by_writer", ["writer_id"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
