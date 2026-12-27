import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "The assistant can list saved assets.",
  async test(t) {
    await t.send("Use the list_assets tool and tell me how many assets are saved.");
    t.succeeded();
    t.calledTool("list_assets");
  },
});
