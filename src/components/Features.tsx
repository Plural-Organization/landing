import { Chip } from "@heroui/react";
import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import type { ReactNode } from "react";
import Reveal from "../islands/Reveal";
import SectionHeading from "./SectionHeading";

// Every tile but one is a real capture of the product, taken at 2x from one staged session (Alia, Bek and Cleo on the
// same repository), so the tiles tell one story. The key tile is drawn: there is nothing on screen to capture, and
// that is the point of it.
function Key() {
  return (
    <div className="w-full max-w-xs rounded-2xl bg-surface-secondary p-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <LockSimple size={16} /> ANTHROPIC_API_KEY
      </div>
      <p className="mt-2 font-mono text-xs text-muted">stays on alia&apos;s machine</p>
      <div className="mt-3 flex gap-1.5">
        <Chip size="sm" variant="soft">host · alia</Chip>
        <Chip size="sm" variant="soft">guests · 0 keys</Chip>
      </div>
    </div>
  );
}

type Shot = { src: string; alt: string; width: number; height: number; fit?: "phone" | "contain"; terminal?: boolean };
type Tile = { title: string; body: string; tag: string; span: 2 | 3 | 4; shot?: Shot; preview?: ReactNode };

const SPAN = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4" };
const SIZES = { 2: "(min-width: 1152px) 340px, (min-width: 768px) 30vw, 92vw", 3: "(min-width: 1152px) 540px, (min-width: 768px) 46vw, 92vw", 4: "(min-width: 1152px) 720px, (min-width: 768px) 62vw, 92vw" };

const TILES: Tile[] = [
  {
    tag: "Control", span: 4,
    title: "Writes wait for the host", body: "Reads are free. Every write and shell command asks the host first, and a guest's run can never be waved through by a rule.",
    shot: { src: "/shots/v4/approval-card.png", width: 1500, height: 690, alt: "Alia asks the agent to apply the fix. A card asks her first: the agent wants to edit src/auth/session.ts. Buttons: Allow once, For the session, Reject, Block." },
  },
  {
    tag: "Any device", span: 2,
    title: "Join from a phone", body: "Open the room link in any browser, type a name and you are in. Same session, same diff, no install.",
    shot: { src: "/shots/v4/m-done.png", width: 860, height: 1864, fit: "phone", alt: "The same session on a phone: the prompt, the edit of src/auth/session.ts and the agent's summary." },
  },
  {
    tag: "Keys", span: 2,
    title: "Your key stays on your machine", body: "The agent runs with the host's key or login. Nobody else receives it.",
    preview: <Key />,
  },
  {
    tag: "Teams", span: 4,
    title: "Several rooms, one team", body: "When everyone runs their own agent, the team's rooms sit in one list. Open a teammate's room to read it live from the first message, and ask the host when you want to write.",
    shot: { src: "/shots/v4/watch.png", width: 2560, height: 1600, alt: "Bek opens Alia's session from the #web channel and reads it live as a viewer: the bug, the edited file and the summary. A button asks to write." },
  },
  {
    tag: "Teams", span: 4,
    title: "Pages every agent reads", body: "Write down how the team ships, who owns what and which rules hold. Pin a page in a channel and every agent there starts from it.",
    shot: { src: "/shots/v4/context.png", width: 2560, height: 1600, alt: "The pages of the #web channel: How we ship to staging is pinned, next to Auth and sessions and Cookie rules." },
  },
  {
    tag: "Teams", span: 2,
    title: "See who needs a person", body: "Working, idle, or waiting on its host: the status of every room, next to the agent that runs it.",
    shot: { src: "/shots/v4/rail.png", width: 674, height: 640, fit: "contain", alt: "The sidebar of Alia's sessions: three in the shop project, and Mission control counts one that waits for her." },
  },
  {
    tag: "Shared context", span: 3,
    title: "Hand work to a teammate", body: "Ask Bek for a handoff and his own agent reads his session and writes what is done, in progress and left. Nothing is sent until he sends it.",
    shot: { src: "/shots/v4/handoff.png", width: 2560, height: 1600, alt: "Bek's inbox: Alia asks for a handoff of checkout v2, and his agent has written one. Buttons: Cancel, Send." },
  },
  {
    tag: "Commands", span: 3,
    title: "Everything is a slash away", body: "Invite, switch who may prompt, ask to write, open a shared board, import a chat from Claude or ChatGPT. ",
    shot: { src: "/shots/v4/commands-card.png", width: 1504, height: 738, alt: "The command list above the composer, each command with a one-line description." },
  },
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading id="features-title" lead="Talk through the agent," tail="not around it.">
        One room when you work on one thing together. A team of rooms when everyone runs their own agent. The context stays where the whole team can reach it.
      </SectionHeading>
      <div className="mt-14 grid gap-4 md:grid-cols-6">
        {TILES.map((t, i) => (
          <Reveal key={t.title} delay={(i % 2) * 70} className={`reveal ${SPAN[t.span]}`}>
            <article className="tile flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface">
              {t.shot ? (
                <div className={`flex flex-1 items-center justify-center p-4 sm:p-5 ${t.shot.fit === "phone" ? "pb-0" : ""}`}>
                  <Image
                    src={t.shot.src} alt={t.shot.alt} width={t.shot.width} height={t.shot.height} quality={90}
                    sizes={t.shot.fit === "phone" ? "260px" : t.shot.fit === "contain" ? "290px" : SIZES[t.span]}
                    className={
                      t.shot.fit === "phone" ? "h-auto max-h-[25rem] w-auto max-w-[260px] rounded-t-[1.75rem] border border-b-0 border-border object-cover object-top"
                      : t.shot.fit === "contain" ? "h-auto w-full max-w-[290px] rounded-2xl border border-border"
                      : `h-auto w-full rounded-2xl border border-border ${t.shot.terminal ? "bg-black" : ""}`
                    }
                  />
                </div>
              ) : (
                <div className="flex min-h-40 flex-1 items-center justify-center p-5 sm:min-h-56 sm:p-6" aria-hidden="true" inert>
                  {t.preview}
                </div>
              )}
              <div className="px-6 pt-1 pb-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{t.tag}</p>
                <h3 className="mt-2 text-lg font-medium tracking-tight">{t.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted text-pretty">{t.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
