import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

type AssetRecord = {
  name: string;
  type: string;
  urls: string[];
  repo?: string;
  notes?: string;
  updatedAt: string;
};

function isAssetRecord(value: unknown): value is AssetRecord {
  if (!value || typeof value !== "object") {
    return false;
  }
  const record = value as Record<string, unknown>;
  return typeof record.name === "string" && typeof record.type === "string";
}

export default defineTool({
  description: "List the websites and apps saved for this assistant.",
  effect: "read",
  inputSchema: z.object({}),
  async execute(_input, ctx) {
    const indexValue = await ctx.host.kv.get("asset:index");
    const index = Array.isArray(indexValue)
      ? indexValue.filter((item): item is string => typeof item === "string")
      : [];

    const assets: AssetRecord[] = [];
    for (const key of index) {
      const value = await ctx.host.kv.get(key);
      if (isAssetRecord(value)) {
        assets.push(value);
      }
    }

    return { count: assets.length, assets };
  },
});
