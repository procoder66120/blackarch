import { defaultGitHubAuth, githubChannel } from "@grok/agent-sdk/channels/github";

export default githubChannel({
  botName: "my-assistant-cyber-developer",
  cursorAccount: {
    repos: ["procoder66120/blackarch"],
    permissions: "read",
  },

  onPullRequest: (ctx, pr) => {
    if (pr.action !== "opened" && pr.action !== "synchronize") {
      return null;
    }
    return { auth: defaultGitHubAuth(ctx) };
  },
});
