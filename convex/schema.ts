import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
export default defineSchema({
  runs: defineTable({ title: v.string(), status: v.string(), killed: v.boolean() }),
  events: defineTable({ runId: v.id("runs"), step: v.string(), at: v.number() }).index("by_run", ["runId"]),
});
