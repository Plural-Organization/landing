import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { LEGAL } from "@/data/site";

// English only, so there are no language alternates, only the one address.
export const metadata: Metadata = {
  ...pageMetadata("en", "/terms", {
    title: "Terms of Service · Plural",
    description: "The terms for using Plural: accounts, organizations, the agents on your computer and the hosted service.",
  }),
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;

const SHORT = [
  "Your code and your team's content stay yours.",
  "An agent on your computer does what you allow. You answer for what you approve.",
  "Invite only people you trust with what they will see.",
  "The software is open source. These terms cover the service we host.",
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      updated={LEGAL.termsUpdated}
      short={SHORT}
      sections={[
        {
          id: "agreement",
          title: "Agreement",
          body: (
            <p>These terms apply when you use the services of the Plural Organization: the website (plrl.host), the web app, the accounts and hub service, our relay and the other services the Plural apps connect to (together, the &quot;Service&quot;). By using the Service you agree to them. If you do not agree, do not use it. If you use it for a company, you confirm you may accept these terms for it.</p>
          ),
        },
        {
          id: "software",
          title: "The software",
          body: (
            <p>The Plural host, apps and protocol are licensed under the <a href={LEGAL.license}>GNU General Public License, version 3 or (at your option) any later version</a>. Your rights to the code are set by that license, not by these terms. These terms cover the hosted Service.</p>
          ),
        },
        {
          id: "account",
          title: "Your account",
          body: (
            <p>You sign in with a Google account. You are responsible for what happens under your account and for keeping your computers and their keys safe. If you think your account was compromised, tell us and revoke the affected computers. An account can link a limited number of computers.</p>
          ),
        },
        {
          id: "organizations",
          title: "Organizations",
          body: (
            <>
              <p>An organization has an owner, admins and members. The owner and admins manage who is in it and what its channels can use, and may remove messages and pages. The owner may delete the organization. Members see what is posted for the organization and its channels. If you create an organization, you are responsible for having the right to invite its members and to bring in the content and services you connect.</p>
              <p>Free plans have limits, such as the number of channels and shared rooms.</p>
            </>
          ),
        },
        {
          id: "content",
          title: "Your content",
          body: (
            <p>You keep all rights to your code, prompts, messages, files and pages. You give us permission to store, copy and transmit them only as far as it takes to run the Service for you and the people you share them with. We do not use them to train models. How we handle data is described in the <a href="/privacy">Privacy Policy</a>.</p>
          ),
        },
        {
          id: "agents",
          title: "Agents, guests and your computer",
          body: (
            <>
              <p>Plural lets other people prompt an agent that runs on your computer, and lets your agent work with theirs. You decide who joins, what the agent may do and which permission mode it runs in. <strong>You are responsible for the actions you or your approvers allow</strong>, including those a less strict mode allows without asking.</p>
              <ul>
                <li>When you lend your agent or take over a room, work runs on your computer with your model login.</li>
                <li>When you add a connector, you confirm you may give your team&apos;s agents that access, and you remain responsible for its key.</li>
                <li>Model providers and connected services are governed by their own terms, and their charges are yours.</li>
              </ul>
              <p>AI agents make mistakes, including destructive ones. Review what they do and keep backups.</p>
            </>
          ),
        },
        {
          id: "use",
          title: "Acceptable use",
          body: (
            <>
              <p>You agree not to:</p>
              <ul>
                <li>break the law or violate anyone&apos;s rights through the Service, including in what you post or upload;</li>
                <li>attack, overload, probe or try to get around the security of the Service, the relay or other users;</li>
                <li>use the Service to spread malware or to reach systems you are not allowed to access;</li>
                <li>impersonate others or misrepresent which account or computer you are.</li>
              </ul>
              <p>We may remove content, or suspend or remove accounts and organizations, that break these rules.</p>
            </>
          ),
        },
        {
          id: "payment",
          title: "Paid plans",
          body: (
            <p>The pricing page describes paid plans. We do not take payment through the Service today. Before we charge you for anything, we will show you the price and the payment terms and ask you to agree.</p>
          ),
        },
        {
          id: "warranty",
          title: "Availability and warranty",
          body: (
            <p>The Service may change, have errors or go down, and we may add or remove features. We will try to give notice of big changes, but we do not promise uptime. The Service is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose and non-infringement.</p>
          ),
        },
        {
          id: "liability",
          title: "Limitation of liability",
          body: (
            <p>To the extent the law allows, the Plural Organization and its contributors are not liable for indirect, incidental or consequential damages, or for lost data, profits or revenue, arising from your use of the Service. Our total liability for any claim is limited to the greater of the amount you paid us in the last 12 months or USD 50.</p>
          ),
        },
        {
          id: "ending",
          title: "Ending",
          body: (
            <p>You can stop using the Service and ask us to delete your account at any time. We may suspend or end the Service, or your access, for breach of these terms or to protect the Service and its users. Sections that by nature should survive, such as those on warranty and liability, survive.</p>
          ),
        },
        {
          id: "changes",
          title: "Changes and contact",
          body: <p>We may update these terms and will change the date above when we do. Continuing to use the Service after a change means you accept it. Questions: {mail}.</p>,
        },
      ]}
    />
  );
}
