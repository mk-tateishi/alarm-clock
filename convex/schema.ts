import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  alarms: defineTable({
    deviceId: v.string(), // 端末ごとの識別子(ブラウザのlocalStorageに保存)
    time: v.string(), // "HH:MM"
    label: v.string(),
    enabled: v.boolean(),
    snoozeUntil: v.union(v.string(), v.null()),
  }).index("by_device", ["deviceId"]),
});
