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
import { useI18n } from "@/i18n/context";
import { ApproveScene } from "./Sections";

// A small model of the Plural window: one team, its channels and rooms, and the room in the middle.
// The tabs switch what the middle shows. Names and files are made up but shaped like a real session.

const CHANNELS = ["backend", "frontend", "business"];
const SHARED = [true, true, false];

function Sidebar() {
  const { t } = useI18n();
  const w = t.workspace;
  return (
    <aside aria-label={w.team} className="hidden w-52 shrink-0 flex-col gap-6 border-e border-line bg-surface p-4 lg:flex">
      <div className="flex flex-col gap-1">
        <p className="px-2 text-sm font-semibold text-fg">{w.channels}</p>
        {CHANNELS.map((c, k) => (
          <p key={c} className={k === 0 ? "rounded-md bg-surface-3 px-2 py-1.5 text-sm font-medium text-fg" : "px-2 py-1.5 text-sm text-fg-2"}>
            # {c}
          </p>
        ))}
      </div>
      <div className="flex flex-col gap-1">
        <p className="px-2 text-sm font-semibold text-fg">{w.roomsIn}</p>
        {w.roomNames.map((name, k) => (
          <p key={name} className={k === 0 ? "flex items-center justify-between rounded-md bg-surface-3 px-2 py-1.5 text-sm font-medium text-fg" : "flex items-center justify-between px-2 py-1.5 text-sm text-fg-2"}>
            {name}
            <span className="text-xs text-fg-3">{SHARED[k] ? w.shared : w.private}</span>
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
  const { t } = useI18n();
  const r = t.workspace.room;
  return (
    <div className="flex flex-col gap-4">
      <Message from="user">{r.prompt}</Message>
      <div className="flex flex-col gap-1.5">
        <ToolCall status="done" label={r.read} detail={r.readDetail} />
        <ToolCall status="done" label={r.ran} detail={r.ranDetail} />
        <ToolCall status="running" label={r.editing} />
      </div>
      <Message name={t.agents.plural}>{r.reply}</Message>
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


function Inbox() {
  const { t } = useI18n();
  return (
    <List>
      {t.workspace.inbox.map((i) => (
        <ListItem key={i.text} leading={<Avatar name={i.from} size="sm" />} title={i.text} description={t.workspace.from(i.from)} trailing={<Badge>{i.kind}</Badge>} />
      ))}
    </List>
  );
}


function Context() {
  const { t } = useI18n();
  return (
    <List>
      {t.workspace.layers.map((l) => (
        <ListItem key={l.name} title={l.name} description={l.note} trailing={<span className="text-sm text-fg-2">{l.size}</span>} />
      ))}
    </List>
  );
}

function Approvals() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-1.5">
      <ApproveScene />
      <p className="pt-2 text-sm text-fg-2">{t.workspace.approvalsNote}</p>
    </div>
  );
}

/** The request on the right: the one thing in the window that waits for a person. */
function Pending() {
  const { t } = useI18n();
  const w = t.workspace;
  const [answer, setAnswer] = useState<"waiting" | "approved" | "declined">("waiting");
  return (
    <aside aria-label={w.pending} className="hidden w-64 shrink-0 flex-col gap-4 border-s border-line bg-surface p-4 xl:flex">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-fg">{w.inRoom}</p>
        <AvatarGroup>
          <Avatar name="Aigerim Sadykova" size="sm" />
          <Avatar name="Bek Omarov" size="sm" />
          <Avatar name="Dana Li" size="sm" />
        </AvatarGroup>
      </div>
      <Card variant="raised" className="gap-3 p-4">
        <p className="text-sm font-medium text-fg">{w.write}</p>
        <p className="font-mono text-xs text-fg-2">+12 −3 · 1 file</p>
        {answer === "waiting" ? (
          <div className="flex gap-2">
            <Button variant="solid" size="sm" className="flex-1" onClick={() => setAnswer("approved")}>{w.approve}</Button>
            <Button variant="ghost" size="sm" onClick={() => setAnswer("declined")}>{w.decline}</Button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2" role="status">
            <Status status={answer === "approved" ? "done" : "failed"} label={answer === "approved" ? w.approved : w.declined} />
            <Button variant="ghost" size="sm" onClick={() => setAnswer("waiting")}>{w.undo}</Button>
          </div>
        )}
      </Card>
    </aside>
  );
}

const VIEWS = [
  { id: "room", body: <Room /> },
  { id: "inbox", body: <Inbox /> },
  { id: "context", body: <Context /> },
  { id: "approvals", body: <Approvals /> },
] as const;


export default function Workspace() {
  const { t } = useI18n();
  const w = t.workspace;
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("room");
  return (
    <Tabs value={view} onValueChange={(v) => setView(v as typeof view)} className="gap-6">
      <TabsList aria-label={w.tabs} className="mx-auto w-auto justify-center">
        {VIEWS.map((v) => <TabsTrigger key={v.id} value={v.id}>{w.views[v.id]}</TabsTrigger>)}
      </TabsList>

      <div className="overflow-hidden rounded-sheet border border-line bg-page text-start shadow-card">
        <div className="flex h-10 items-center gap-3 border-b border-line bg-surface px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
            <span className="size-2.5 rounded-full bg-surface-3" />
          </span>
          <p className="min-w-0 truncate font-mono text-xs text-fg-2">kbtu-hack / backend / {w.paths[view]}</p>
          <span className="ms-auto hidden sm:flex"><Status status="running" label={w.working} /></span>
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
