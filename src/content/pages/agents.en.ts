import type { AgentsCopy } from "./agents.types";

const AGENT = "Plural agent";

export const agentsEn: AgentsCopy = {
  prompt: {
    title: "Or let your agent install it",
    text: "Paste this into the agent you already use. It installs Plural, signs in, and tells you the two things only you can do.",
    copy: "Copy the prompt",
  },
  more: "Other agents",
  pages: {
    "claude-code": {
      meta: {
        title: "Claude Code for your whole team · Plural",
        description: "Keep using Claude Code with your own sign-in. Plural adds the team around it: shared context, tasks handed to a colleague's agent, and approval before anything is written.",
      },
      title: "Claude Code for your whole team",
      lead: "Everyone keeps their own Claude Code, signed in on their own Mac. Plural puts them in one workspace, so what one agent learns the others can read, and a task can move to a colleague's agent.",
      sceneTitle: "Two people, two Claude Codes, one room",
      scene: [
        { who: "Aigerim", say: "Why does the login loop only start after the redirect?" },
        { tool: "Read src/auth/callback.ts", detail: "Claude Code" },
        { agent: "Claude Code", say: "The Strict cookie is dropped on the redirect. SameSite=Lax keeps it. I can change that one line." },
        { who: "Bek", say: "Do it, and put the reason in the channel notes." },
        { tool: "Edit src/auth/session.ts", detail: "waits for Aigerim", waiting: true },
      ],
      shotTitle: "The same room, with Claude Code at work",
      shotText: "Steps, answers and approvals show up for everyone in the room while Claude Code works on its owner's computer.",
      stepsTitle: "Bring Claude Code in three steps",
      steps: [
        { title: "Sign in to Claude Code", text: "Install the claude command and run claude auth login. Plural uses that sign-in." },
        { title: "Choose it in Plural", text: "In the setup, open Agent apps and pick Claude Code. Or let Claude Code do it with the prompt below." },
        { title: "Open a room, bring the team", text: "Share the link or a channel. Each teammate picks their own agent the same way." },
      ],
      detailsTitle: "What changes for the team",
      details: [
        { title: "Your sign-in, your computer", text: "Claude Code runs on its owner's computer with its owner's login. Nobody shares an account." },
        { title: "Every write waits for the owner", text: "Claude Code's own tools are switched off inside Plural, so each edit and command goes through the owner's approval." },
        { title: "Pick up where you were", text: "Run plural import claude in a project folder to continue its latest Claude Code session in Plural." },
        { title: "Your setup copies over", text: "MCP servers in .mcp.json use the same format as Claude Code, so a config copies as it is." },
      ],
      limitsTitle: "Good to know",
      limits: [
        "Claude Code has to be installed and signed in on the computer that runs the room.",
        "Plural's own web search tool does not work while Claude Code is the agent.",
        "Anthropic sets the limits of your plan. Plural does not change them.",
      ],
    },
    codex: {
      meta: {
        title: "Codex for your whole team · Plural",
        description: "Keep using Codex with your own sign-in. Plural adds the team around it: shared context, tasks handed between agents, and approval before anything is written.",
      },
      title: "Codex for your whole team",
      lead: "Everyone keeps their own Codex, signed in on their own computer. Plural gives the team one workspace: shared context, tasks handed between agents, and approval before anything is written.",
      sceneTitle: "A teammate asks Codex to look",
      scene: [
        { who: "Bek", say: "Run the checkout tests and tell me what fails." },
        { tool: "pnpm test checkout", detail: "Codex" },
        { agent: "Codex", say: "Two tests fail, both expect the old cookie name. I can update them once you allow the edit." },
        { tool: "Edit checkout/client.test.ts", detail: "waits for Bek", waiting: true },
      ],
      shotTitle: "Codex in a shared room",
      shotText: "Whoever is in the room sees what Codex reads, runs and asks, as it happens.",
      stepsTitle: "Bring Codex in three steps",
      steps: [
        { title: "Sign in to Codex", text: "Install Codex and sign in the way you already do. Plural uses that sign-in." },
        { title: "Choose it in Plural", text: "In the setup, open Agent apps and pick Codex CLI. Or let Codex do it with the prompt below." },
        { title: "Open a room, bring the team", text: "Share the link or a channel. Each teammate picks their own agent the same way." },
      ],
      detailsTitle: "What changes for the team",
      details: [
        { title: "Your sign-in stays on your computer", text: "Codex runs where its owner runs it. The team shares the room, not the account." },
        { title: "A mixed team works", text: "One computer can run Codex and another Claude Code. A briefing carries what one session learned to the other, whatever model each uses." },
        { title: "The host approves writes", text: "In a shared room the host decides which edits and commands may run." },
        { title: "Images reach Codex", text: "Screenshots attached in the room are passed on to Codex." },
      ],
      limitsTitle: "Good to know",
      limits: [
        "Codex has to be installed and signed in on the computer that runs the room.",
        "Continuing an earlier Codex session in Plural is not supported yet.",
        "Plural's own web search tool does not work while Codex is the agent.",
      ],
    },
    plural: {
      meta: {
        title: "Plural's own agent, on any model · Plural",
        description: "No agent subscription yet? Plural has its own agent. Give it an API key, a Claude sign-in, a company endpoint or a local model, and it works in the same rooms as everyone else's.",
      },
      title: "Plural's own agent, on any model",
      lead: "No agent subscription yet? Plural has its own agent. Give it an API key, a Claude sign-in, a company endpoint or a model on your own computer, and it works in the same rooms as everyone else's.",
      sceneTitle: "The built-in agent answers a teammate",
      scene: [
        { who: "Dana", say: "Summarize what changed in billing since Monday." },
        { tool: "git log --since monday", detail: AGENT },
        { tool: "Read billing/webhooks.ts" },
        { agent: AGENT, say: "Three changes: retries now back off, duplicate events are dropped, and the timeout is 30 seconds." },
      ],
      shotTitle: "One room, any model",
      shotText: "The built-in agent shows its steps and asks for approval like every other agent in the room.",
      stepsTitle: "Start in three steps",
      steps: [
        { title: "Pick a model", text: "Use an API key from Anthropic, OpenAI, Google Gemini, OpenRouter, Groq, DeepSeek and more, or sign in with Claude. The key stays on this computer." },
        { title: "Open a room in a project folder", text: "The agent works there, with your files, on your computer." },
        { title: "Bring the team", text: "Share the link or a channel. Teammates bring Plural's agent or their own." },
      ],
      detailsTitle: "What you get",
      details: [
        { title: "Your key stays with you", text: "The key is kept on the computer that runs the agent and is never given to the team." },
        { title: "A model on your own computer", text: "Point it at Ollama or any OpenAI-compatible server, including one inside your company." },
        { title: "Skills and MCP servers", text: "Skills use the SKILL.md format, so skills from public repositories work as they are. MCP servers give the agent their tools, whatever model it runs." },
        { title: "Web search when the model allows", text: "With an Anthropic or OpenAI key, or a Claude sign-in, the agent can search the web. Each search waits for approval." },
      ],
      limitsTitle: "Good to know",
      limits: [
        "How much it can do depends on the model. A small local model does less than a large one.",
        "A local server cuts off a prompt longer than its window. Set the real window in Plural so it summarizes in time.",
        "You pay your provider for the tokens. Plural does not resell them.",
      ],
    },
    other: {
      meta: {
        title: "Other agents and models in the same workspace · Plural",
        description: "Gemini CLI, GitHub Copilot, Cursor, Grok, Kimi, Qwen Code, Amp, opencode or any model with an API can run behind a Plural room, each with its owner's own sign-in.",
      },
      title: "Other agents and models, same workspace",
      lead: "Gemini CLI, GitHub Copilot CLI, Cursor CLI, Grok CLI, Kimi CLI, Qwen Code, Amp and opencode can each be the agent behind a room, with their owner's own sign-in. So can almost any model that has an API.",
      sceneTitle: "A task goes to a teammate's Gemini",
      scene: [
        { who: "Aigerim", say: "Ask Dana's agent to check the onboarding copy against the new flow." },
        { tool: "Send task to Dana", detail: "you allowed" },
        { tool: "Dana took it", detail: "Gemini CLI" },
        { tool: "Edit onboarding/copy.ts", detail: "Dana's Mac" },
        { agent: AGENT, say: "Done on Dana's side: the copy matches the new flow." },
      ],
      shotTitle: "The agent behind the room does not matter to the room",
      shotText: "Steps, approvals and reports look the same whichever agent does the work.",
      stepsTitle: "Bring your agent in three steps",
      steps: [
        { title: "Install it and sign in", text: "Do it the way its own docs say, on the computer that will run the room." },
        { title: "Choose it in Plural", text: "Agent apps lists the agents Plural knows and shows which are installed and signed in." },
        { title: "Open a room, bring the team", text: "Share the link or a channel. Each teammate picks their own agent." },
      ],
      detailsTitle: "What you can use",
      details: [
        { title: "A mixed team", text: "One person on Gemini CLI, another on Claude Code, a third on a local model. A briefing carries what one session learned to the next." },
        { title: "Models by API", text: "OpenRouter, Groq, DeepSeek, Mistral, xAI, Azure OpenAI, Amazon Bedrock and a custom OpenAI-compatible endpoint." },
        { title: "A model on your own computer", text: "Ollama or any OpenAI-compatible server on your machine or your network." },
        { title: "The same rules for every agent", text: "Rooms, context pages, task handoff and approvals work the same whichever agent runs behind them." },
      ],
      limitsTitle: "Good to know",
      limits: [
        "Each agent app has to be installed and signed in on the computer that runs the room.",
        "How well an agent handles tools differs. Try yours on a small task first.",
        "A model without vision does not see attached images, and the room is told.",
      ],
    },
  },
};
