import Link from "next/link";
import { site } from "@/site";
import { wrap } from "./ui";

// Drafts for the trust's lawyer. Change the date whenever the wording changes.
const updated = "31 December 2026";

const docs = {
  privacy: [
    ["Who we are", `${site.trust} ("the trust") runs ${site.name} and is the Data Fiduciary for personal data handled through this website, under the Digital Personal Data Protection Act, 2023 and the rules made under it. Address: ${site.address}.`],
    ["What we collect", "This website has no accounts, no database, no advertising and no analytics cookies. We receive personal data only when you send it to us: your name, phone number, email address and message when you volunteer or write; and your name, address, PAN, amount and transaction reference when you ask for an 80G receipt. The hosting provider may keep standard server logs, such as IP address and browser type, for security."],
    ["Why we use it", "To reply to you, organise volunteering and visits, issue donation receipts, keep accounts and meet legal duties including reporting under the Income-tax law. We rely on your consent, given when you send the details, and on the legitimate uses the Act allows. We do not sell personal data."],
    ["Who we share it with", "Trustees and staff who need it, our auditors, banks and payment providers, our email provider, and government authorities where the law requires. Some of these providers may process data outside India, subject to any restriction notified by the Central Government."],
    ["How long we keep it", "Volunteer and enquiry messages are deleted once they are no longer needed. Donation and tax records are kept for as long as the law requires."],
    ["Your rights", "You may ask for a summary of your personal data, ask us to correct, complete or erase it, withdraw your consent, and nominate someone to act for you. Withdrawing consent does not affect what was done before, or records we must keep by law."],
    ["Children", "We do not knowingly collect personal data through this website from anyone under 18 without verifiable consent from a parent or lawful guardian. To ask for a photograph of a child to be taken down, write to us and we will remove it promptly."],
    ["Links and payments", "Reports and newsletters open in Google Drive, videos on YouTube, maps in Google Maps and payments in your own UPI or banking app. Their own policies apply."],
    ["Grievance Officer", `Write to the Grievance Officer at ${site.email}, or call ${site.phones[0]}. We acknowledge within 24 hours and aim to resolve within 15 days. If you remain unsatisfied, you may approach the Data Protection Board of India.`],
    ["Changes", "We will post changes on this page with a new date."],
  ],
  terms: [
    ["Acceptance", `By using this website you agree to these terms. It is run by ${site.trust}.`],
    ["Use of the site", "Use it only for lawful purposes. Do not try to disrupt it, copy it to impersonate the trust, or collect donations in our name."],
    ["Content and photographs", "Text, photographs and documents belong to the trust or are used with permission. You may share links. Do not copy, download or reuse photographs of children for any purpose without our written permission."],
    ["Accuracy", "We try to keep information correct and current but do not guarantee it. Confirm bank and registration details with us if in doubt."],
    ["Donations", "Donations are voluntary contributions for the trust's charitable objects. The donation refund policy applies. We never ask for your OTP, PIN, password or card details."],
    ["Liability", "To the extent the law allows, the trust is not liable for losses from using this website or the external services it links to."],
    ["Law and disputes", "Indian law applies. Courts in Bangalore Rural District, Karnataka, have jurisdiction."],
    ["Contact", `${site.email}, ${site.phones[0]}.`],
  ],
  refund: [
    ["Donations are voluntary", "A donation is a gift to the trust's charitable work and is generally not refundable."],
    ["Mistakes", `If you paid twice, entered the wrong amount or see a payment you did not authorise, email ${site.email} within 7 days with the date, amount and transaction reference. Tell your bank at once about any unauthorised payment.`],
    ["How refunds are made", "After we verify the payment, an approved refund goes to the original account within 15 working days."],
    ["Receipts", "An 80G receipt for a refunded donation is cancelled and must not be used for a tax claim."],
  ],
};

// Turns addresses, numbers and named documents in the text into links.
const targets = [
  [site.email, `mailto:${site.email}`],
  [site.phones[0], `tel:${site.phones[0].replaceAll(" ", "")}`],
  ["Digital Personal Data Protection Act, 2023", "https://www.meity.gov.in/data-protection-framework"],
  ["donation refund policy", "/en/refund"],
];
const pattern = new RegExp(`(${targets.map(([w]) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);

function linked(text) {
  return text.split(pattern).map((part, i) => {
    const href = targets.find(([w]) => w === part)?.[1];
    if (!href) return part;
    return href.startsWith("/") ? <Link key={i} className="link" href={href}>{part}</Link> : <a key={i} className="link" href={href}>{part}</a>;
  });
}

export default function Legal({ slug }) {
  return (
    <article className={`${wrap} max-w-3xl py-12`} lang="en">
      <p className="mb-8 rounded-lg bg-mist p-4 text-sm">Draft for legal review. Last updated {updated}.</p>
      {docs[slug].map(([h, p]) => (
        <section key={h} className="mb-6"><h2 className="mb-2 font-display text-xl">{h}</h2><p>{linked(p)}</p></section>
      ))}
    </article>
  );
}
