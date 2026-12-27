import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

const AssetSchema = z.object({
  name: z.string().min(1),
  type: z.string().min(1),
  urls: z.array(z.string()).default([]),
  repo: z.string().optional(),
  notes: z.string().optional(),
});

type AssetRecord = {
  name: string;
  type: string;
  urls: string[];
  repo?: string;
  notes?: string;
  updatedAt: string;
};

export default defineTool({
  description:
    "Save or update one website or app the user owns. Use this when the user names a custom asset.",
  effect: "idempotent",
  inputSchema: AssetSchema,
  async execute(input, ctx) {
    const key = `asset:${input.name.trim().toLowerCase()}`;
    const record: AssetRecord = {
      name: input.name.trim(),
      type: input.type.trim(),
      urls: input.urls,
      repo: input.repo,
      notes: input.notes,
      updatedAt: new Date().toISOString(),
    };
    await ctx.host.kv.put(key, record);

    const indexValue = await ctx.host.kv.get("asset:index");
    const index = Array.isArray(indexValue)
      ? indexValue.filter((item): item is string => typeof item === "string")
      : [];
    if (!index.includes(key)) {
      index.push(key);
      await ctx.host.kv.put("asset:index", index);
    }

    return { saved: true, asset: record };
  },
});
