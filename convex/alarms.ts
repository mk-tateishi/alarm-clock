import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// 端末のアラーム一覧を取得
export const list = query({
  args: { deviceId: v.string() },
  handler: async (ctx, { deviceId }) => {
    return await ctx.db
      .query("alarms")
      .withIndex("by_device", (q) => q.eq("deviceId", deviceId))
      .collect();
  },
});

// アラームを追加
export const add = mutation({
  args: {
    deviceId: v.string(),
    time: v.string(),
    label: v.string(),
  },
  handler: async (ctx, { deviceId, time, label }) => {
    return await ctx.db.insert("alarms", {
      deviceId,
      time,
      label,
      enabled: true,
      snoozeUntil: null,
    });
  },
});

// アラームを更新(オン/オフ・スヌーズ)
export const update = mutation({
  args: {
    id: v.id("alarms"),
    enabled: v.optional(v.boolean()),
    snoozeUntil: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, { id, enabled, snoozeUntil }) => {
    const patch: Record<string, unknown> = {};
    if (enabled !== undefined) patch.enabled = enabled;
    if (snoozeUntil !== undefined) patch.snoozeUntil = snoozeUntil;
    await ctx.db.patch(id, patch);
  },
});

// アラームを削除
export const remove = mutation({
  args: { id: v.id("alarms") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
  },
});
