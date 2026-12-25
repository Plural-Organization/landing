import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { LEGAL, REPO } from "@/data/site";

// English only, so there are no language alternates, only the one address.
export const metadata: Metadata = {
  ...pageMetadata("en", "/privacy", {
    title: "Privacy Policy · Plural",
    description: "What Plural keeps when your team works in it, what stays on your computer, what analytics records and how to delete your data.",
  }),
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;

const SHORT = [
  "Your agents run on your own computer, with your files and your model login.",
  "What your team writes in Plural, such as chat, files and context pages, is stored on our hub. It is not end-to-end encrypted.",
  "We don't sell your data, use it for advertising or train models on it.",
  "The apps send usage analytics only if you agree. This website counts visits without cookies.",
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={LEGAL.privacyUpdated}
      short={SHORT}
      sections={[
        {
          id: "who",
          title: "Who and what this covers",
          body: (
            <p>Plural is a workspace where a team and its coding agents work together, built by the Plural Organization. This policy covers this website (plrl.host), the web app, the Mac app, the accounts and hub service (accounts.plrl.host), our relay and the helper that imports chats (mcp.plrl.host). The host, the apps and the protocol are open source under GPL-3.0-or-later at <a href={REPO}>github.com/Plural-Organization</a>. Questions: {mail}.</p>
          ),
        },
        {
          id: "account",
          title: "Your account",
          body: (
            <>
              <p>You can run sessions on your computer and open a room link without an account. You need one to be in an organization and to link computers. When you sign in with Google we receive:</p>
              <ul>
                <li>your <strong>Google account ID</strong>, <strong>email address</strong> and <strong>display name</strong> (the <code>openid</code>, <code>email</code> and <code>profile</code> scopes, nothing else);</li>
                <li>for each computer you link: its <strong>public key</strong>, when it was linked and when it was last seen. The private key never leaves your computer;</li>
                <li>a <strong>session cookie</strong> that keeps you signed in. We store only a hash of its token.</li>
              </ul>
              <p>We do not read your Google contacts, files, calendar or mail.</p>
            </>
          ),
        },
        {
          id: "hub",
          title: "What your team keeps on our hub",
          body: (
            <>
              <p>When you use an organization, the hub stores what makes it work:</p>
              <ul>
                <li>the organization: its name, description, pictures, plan, channels, members and their roles, and invitations (as hashes);</li>
                <li>your profile: display name, pictures, status, whether you are online, and the pronouns or description you choose to write;</li>
                <li><strong>messages</strong> in channels and direct messages, topics, reactions, <strong>files and voice messages</strong>;</li>
                <li><strong>context pages</strong> with their earlier versions;</li>
                <li><strong>connectors</strong>: the address of each server and its key, stored encrypted and never shown again, who agreed to what, and a log of who called which tool and when, without the contents, for 90 days;</li>
                <li>for a room you share: its title, repository name, status, link, owner, host computer, who may see it, how many people are in it and one short line about what the agent is doing, which can name a file or a command;</li>
                <li>requests to enter a private room, with the note sent along;</li>
                <li>for a paid plan: which account pays, the subscription&apos;s status, period and number of places, and a log of what changed the plan and who changed it. Card details never reach us.</li>
              </ul>
              <p>Members of your organization see what is posted for the organization or its channels. Direct messages are shown to the people in them. Chat, direct messages, files and context are <strong>not end-to-end encrypted</strong>. We access them only to run the service, to fix a problem or when the law requires it.</p>
            </>
          ),
        },
        {
          id: "sessions",
          title: "Sessions, code and agents",
          body: (
            <>
              <p>A session runs on its host&apos;s computer. Its prompts, replies, file contents and commands are not stored on the hub. When people join over the internet, our relay forwards the traffic and does not store it. The relay can technically see that traffic; run your own relay if that matters to you.</p>
              <ul>
                <li>Everyone you let into a room sees its conversation, including what the agent reads out of your files.</li>
                <li>A task handed to a teammate&apos;s agent goes to their computer, and the report comes back to yours.</li>
                <li>A connector call goes through the hub to the service you added, with the arguments the agent sends. The reply comes back the same way. We don&apos;t keep either.</li>
                <li>A chat you import from Claude, ChatGPT or Grok passes through mcp.plrl.host, which does not keep it.</li>
                <li>The model provider you connect receives what your agent sends it, under that provider&apos;s terms.</li>
              </ul>
            </>
          ),
        },
        {
          id: "analytics",
          title: "Analytics",
          body: (
            <>
              <p>We use PostHog, hosted in the European Union. We do not record your screen or typing, and we do not use advertising trackers. We never send message or prompt text, file names, commands, room identifiers or links.</p>
              <p><strong>This website</strong> counts page visits and clicks on its download, copy, web app, GitHub and docs buttons: the page, which button and where on the page, when it was opened and left, the referring page, campaign tags in the address, and your browser, operating system, screen size and language. Query strings and fragments are removed from addresses. It sets no cookies. PostHog derives an anonymous identifier on its servers from your IP address, browser details and a value that changes daily. If you arrive through a link with campaign tags, they are kept in your browser&apos;s session storage until you close the tab. Nothing is collected if your browser sends Do Not Track or Global Privacy Control.</p>
              <p><strong>The video</strong> on the home page is kept on YouTube. Nothing is loaded from there until you press play. From then on YouTube receives your IP address and browser details, and may keep data in your browser, under Google&apos;s privacy policy.</p>
              <p><strong>The web app</strong> at plrl.host/app asks first. If you agree, it records a fixed list of actions, such as opening the app, sending a message, taking a task or opening a tab, with your role, how many people were connected and the kind of model. It also records how long the agent worked, whether it finished and that something in the app failed, without the error&apos;s text. They are linked to your account id when you are signed in, and to a random id kept in your browser when you are not.</p>
              <p><strong>The desktop app</strong> also asks first, and sends nothing until you agree. It records a similar list of actions, with the app version, your system and the kind of model you set up. When you are signed in, the events are linked to your account: they carry a hash of your <strong>email address</strong>, and the address itself is saved on your analytics profile. This includes what the app sent from this computer before you signed in. You can turn it off in Settings. For both apps PostHog works out the country and city from your IP address.</p>
              <p><strong>Problem reports</strong> are separate from analytics. A report is sent only when you press Send, even if analytics is turned off. It contains what you write and, unless you untick them, the details shown in the dialog: the app version, your system, language and window size, whether you are online and signed in, the state of the engine, and recent errors, with links, paths and keys taken out automatically. The app version and whether you use the desktop app or a browser are always included. Your email address is included only if you tick the box that lets us write to you. In version 0.4.15 of the desktop app that box is already ticked when you are signed in, so untick it if you don&apos;t want to send your address, and PostHog adds an approximate location, such as a city, worked out from your IP address. Later versions do neither. A report has a random id of its own and is not linked to your analytics. It is stored with PostHog in the European Union, and we use it only to find and fix problems.</p>
              <p>The command line host sends no analytics. We count downloads of release files from GitHub as totals only.</p>
            </>
          ),
        },
        {
          id: "use",
          title: "What we use data for",
          body: (
            <>
              <ul>
                <li>to sign you in, link your computers and let you revoke them;</li>
                <li>to run organizations, channels, chat, context and connectors for your team;</li>
                <li>to keep the service secure and to fix it when it breaks;</li>
                <li>to learn which parts of Plural are used.</li>
              </ul>
              <p>We do not sell your data, share it for advertising or use it to train models.</p>
            </>
          ),
        },
        {
          id: "google",
          title: "Google user data",
          body: (
            <p>Plural&apos;s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy#limited-use">Google API Services User Data Policy</a>, including the Limited Use requirements. We use Google sign-in only to identify you. We do not transfer Google user data to third parties, except as needed to run the service for you or to comply with law.</p>
          ),
        },
        {
          id: "providers",
          title: "Who handles the data",
          body: (
            <ul>
              <li>Our own server runs the accounts and hub service and keeps its database.</li>
              <li>Files sent in chat and profile or organization pictures are kept on our server or in Cloudflare&apos;s storage. Pictures kept there are served from a public address that is hard to guess.</li>
              <li>Vercel hosts this website and the web app, and processes ordinary request logs such as IP addresses.</li>
              <li>PostHog processes analytics in the European Union.</li>
              <li>Google handles sign-in, under Google&apos;s privacy policy.</li>
              <li>Polar sells paid plans as merchant of record, under <a href="https://polar.sh/legal/privacy">Polar&apos;s privacy policy</a>. We send it the paying account&apos;s ID and email address, the organization&apos;s ID and the number of places. Polar and its payment processors collect the card, billing address and tax details themselves, and tell us only the subscription&apos;s status, period and number of places.</li>
            </ul>
          ),
        },
        {
          id: "deletion",
          title: "Keeping and deleting",
          body: (
            <>
              <ul>
                <li>Deleting a message removes its text, mentions, reactions and files. Its author or an admin can do it.</li>
                <li>A removed context page is archived. An archived page can then be deleted for good by an admin, or in a channel by its author.</li>
                <li>The owner of an organization can delete it with what it holds.</li>
                <li>Deleting your account removes your account data, sessions and linked computers, takes you out of your organizations, archives your shared rooms and stops your invitations. If you own an organization with other members, hand it over or delete it first. What you wrote for an organization can stay with that organization.</li>
                <li>Pictures that were replaced, and copies in database backups, can remain for a while.</li>
              </ul>
              <p>To delete your account or get a copy of your data, email {mail} from the address of your account.</p>
            </>
          ),
        },
        {
          id: "security",
          title: "Security",
          body: (
            <p>Traffic to our services is encrypted in transit. Session tokens are stored as hashes, connector keys are encrypted, and certificates that tie a computer to an account are signed and expire after 7 days. No system is perfectly secure. To report a vulnerability, use GitHub Security Advisories on the repository.</p>
          ),
        },
        {
          id: "changes",
          title: "Children and changes",
          body: (
            <p>Plural is not directed at children under 13 and we do not knowingly collect their data. If we change this policy, we will update the date above. Questions: {mail}.</p>
          ),
        },
      ]}
    />
  );
}
