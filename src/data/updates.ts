// Release notes for /updates, newest first. Written from the merged pull requests of each release on GitHub,
// in people's words: what you can do now, not how it was built. Keep `version` and `date` as on the release.

import type { ShotName } from "@/lib/shots";

export type ChangeKind = "new" | "improved" | "fixed";

export interface Release {
  version: string;
  date: string; // ISO day of the GitHub release
  title: string;
  summary: string;
  changes: Partial<Record<ChangeKind, string[]>>;
  // A capture that shows the headline change: one of today's (src/lib/shots.ts), or an old file kept as it was.
  shot?: { alt: string; frame: string } & ({ name: ShotName } | { src: string; width: number; height: number });
}

export const RELEASES: Release[] = [
  {
    version: "0.4.16",
    date: "2026-12-25",
    title: "Tasks for the whole team, and changes you can read",
    summary: "A channel has tasks a colleague can take or hand over, big changes read by chapter, and files live in the channel.",
    changes: {
      new: [
        "Tasks in a channel. Take one, and your agent works on it in a session and a branch of its own, away from the files you have open.",
        "Turn what was said into a task: ask the agent in any session. When you write one yourself, your agent can read the code first and ask what is missing.",
        "Send a task for review: Plural opens the pull request, watches its checks and lets the agent repair a failed one, twice at most. A merge closes the task.",
        "Hand a task over halfway to a colleague, or to whoever takes it first. The branch and your note go with it, the conversation with the agent does not.",
        "Read a change by chapter: the agent tells what each part does with its code beside it, and what the story leaves out is listed apart.",
        "Files in a channel, with versions and notes on the text or on a point of a picture. The desktop app can start a session that fixes a file by its notes.",
        "Ask the agent to run Plural: open the terminal, a file or your inbox, or write to a channel. Whatever others will see waits for your yes.",
        "Use a model server of your own: the app now has fields for its address, its model and its key.",
      ],
      improved: [
        "One panel beside the chat: Changes, People and Agent, with the preview, the terminal and the documents in tabs next to them.",
        "Replies are written at an even pace, and sessions open faster.",
        "Sessions get a short name after the first prompt, and hovering shows the long one whole.",
        "Auto mode and trust now cover reading the web, and a permission for the session covers a whole site instead of one page.",
        "A shared link opened in the browser asks for the installed app by itself. In Safari there is a button for it.",
        "With no agent at work the app uses far less of the processor when you have many Claude Code sessions.",
        "The Computers page in Settings is now called Devices.",
      ],
      fixed: [
        "The agent sees the pictures and PDFs it reads from the project.",
        "Files the chat names open on a click, also from outside the session's folder.",
        "In a problem report the box that lets us write to you starts unticked, and no location is worked out from your IP address.",
      ],
    },
    shot: { name: "tasks", alt: "The tasks of a channel: what is up next, what is in progress and with whom, and what waits for a review.", frame: "Tasks" },
  },
  {
    version: "0.4.15",
    date: "2026-12-23",
    title: "Worktrees, a terminal and visible steps",
    summary: "A session can work in a git worktree of its own, the host has a terminal beside the chat, and everyone in the session sees which step the agent is on.",
    changes: {
      new: [
        "Start a session in a git worktree of its own from the desktop app: it works on a separate branch, and the Changes tab merges or discards it.",
        "A terminal beside the chat in the desktop app, for the host only: guests do not see it and the agent does not read it.",
        "For longer work the agent keeps a list of steps above the message box, open to everyone in the session.",
        "Put files back: under a message, the host returns the files the agent has changed since. What commands changed is not undone.",
        "Review in the Changes tab: a built-in sub-agent looks for bugs, regressions, missing tests and leaked secrets, and changes nothing.",
        "Copy link gives a link to watch the session for 24 hours, and whoever opens it can ask to write. An organization has an invite link too, good for 7 days.",
        "The agent reads notebooks from the project, and keeps notes about it for later sessions once the host approves them.",
        "Sandboxed commands on the Mac: a permission mode where commands run without asking, with no network and no changes outside the project.",
        "Ask the agent to connect an MCP server, and it does once the host approves. Telegram is in the MCP store.",
        "plural run does one task without a window, for scripts and CI.",
        "Settings has pages for shortcuts, short lessons and the plans of your organizations. The model menu sets the effort.",
      ],
      improved: [
        "Long conversations are summarized later and by the model's real window, and the meter shows what fills the context.",
        "A message sent while the agent works reaches it after its current step, not at the end of the run.",
        "The agent is told when a command it left in the background ends, and goes on by itself. The host can stop each one.",
        "Teammates' sessions sit under their channel in the sidebar, and replies stream smoothly.",
        "The app opens without an intro. The first window asks who will do the work and offers the projects Claude Code and Codex worked in.",
        "An imported Claude Code or Codex session takes the turns added there since.",
        "On the Mac an update downloads in the background and waits for you to restart. You can report a problem from the app, and nothing is sent until you press Send.",
      ],
      fixed: [
        "Summarizing a long conversation again no longer loses the earlier summary.",
        "Joining by a link no longer adds a second participant or spends a second invite.",
        "A plugin that adds an MCP server no longer stops the host.",
        "A linked account always sees the organizations rail.",
      ],
    },
  },
  {
    version: "0.4.14",
    date: "2026-12-17",
    title: "The organization's plan in one place",
    summary: "Whoever manages an organization sees its plan in the settings, and a room you have already checked stays checked.",
    changes: {
      new: [
        "A Plan section in the organization's settings, for its managers: which plan it has, until when, and the price for everyone who shares.",
        "The invite dialog says when an invitation adds a paid place.",
      ],
      fixed: [
        "A room you have just checked no longer turns to Finished, not seen again by itself.",
        "Stacked avatars in a channel have a round ring instead of a square one.",
      ],
    },
  },
  {
    version: "0.4.13",
    date: "2026-12-17",
    title: "Plural on Windows and Linux, in beta",
    summary: "The desktop app now runs on Windows and Linux too. The agent asks a teammate's agent questions, and the host's consent stays the host's.",
    changes: {
      new: [
        "The desktop app for Windows (an .exe installer) and Linux (an AppImage and a .deb for x64 and ARM64), with the engine inside.",
        "The room's agent can ask a teammate's agent a question. It is answered by reading only, and the lender can let questions through without being asked each time.",
        "Every emoji with search, Plural's own stickers, formatted text and GIFs in chat. A reaction shows who put it.",
        "Two living wallpapers, Dots and Phase table, in place of the eight painted ones.",
      ],
      improved: [
        "When the agent needs the host's consent, it asks the host, not the person who sent the prompt, and the answer carries the name of who gave it.",
        "Commands that delete or discard much at once, like git reset --hard or a forced push, always wait for the host, in every mode.",
        "A guest's run no longer gets the team's pinned pages and channel chat in its prompt.",
        "The agent mends a tool call's nearly right JSON, is told when it goes round in a circle, and ends a run out of steps with an account of where it stands.",
        "Setup opens on one sentence and one button.",
      ],
      fixed: [
        "A site that refuses to be framed says so in the preview, with Open in browser and Try again.",
        "Open the page again in the desktop app opens the sign-in page.",
      ],
    },
  },
  {
    version: "0.4.12",
    date: "2026-12-14",
    title: "Find a room, continue a session",
    summary: "With many rooms in a team, the sidebar shows what waits for you and what is in progress. A new session can pick up where Claude Code or Codex left off.",
    changes: {
      new: [
        "The sidebar shows the rooms waiting for you and the rooms in progress, yours first.",
        "The channel page shows people and their live rooms beside the chat. Mission control filters by channel and groups by person.",
        "Continue a Claude Code, Codex or pi session from this computer in a new Plural session.",
        "A message sent while the agent is busy waits in a visible queue and goes in when the agent finishes its turn.",
        "Sounds when the agent finishes or needs you.",
      ],
      improved: [
        "A streaming reply renders once a frame instead of once a token: long answers ask much less of your computer.",
        "Code in replies is easier to read.",
        "Rooms connect only through Plural's relay.",
      ],
    },
  },
  {
    version: "0.4.11",
    date: "2026-12-13",
    title: "Long sessions stay signed in",
    summary: "A session open for more than a day keeps working.",
    changes: {
      fixed: [
        "A session open longer than a day no longer refuses commands with token expired: the host renews its tokens in time, and 0.4.9 and 0.4.10 apps get them without an update.",
      ],
    },
  },
  {
    version: "0.4.10",
    date: "2026-12-13",
    title: "Your phone as the host, and a safer agent",
    summary: "Open your own room from a paired browser and you are its host there too. Plural starts on the agent you already have. The terminal client is gone: you work in the desktop app and the browser, and plural-host is now plural.",
    changes: {
      new: [
        "A browser paired with your computer joins its rooms as the host: prompt and approve from your phone too.",
        "Clone a GitHub repository and open it as a project, next to every Open a project folder.",
        "With nothing picked, sessions run on the agent app already on your computer: Claude Code, Codex, Gemini and others.",
        "Pick your status emoji from a set instead of typing it.",
        "Claude Fable 5.2 in the Claude Code and Anthropic model lists.",
      ],
      improved: [
        "Setup ends with one button, Go to Plural.",
        "Writes to files that make other programs run something, like .git, .mcp.json or CI workflows, always ask the host, in every mode.",
        "The agent never reads credential stores in your home folder, and a workspace's MCP servers stay off until the host turns them on.",
        "Pairing goes only through Plural's relay, and linking plural login asks you to type the code Plural showed you.",
        "The relay holds firmer limits on message size, speed and rooms.",
      ],
      fixed: [
        "A pairing link opened over a page that is already open works like on a fresh load.",
        "The usage notice in setup no longer covers the Continue button.",
      ],
    },
  },
  {
    version: "0.4.9",
    date: "2026-12-12",
    title: "Encrypted rooms, handoff and the bell",
    shot: { name: "handoff-ask", alt: "Bek's inbox in the Plural desktop app: from Alia Karimova a handoff, a review of fix/login-redirect and a task to switch the checkout cookie to SameSite=Lax.", frame: "Plural" },
    summary: "What you say to a session is sealed between you and its host, work passes between colleagues, and one bell gathers all that waits for you.",
    changes: {
      new: [
        "Rooms are encrypted between each person and the host, and a session shows whether the relay can read it.",
        "Hand a task to a colleague's agent: it runs on their computer and the answer comes back to you. The sent list shows what is still out.",
        "One bell in the title bar for all that waits: messages, mentions, approvals and tasks.",
        "Telegram and Discord in the desktop settings.",
        "Living wallpapers, mention alerts, a reply button, coloured tags and avatars in rooms.",
        "Open a file from a reply in your own editor.",
        "A search of the context also finds what was said in the channels' chats.",
      ],
      improved: [
        "Idle Claude processes, the built-in browser and the warm host no longer hold memory.",
        "A smoother mission control and easier to read replies.",
      ],
      fixed: [
        "Voice messages on macOS ask for the microphone instead of recording silence.",
        "The agent's question goes only to the person whose prompt it is answering.",
      ],
    },
  },
  {
    version: "0.4.8",
    date: "2026-12-11",
    title: "Changes, from diff to push",
    shot: { name: "done", alt: "A Plural session after the host allowed the edit: the diff of src/auth/session.ts changes SameSite=Strict to SameSite=Lax, and the agent says the tests still pass.", frame: "Plural" },
    summary: "Review and ship the agent's work without leaving the session, and keep a room to yourself until you share it.",
    changes: {
      new: [
        "Changes works in every repository of the session's folder: read a whole repository's diff, resolve conflicts, push, stash and read the history.",
        "A room stays on your computer until you share it, and limits count only the rooms you share.",
        "Turn the relay on and off under a running room.",
        "A search of the context names the section that matched and asks the channel's connectors too. Owners and admins see what was searched.",
      ],
      improved: [
        "Working dots instead of spinners and no idle loops: the app asks less of your computer.",
        "A signed-in host keeps its room while away.",
      ],
      fixed: [
        "A picture sent in a channel is not lost when you leave the chat.",
        "Attaching a file no longer empties the message box.",
        "A preview the host opened waits for its server and loads by itself.",
        "The Claude login is renewed instead of shown as expired.",
      ],
    },
  },
  {
    version: "0.4.7",
    date: "2026-12-10",
    title: "Pick up past sessions",
    summary: "Continue your Claude Code and Codex sessions in Plural, and answer the agent in your own words.",
    changes: {
      new: [
        "Pick up past sessions by folder and read them like Plural's own.",
        "Open the files the agent names in its replies.",
        "Skills can be always on.",
      ],
      improved: [
        "Calmer approval and question cards that show every word.",
        "Answer the agent's question with a sentence, not only a choice.",
      ],
      fixed: [
        "A session keeps its agent and permission mode.",
        "A past session from an agent the page does not know no longer blanks the page.",
      ],
    },
  },
  {
    version: "0.4.6",
    date: "2026-12-10",
    title: "Everyday fixes",
    summary: "Bugs we found using Plural ourselves, every day.",
    changes: {
      fixed: [
        "A round of small fixes across the app, found while working in Plural day to day.",
      ],
    },
  },
  {
    version: "0.4.5",
    date: "2026-12-09",
    title: "Inbox, @Plural and the phone",
    summary: "Send work to a colleague, ask @Plural in a channel, and take Plural with you on your phone.",
    changes: {
      new: [
        "An inbox for work between colleagues: /ask, /task, /review and /tell send a card they can start in a new session.",
        "Rules per sender decide which cards run by themselves.",
        "@Plural answers in the channel chat, and a new team gets its first steps.",
        "A phone layout, new sessions inside an organization, and back and forward.",
        "Continue Claude Code and Codex sessions.",
        "All settings in one window.",
      ],
    },
  },
  {
    version: "0.4.4",
    date: "2026-12-08",
    title: "Context, chat and connectors",
    summary: "The team's knowledge, talk and tools move into the workspace, next to the agents.",
    changes: {
      new: [
        "Pages for the organization and each channel: pinned ones reach every agent, the rest it searches.",
        "Channel chat with topics, files and voice messages, direct messages and profiles.",
        "Private rooms that a teammate enters on the owner's yes.",
        "Connectors: add an MCP server once, and its key stays on the hub.",
        "An agent can put a question to another room of the organization.",
        "Switch channels, sessions and organizations from the keyboard.",
      ],
      improved: ["Rooms in the background are lighter on your computer."],
      fixed: ["A short reconnect no longer fills the chat with joined and left lines."],
    },
  },
  {
    version: "0.4.3",
    date: "2026-12-07",
    title: "Easier to install and update",
    summary: "One command installs the Mac app, and the app updates itself from its own menu.",
    changes: {
      new: [
        "Install the Mac app with install.sh --app: it downloads the newest build and checks it.",
        "Update the app from Settings or the File menu.",
      ],
    },
  },
  {
    version: "0.4.2",
    date: "2026-12-06",
    title: "The app carries its engine",
    summary: "Download the Mac app and start: there is nothing else to install.",
    changes: {
      new: [
        "The Mac app has the engine inside and replaces an older one that is still running.",
        "Open Plural at login without a window, so the web app finds your computer.",
      ],
    },
  },
  {
    version: "0.4.0",
    date: "2026-12-05",
    title: "Plural Workspaces",
    summary: "Organizations, channels and shared rooms, in one app for the Mac and the browser.",
    changes: {
      new: [
        "Create an organization, invite people and give each area of work a channel.",
        "Share a room to a channel: members see it and join in one click. You choose who may share.",
        "The web app and the Mac app are now the same app.",
        "Attach any text file, PDFs and big screenshots.",
      ],
      improved: ["A new room starts faster."],
      fixed: ["Stop ends the running command and everything it started, and a timed-out command says why."],
    },
  },
  {
    version: "0.3.2",
    date: "2026-12-01",
    title: "Start like the desktop app",
    summary: "The web client lists your projects with their sessions, and a new session opens straight into the chat. No form on the way.",
    changes: {
      new: [
        "Projects on the left: the folders your computer works in, each with its sessions. A green dot marks one that is running.",
        "New session, or + on a project, starts a session there and opens it as a chat. Picking a stopped session continues it.",
        "With no session open, the page greets you as the desktop app does: open a project folder, or join with a link.",
        "Hand the host's seat to someone in the room from the browser, and choose the folder when you take one over.",
      ],
      improved: [
        "The last step of the setup fits on one screen: start in one of your projects, another folder, or pick up a recent session. Room name, team and relay are under More options.",
        "A line under the message box says when a message goes to the room only and the agent will read it but not answer.",
        "People's colours spread over the whole colour wheel, so two people rarely look alike.",
      ],
      fixed: [
        "Esc no longer stops the agent's run; it leaves the message box. Stop with the Stop button or /abort.",
        "A message written while the room reconnects stays in the box instead of being lost.",
        "Rooms you were in come back in the list after a reload.",
      ],
    },
  },
  {
    version: "0.3.1",
    date: "2026-11-30",
    title: "The host starts again",
    summary: "0.3.0's host from the installer stopped as soon as it started. This one starts, with code mode on.",
    changes: {
      fixed: [
        "plural-host from install.sh or plural update starts again. In 0.3.0 it stopped with an error about code mode; PLURAL_CODE_MODE=0 was the way around it, and is no longer needed.",
        "If the code sandbox cannot start on a computer, the agent keeps its usual file tools instead of the host stopping.",
      ],
    },
  },
  {
    version: "0.3.0",
    date: "2026-11-29",
    title: "Your computer in your pocket",
    summary: "Run your sessions from a phone, talk to them from Telegram and Discord, hand the host's seat to someone else, and let the agent ask the people in the room.",
    changes: {
      new: [
        "Control your computer from your phone or any browser: see what runs, continue a saved session, start one in a shared folder, and send a teammate its room link. Pair a device once with a link from My computers; the computer asks you before it lets a device in, turns remote access on or shares a folder. No port is opened.",
        "Talk to a session from Telegram or Discord. Pair the bot with a code, follow your session from a private chat, add it to a group, and answer the agent's requests or stop a run from the chat.",
        "Hand the host's seat to someone in the room: their computer takes the session with all of its history, and you stay on as a participant.",
        "Approvers: the host can name people who may let the agent run a command once, or refuse it.",
        "The agent can ask the room a question and wait for the answer, hand a task to a teammate who lends their agent, and ask another session of your team what it knows.",
        "The host picks whose agent answers guests, and turns sub-agents on and off.",
      ],
      improved: [
        "Code mode is on: the agent reads, searches and edits many files in one step, inside a sandbox, and every call it makes still asks for approval. PLURAL_CODE_MODE=0 gives the plain tools.",
        "One host per session: continuing a session that already runs opens it instead of starting a second host, and plural rm refuses a session that is running.",
        "Secrets are masked in the agent's streamed text and in every field of every event, not only in tool output.",
        "After the relay restarts, a stale connection gets a clear reconnect instead of a token error.",
      ],
    },
  },
  {
    version: "0.2.31",
    date: "2026-11-25",
    title: "Shown around",
    summary: "A first visit to a room now comes with a short tour, room settings are easier to read, and your earlier messages show up as you step back through them.",
    changes: {
      new: [
        "A first-visit tour in the web client points at the composer, who may prompt, what the agent may do and who is in the room. Skip it any time.",
        "Up in the composer now lists your earlier messages and shows where you are, in the terminal and the browser.",
        "The terminal keeps your last hundred prompts between sessions.",
        "The room panel shows everyone what the agent may do, and the host can change it from there.",
      ],
      improved: [
        "Room settings are grouped and drawn as tiles, with permission modes ordered from safest to riskiest.",
        "The top bar, the trace and the command list fit narrow screens and phones.",
      ],
      fixed: [
        "A shared room or team link opens right away, even if you are already in a team.",
        "Tables in the agent's replies show as tables in the web client.",
        "Long code no longer makes the room scroll sideways on a phone.",
        "Attached images load again after a reconnect.",
      ],
    },
    shot: { src: "/shots/room-tour.png", width: 2880, height: 1800, alt: "The first-visit tour in the web client, explaining the Ask, Auto and Danger zone permission modes beside the room panel.", frame: "plrl.host/app" },
  },
  {
    version: "0.2.30",
    date: "2026-11-17",
    title: "Pick up where you left off",
    summary: "A session stays on your computer after the room closes. Now the web client brings it back, with everything that was said.",
    changes: {
      new: [
        "Start a room lists the sessions this computer keeps. Continue opens one again, in the same folder.",
        "A relay can ask hosts to be signed in, and the host says so before it opens a room: run plural login.",
      ],
      improved: [
        "The installer starts the host once, so your first plural login opens the browser in about a second.",
        "The installer points out older copies of plural on your PATH, and plural update names a daemon that still runs the old version.",
        "The terminal client now looks like the web client, with a menu that fits the window.",
        "One inbox for approvals and requests, the same in the terminal and the browser.",
      ],
    },
  },
  {
    version: "0.2.29",
    date: "2026-11-14",
    title: "Danger zone",
    summary: "Tired of approving every command a teammate's prompt starts? Hand the room over, knowingly.",
    changes: {
      new: [
        "Danger zone: what a guest asks the agent to change or run goes through without asking you. Turned on by name, after a warning, and off when the room restarts.",
        "Up and down in the composer bring back your last hundred messages.",
      ],
      improved: [
        "Start a room in fewer steps: one press picks the folder and starts.",
        "The trace button says Trace.",
        "Slash commands are defined once for the terminal and the browser.",
      ],
      fixed: [
        "Vite apps run in the shared preview.",
        "A long command no longer pushes the approval buttons out of view.",
      ],
    },
  },
  {
    version: "0.2.28",
    date: "2026-11-14",
    title: "Talk to the room, tag the agent",
    summary: "A plain message is chat between people. The agent reads it, and answers only when someone writes @plrl.",
    changes: {
      new: ["@plrl mentions call the agent; everything else is room chat it can read."],
    },
    shot: { src: "/shots/room-done.png", width: 2880, height: 1800, alt: "A Plural room where people talk and the agent answers a message that tags @plrl.", frame: "plrl.host/app" },
  },
  {
    version: "0.2.27",
    date: "2026-11-13",
    title: "Bring your context",
    summary: "Send a chat from Claude, ChatGPT or Grok to your session, and stop everything Plural runs with one command.",
    changes: {
      new: [
        "Import a chat's context through the MCP gateway with /import.",
        "plural stop ends the daemon, rooms, relays and agents on this computer.",
      ],
      improved: ["Speed benchmarks and agent evals run on every change."],
      fixed: ["Previews in the web canvas, and /ask in the web client."],
    },
  },
  {
    version: "0.2.26",
    date: "2026-11-12",
    title: "The right team",
    summary: "Small fixes to starting a room from the browser.",
    changes: {
      fixed: ["A room starts in the team you are in.", "Setup shows as three commands you can copy."],
    },
  },
  {
    version: "0.2.25",
    date: "2026-11-11",
    title: "Teams, everywhere",
    summary: "Be in more than one team, in the terminal and the browser, as one person on every device.",
    changes: {
      new: [
        "Several teams in the terminal, with plural team list and plural team use.",
        "In the browser: a team switcher and a window to manage each team.",
        "Rooms started from the web can be shown to a team.",
        "Team members are accounts, with a key per device.",
      ],
    },
    shot: { src: "/shots/team-watch.png", width: 2224, height: 844, alt: "A teammate's session opened from the team list in the web client.", frame: "plrl.host/app" },
  },
  {
    version: "0.2.24",
    date: "2026-11-11",
    title: "Choose your agent in the browser",
    summary: "Set up the agent on your computer, then pick it, and switch it, from the web page.",
    changes: {
      new: [
        "Choose and configure the agent from the web client, or with plural agent.",
        "Start a room from the web on your own relay.",
        "When a run fails, the host is offered another agent.",
      ],
      fixed: ["plural login shows the sign-in address before the browser answers."],
    },
  },
  {
    version: "0.2.23",
    date: "2026-11-10",
    title: "Host from the browser",
    summary: "A small daemon on your computer lets the web page start rooms there, in a folder you choose.",
    changes: {
      new: ["Start a room from plrl.host/app through the local daemon."],
    },
  },
  {
    version: "0.2.22",
    date: "2026-11-10",
    title: "Accounts",
    summary: "Sign in with Google and link a computer, so the browser and the terminal know it is you.",
    changes: {
      new: ["Sign in with Google in the web client.", "plural login links this computer to your account."],
      improved: ["Panels you can hide and resize, and agent logos."],
    },
  },
  {
    version: "0.2.21",
    date: "2026-11-09",
    title: "See what it builds",
    summary: "Share a server running on the host, and everyone opens it inside the room.",
    changes: {
      new: ["/preview shows a local server in the web canvas of everyone in the room."],
    },
  },
  {
    version: "0.2.20",
    date: "2026-11-09",
    title: "A new web client",
    summary: "The entry screen and the room, rebuilt in the same design as this site.",
    changes: {
      new: ["The browser client, rebuilt on HeroUI."],
    },
    shot: { src: "/shots/room-approval.png", width: 2880, height: 1800, alt: "The rebuilt web client: a room with the agent asking the host to approve an edit.", frame: "plrl.host/app" },
  },
];

// Earlier releases, one line each.
export const EARLIER: { version: string; date: string; line: string }[] = [
  { version: "0.2.18", date: "2026-11-05", line: "plural -p runs alone; --local wins over a relay from the environment" },
  { version: "0.2.17", date: "2026-11-03", line: "Licensed GPL-3.0-or-later; the host asks before opening a folder outside the session" },
  { version: "0.2.15", date: "2026-11-03", line: "Move between team sessions without reconnecting; paste images and long text" },
  { version: "0.2.12", date: "2026-11-02", line: "Approvals in one row with arrow keys; hooks and status lines for plugins" },
  { version: "0.2.11", date: "2026-10-31", line: "Teams in the browser; preview the site the agent writes" },
  { version: "0.2.8", date: "2026-10-30", line: "Host plugins with slash commands and tools; images to Claude Code and Codex" },
  { version: "0.2.7", date: "2026-10-29", line: "Teams: create, join, watch a teammate's session; a board you can pan and zoom" },
  { version: "0.2.5", date: "2026-10-29", line: "Sub-agents, a fast model, /usage and /agents" },
  { version: "0.2.4", date: "2026-10-28", line: "A chat-like room with a canvas, a shared board, quotes and inline diffs" },
  { version: "0.2.1", date: "2026-10-28", line: "The browser client; Claude Code and Codex as agents" },
  { version: "0.1.0", date: "2026-10-25", line: "The first release: one agent, one room, many people" },
];

// Month names written out, because Node's ICU on the server and the browser's can disagree and break hydration.
const MONTHS: Record<string, string[]> = {
  "en-US": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  "ru-RU": ["янв.", "февр.", "мар.", "апр.", "мая", "июн.", "июл.", "авг.", "сент.", "окт.", "нояб.", "дек."],
  "kk-KZ": ["қаң.", "ақп.", "нау.", "сәу.", "мам.", "мау.", "шіл.", "там.", "қыр.", "қаз.", "қар.", "жел."],
};

export function dayOf(date: string, tag = "en-US"): string {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  const month = (MONTHS[tag] ?? MONTHS["en-US"]!)[m - 1];
  if (tag === "en-US") return `${month} ${d}, ${y}`;
  if (tag === "kk-KZ") return `${y} ж. ${d} ${month}`;
  return `${d} ${month} ${y}`;
}

/** The words of a release in another language; version, date and the shot's file stay from RELEASES. */
export type ReleaseText = Pick<Release, "title" | "summary" | "changes"> & { alt?: string };
