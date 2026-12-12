import type { Metadata } from "next";
import { ProsePage } from "@/components/layout/prose-page";
import { brand } from "@/lib/brand";
import { siteConfig as s } from "@/lib/site-config";

export const metadata: Metadata = { title: "Privacy Policy", description: `How ${brand.skills.name} collects, uses and protects your personal information under POPIA.` };

export default function PrivacyPolicyPage() {
  return (
    <ProsePage title="Privacy Policy" updated={s.legalLastUpdated}>
      <p>
        {s.name} is operated by <strong>{s.legalEntity}</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;). We respect your privacy
        and process your personal information in line with the Protection of Personal Information Act, 2013 (POPIA). This
        policy explains, in plain language, what we collect, why, and your rights.
      </p>

      <h2>1. Who is responsible for your information</h2>
      <ul>
        <li>Responsible party: {s.legalEntity}, registration number {s.registrationNumber}</li>
        <li>Address: {s.physicalAddress}</li>
        <li>
          Information Officer: {s.informationOfficer} – <a href={`mailto:${s.privacyEmail}`}>{s.privacyEmail}</a>
        </li>
      </ul>

      <h2>2. What we collect</h2>
      <p>We only collect what we need to run your account and courses:</p>
      <ul>
        <li>
          <strong>Account details:</strong> your name and email address, and a password (stored only as a secure hash by
          our authentication provider – we can never see it).
        </li>
        <li>
          <strong>Learning progress:</strong> which courses you&apos;re enrolled in and which lessons you&apos;ve marked
          complete.
        </li>
        <li>
          <strong>Workshop and Setup Day registrations:</strong> your name, email, WhatsApp number, the kind of business you
          run and, if you give them, your business name and suburb, plus whether you opted in to marketing messages.
        </li>
        <li>
          <strong>AI receptionist waitlist:</strong> your name, business name, trade, suburb or city, email, mobile number,
          roughly how many calls you miss a week and, if you tell us, what you&apos;d want it to do, plus when you agreed to
          be contacted about the launch.
        </li>
        <li>
          <strong>Purchase records:</strong> order number, the course or business kit you bought, amount, date and the payment reference Payfast gives us.
        </li>
      </ul>
      <p>
        <strong>We never see or store your card or bank details.</strong> Payments are handled entirely by Payfast, a
        PCI-DSS compliant South African payment gateway, under its own privacy policy.
      </p>
      <p>
        We do <strong>not</strong> use advertising trackers, analytics cookies or third-party marketing pixels. We only use
        the essential cookies needed to keep you logged in. On the AI receptionist page we count page visits and clicks on
        the &ldquo;Join the waitlist&rdquo; button, without cookies and without storing anything about you.
      </p>

      <h2>3. Why we use it (purpose and lawful basis)</h2>
      <ul>
        <li>To create and secure your account and give you access to courses – necessary to perform our agreement with you (POPIA s11(1)(b)).</li>
        <li>To save your progress so you can continue where you left off – same basis.</li>
        <li>To process payments and keep financial records – to perform the agreement and to comply with tax law (s11(1)(c)).</li>
        <li>To send essential account emails (confirmation, password reset, receipts).</li>
        <li>To run the workshop or Setup Day you registered for – send the joining link, reminders and, for a Setup Day, your payment link (s11(1)(b)).</li>
        <li>If you join the AI receptionist waitlist: to contact you about its launch, invite you to try it, and understand what businesses like yours need from it – with your consent, which you can withdraw at any time (s11(1)(a)). We don&apos;t add you to any other mailing list.</li>
      </ul>
      <p>
        We will only send you marketing emails if you separately opt in, and every such email will include an easy way to
        unsubscribe (POPIA s69).
      </p>

      <h2>4. Who we share it with</h2>
      <p>We never sell your information. We share it only with service providers (&ldquo;operators&rdquo;) that help us run the platform, under written agreements that require them to keep it secure:</p>
      <ul>
        <li>Supabase – database and authentication</li>
        <li>Cloudflare – website hosting, security and content delivery</li>
        <li>Payfast – payment processing</li>
        <li>Google Meet or Zoom – running live online workshops</li>
        <li>Make.com – notifying us when you register for an event or join a waitlist</li>
        <li>WhatsApp (Meta) – sending you event links, reminders and payment links</li>
      </ul>
      <p>
        Some of these providers may store data on servers outside South Africa. Where that happens we rely on POPIA s72:
        the provider is bound by data-protection laws or contractual terms that give protection substantially similar to
        POPIA.
      </p>

      <h2>5. How long we keep it</h2>
      <ul>
        <li>Account and progress data: while your account is active. If you ask us to delete your account, we delete it within 30 days.</li>
        <li>Event registrations: 12 months after the event, unless you became a customer or opted in to marketing.</li>
        <li>AI receptionist waitlist: until you&apos;ve been invited to try it, or 12 months after you joined, whichever comes first, unless you became a customer. Ask us and we&apos;ll remove you sooner.</li>
        <li>Purchase records: 5 years from the transaction, as required by the Tax Administration Act. These are kept separately and no longer linked to an account once it is deleted.</li>
      </ul>

      <h2>6. How we protect it</h2>
      <p>
        Data is encrypted in transit (HTTPS) and at rest. Database access rules (row-level security) mean each learner can
        only ever access their own records. Only authorised staff can access the admin systems. If a security compromise
        affects your information, we will notify you and the Information Regulator as POPIA s22 requires.
      </p>

      <h2>7. Your rights</h2>
      <p>Under POPIA you have the right to:</p>
      <ul>
        <li>ask what personal information we hold about you and get a copy (see also our PAIA manual, available on request);</li>
        <li>ask us to correct or delete your information;</li>
        <li>object to us processing your information;</li>
        <li>withdraw consent to marketing at any time;</li>
        <li>
          complain to the Information Regulator: <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>
          {" "}· POPIAComplaints@inforegulator.org.za.
        </li>
      </ul>
      <p>
        To use any of these rights, email <a href={`mailto:${s.privacyEmail}`}>{s.privacyEmail}</a>. We&apos;ll respond
        within 30 days.
      </p>

      <h2>8. Children</h2>
      <p>Our courses are for adults (18+). We don&apos;t knowingly collect information from children.</p>

      <h2>9. Changes</h2>
      <p>If we make important changes to this policy we&apos;ll update the date above and, where appropriate, let you know by email.</p>
    </ProsePage>
  );
}
