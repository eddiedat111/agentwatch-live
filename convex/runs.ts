import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
export const list = query({ args: {}, handler: async (ctx) => ctx.db.query("runs").order("desc").take(20) });
export const create = mutation({ args: { title: v.string() }, handler: async (ctx, { title }) => ctx.db.insert("runs", { title, status: "running", killed: false }) });
export const kill = mutation({ args: { id: v.id("runs") }, handler: async (ctx, { id }) => ctx.db.patch(id, { status: "stopped", killed: true }) });
export const addEvent = mutation({ args: { runId: v.id("runs"), step: v.string() }, handler: async (ctx, a) => {
  const run = await ctx.db.get(a.runId); if (!run || run.killed) throw new Error("run stopped");
  return ctx.db.insert("events", { ...a, at: Date.now() });
}});
