import type { Metadata } from "next";
import { LOCAL } from "@/lib/local";

export const metadata: Metadata = { title: "Privacy notice (draft)" };

/**
 * DRAFT privacy notice for the test section. Needs the operating company's
 * details, the Information Officer and a lawyer's check before launch.
 */
export default function LocalPrivacyPage() {
  return (
    <div className="pl-wrap pl-section pl-stack" style={{ maxWidth: 760 }}>
      <h1>Privacy notice</h1>
      <p className="pl-status pl-status-info">Draft for the test preview. Company details and a legal check are still to come.</p>

      <h2>Who we are</h2>
      <p>
        {LOCAL.name} is run by [company name], registration number [to be added], [address]. Our Information Officer is [name], at
        [email].
      </p>

      <h2>What we collect and why</h2>
      <p>
        When a business reserves a spot, we collect the business name, the owner&apos;s name, WhatsApp number, optional email, what the
        business does, where it works, the plan it&apos;s interested in and any message. We use these only to talk to the business about
        a listing or website, and to build it if they go ahead (POPIA section 13).
      </p>
      <p>
        In this preview, the enquiry forms on business pages don&apos;t send or save anything. When they go live, a customer&apos;s name,
        number and message will be passed to the business they contacted, and we&apos;ll keep a count of enquiries, not their content.
      </p>

      <h2>Contacting you</h2>
      <p>
        We only contact you by WhatsApp or email if you ticked the box to agree. You can ask us to stop at any time, and we will (POPIA
        section 69).
      </p>

      <h2>Where your details are kept</h2>
      <p>
        Our website and database providers may store or process your details outside South Africa. We only use providers that protect
        personal information to a standard like POPIA&apos;s (section 72).
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the details we hold about you, or object to how we use them. You can also complain to the
        Information Regulator.
      </p>
    </div>
  );
}
