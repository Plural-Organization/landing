"use client";

import { useState } from "react";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar, AvatarGroup } from "@/components/lime/ui/avatar";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { List, ListItem } from "@/components/lime/ui/list";
import { Status } from "@/components/lime/ui/status";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/lime/ui/tabs";

// A small model of the Plural window: one team, its channels and rooms, and the room in the middle.
// The tabs switch what the middle shows. Names and files are made up but shaped like a real session.

const CHANNELS = ["backend", "frontend", "business"];
const ROOMS = [
  { name: "Token refresh", shared: true },
  { name: "Billing webhook", shared: true },
  { name: "Onboarding copy", shared: false },
];

function Sidebar() {
  return (
    <aside aria-label="Team" className="hidden w-52 shrink-0 flex-col gap-6 border-e border-line bg-surface p-4 lg:flex">
      <div className="flex flex-col gap-1">
        <p className="px-2 text-sm font-semibold text-fg">Channels</p>
        {CHANNELS.map((c, k) => (
          <p key={c} className={k === 0 ? "rounded-md bg-surface-3 px-2 py-1.5 text-sm font-medium text-fg" : "px-2 py-1.5 text-sm text-fg-2"}>
            # {c}
          </p>
        ))}
      </div>
      <div className="flex flex-col gap-1">
        <p className="px-2 text-sm font-semibold text-fg">Rooms in backend</p>
        {ROOMS.map((r, k) => (
          <p key={r.name} className={k === 0 ? "flex items-center justify-between rounded-md bg-surface-3 px-2 py-1.5 text-sm font-medium text-fg" : "flex items-center justify-between px-2 py-1.5 text-sm text-fg-2"}>
            {r.name}
            <span className="text-xs text-fg-3">{r.shared ? "shared" : "private"}</span>
          </p>
        ))}
      </div>
    </aside>
  );
}

const DIFF = [
  { sign: "-", text: "const expires = session.accessExpiresAt;" },
  { sign: "+", text: "const expires = session.refreshExpiresAt;" },
  { sign: "+", text: "if (expires < now()) return signOut(session);" },
];

function Room() {
  return (
    <div className="flex flex-col gap-4">
      <Message from="user">@plural the refresh token runs out early on mobile. Find out why.</Message>
      <div className="flex flex-col gap-1.5">
        <ToolCall status="done" label="Read auth/refresh.ts" detail="84 lines" />
        <ToolCall status="done" label="Ran pnpm test auth" detail="18 passed" />
        <ToolCall status="running" label="Editing auth/refresh.ts" />
      </div>
      <Message name="Plural agent">
        The refresh check reads the access token&apos;s expiry. I&apos;m switching it to the refresh token&apos;s own expiry and adding a test for it.
      </Message>
      <pre className="overflow-x-auto rounded-field bg-surface p-3 font-mono text-xs leading-normal text-fg">
        {DIFF.map((l) => (
          <span key={l.text} className={l.sign === "+" ? "block text-success-text" : "block text-danger-text"}>
            {l.sign} {l.text}
          </span>
        ))}
      </pre>
    </div>
  );
}

const INBOX = [
  { kind: "Review", from: "Bek", text: "Check the sessions API before Friday" },
  { kind: "Ask", from: "Dana", text: "Which env holds the Stripe test key?" },
  { kind: "Task", from: "Aigerim", text: "Port the login screen to the new tokens" },
];

function Inbox() {
  return (
    <List>
      {INBOX.map((i) => (
        <ListItem key={i.text} leading={<Avatar name={i.from} size="sm" />} title={i.text} description={`From ${i.from}`} trailing={<Badge>{i.kind}</Badge>} />
      ))}
    </List>
  );
}

const LAYERS = [
  { name: "Organization", note: "Who the team is and how it works", size: "0.4k tokens" },
  { name: "Channel: backend", note: "3 pinned notes, 2 MCP servers", size: "1.8k tokens" },
  { name: "Project", note: "AGENTS.md in the repo", size: "2.1k tokens" },
  { name: "Pulled from #frontend", note: "Card of the Login screen room", size: "0.6k tokens" },
];

function Context() {
  return (
    <List>
      {LAYERS.map((l) => (
        <ListItem key={l.name} title={l.name} description={l.note} trailing={<span className="text-sm text-fg-2">{l.size}</span>} />
      ))}
    </List>
  );
}

function Approvals() {
  return (
    <div className="flex flex-col gap-1.5">
      <ToolCall status="done" label="Wrote auth/refresh.ts" detail="approved by Aigerim" />
      <ToolCall status="done" label="Ran pnpm test auth" detail="allowed for this room" />
      <ToolCall status="running" label="Waiting to run pnpm db:migrate" detail="needs the host" />
      <p className="pt-2 text-sm text-fg-2">A task sent by a teammate never runs on auto-approval. The host says yes to every write.</p>
    </div>
  );
}

/** The request on the right: the one thing in the window that waits for a person. */
function Pending() {
  const [answer, setAnswer] = useState<"waiting" | "approved" | "declined">("waiting");
  return (
    <aside aria-label="Waiting for the host" className="hidden w-64 shrink-0 flex-col gap-4 border-s border-line bg-surface p-4 xl:flex">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-fg">In the room</p>
        <AvatarGroup>
          <Avatar name="Aigerim Sadykova" size="sm" />
          <Avatar name="Bek Omarov" size="sm" />
          <Avatar name="Dana Li" size="sm" />
        </AvatarGroup>
      </div>
      <Card variant="raised" className="gap-3 p-4">
        <p className="text-sm font-medium text-fg">Write auth/refresh.ts</p>
        <p className="font-mono text-xs text-fg-2">+12 −3 · 1 file</p>
        {answer === "waiting" ? (
          <div className="flex gap-2">
            <Button variant="solid" size="sm" className="flex-1" onClick={() => setAnswer("approved")}>Approve write</Button>
            <Button variant="ghost" size="sm" onClick={() => setAnswer("declined")}>Decline</Button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2" role="status">
            <Status status={answer === "approved" ? "done" : "failed"} label={answer === "approved" ? "Approved" : "Declined"} />
            <Button variant="ghost" size="sm" onClick={() => setAnswer("waiting")}>Undo</Button>
          </div>
        )}
      </Card>
    </aside>
  );
}

const VIEWS = [
  { id: "room", label: "Room", path: "Token refresh", body: <Room /> },
  { id: "inbox", label: "Inbox", path: "Your inbox", body: <Inbox /> },
  { id: "context", label: "Context", path: "What the agent knows", body: <Context /> },
  { id: "approvals", label: "Approvals", path: "Writes and commands", body: <Approvals /> },
];

export default function Workspace() {
  const [view, setView] = useState("room");
  const current = VIEWS.find((v) => v.id === view)!;
  return (
    <Tabs value={view} onValueChange={(v) => setView(String(v))} className="gap-6">
      <TabsList aria-label="Parts of the workspace" className="mx-auto w-auto justify-center">
        {VIEWS.map((v) => <TabsTrigger key={v.id} value={v.id}>{v.label}</TabsTrigger>)}
      </TabsList>

      <div className="overflow-hidden rounded-sheet border border-line bg-page text-start shadow-card">
        <div className="flex h-10 items-center gap-3 border-b border-line bg-surface px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
          </span>
          <p className="min-w-0 truncate font-mono text-xs text-fg-2">kbtu-hack / backend / {current.path}</p>
          <span className="ms-auto hidden sm:flex"><Status status="running" label="Agent working" /></span>
        </div>
        <div className="flex min-h-96">
          <Sidebar />
          <div className="min-w-0 flex-1 p-4 sm:p-6">
            {VIEWS.map((v) => (
              <TabsContent key={v.id} value={v.id}>{v.body}</TabsContent>
            ))}
          </div>
          <Pending />
        </div>
      </div>
    </Tabs>
  );
}
