import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { LEGAL } from "@/data/site";

// English only, so there are no language alternates, only the one address.
export const metadata: Metadata = {
  ...pageMetadata("en", "/terms", {
    title: "Terms of Service · Plural",
    description: "The terms for using Plural: accounts, organizations, paid plans, the agents on your computer and the hosted service.",
  }),
  alternates: { canonical: "/terms" },
};

const mail = <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>;

const SHORT = [
  "Your code and your team's content stay yours.",
  "An agent on your computer does what you allow. You answer for what you approve.",
  "Invite only people you trust with what they will see.",
  "A team of up to three is free. Past three, the organization pays for every contributor, through Polar.",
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
              <p>Free plans have limits, such as the number of contributors, channels and shared rooms. Paid plans are described in <a href="#payment">Paid plans</a>.</p>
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
            <>
              <p><strong>Who is paid for.</strong> An organization pays per contributor: a member who can prompt agents in its shared rooms. Guests are free. An organization with up to 3 contributors can stay on Team Free. With more than 3, it needs Team Pro, and Team Pro is paid for every contributor, not only the ones past three. Current prices are on the <a href="/pricing">pricing page</a> and are shown again before you pay. They do not include tax.</p>
              <p><strong>Trial.</strong> The first organization an account creates gets 14 days of Team Pro without a card, starting when a second person joins or the first room is shared. When it ends, the organization moves to Team Free unless someone has paid.</p>
              <p><strong>Who sells it.</strong> Paid plans are sold by our reseller and merchant of record, Polar (polar.sh). Polar takes the payment, charges any sales tax or VAT, issues invoices and handles payment questions and refunds, under <a href="https://polar.sh/legal/terms">Polar&apos;s terms</a>. Only the owner of an organization can start a subscription. The account that pays manages the card, invoices and cancellation through Polar.</p>
              <p><strong>Renewal and the number of places.</strong> A subscription renews automatically each month or year until it is cancelled. The number of places paid for follows the number of contributors and is updated within minutes of a change. On a monthly plan, a change is prorated. On a yearly plan, an added place is charged right away for the rest of the year. By adding a contributor, you agree to this charge.</p>
              <p><strong>Cancelling.</strong> You can cancel at any time. Team Pro stays until the end of the period already paid, then the organization moves to Team Free. Except where the law or Polar&apos;s refund policy says otherwise, payments are not refunded for unused time. An organization, or the account that pays for it, cannot be deleted while its subscription renews. Cancel it first.</p>
              <p><strong>Failed payments.</strong> If a renewal payment fails, Team Pro stays for 7 days while you update the card. After that, the organization moves to Team Free.</p>
              <p><strong>Moving to Team Free.</strong> Nothing your team made is deleted when an organization moves to Team Free, but the free limits apply again, so some things may become read-only or unavailable until you pay again.</p>
              <p><strong>Price changes.</strong> We will tell the paying account at least 30 days before a new price applies. It applies from the next renewal, and you can cancel before then.</p>
              <p>We may give an organization a plan for free or at a discount, for example to early teams or partners. That does not change these terms.</p>
            </>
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
