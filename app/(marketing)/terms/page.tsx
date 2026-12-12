import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/layout/prose-page";
import { brand } from "@/lib/brand";
import { siteConfig as s } from "@/lib/site-config";

export const metadata: Metadata = { title: "Terms of Service", description: `The simple terms for using ${brand.skills.name} courses.` };

export default function TermsPage() {
  return (
    <ProsePage title="Terms of Service" updated={s.legalLastUpdated}>
      <p>
        These terms apply when you use {s.name}, operated by <strong>{s.legalEntity}</strong> (registration number{" "}
        {s.registrationNumber}), {s.physicalAddress}. Contact: <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>.
        By creating an account or buying a course you agree to them.
      </p>

      <h2>1. Your account</h2>
      <ul>
        <li>You must be 18 or older and give us accurate details.</li>
        <li>Keep your password private. Your account is for you only – please don&apos;t share logins.</li>
        <li>We may suspend accounts that are used to share paid content or that break these terms.</li>
      </ul>

      <h2>2. Courses and access</h2>
      <ul>
        <li>The free course is free for anyone with an account.</li>
        <li>Paid courses are once-off purchases. Prices are in South African rand (ZAR){s.vatNumber ? " and include VAT" : ""}.</li>
        <li>Once Payfast confirms your payment, you get access to that course for as long as {s.name} operates it.</li>
        <li>We may update course content to keep it current. Third-party tools mentioned (Tally, Make.com, ChatGPT and others) are owned by their providers, and their features, free tiers and prices can change without our control.</li>
      </ul>

      <h2>3. Payments</h2>
      <p>
        Payments are processed by Payfast. We don&apos;t see or store your card details. You&apos;ll get a receipt from Payfast and
        an order number from us (see <Link href="/account">Account</Link>).
      </p>

      <h2>4. No change-of-mind refunds</h2>
      <p>
        Paid courses are digital and you get full access to all lessons and downloads as soon as your payment is
        confirmed. Because of this, we don&apos;t offer refunds if you change your mind. The free course is there so you
        can see how we teach before you buy.
      </p>
      <p>
        When you pay, you ask us to give you access straight away. The seven-day cooling-off period in section 44 of the
        Electronic Communications and Transactions Act therefore doesn&apos;t apply, because the service begins with your
        consent before that period ends (section 42(2)).
      </p>
      <p>
        This doesn&apos;t limit your rights under the Consumer Protection Act. If you paid but can&apos;t get into your
        course, were charged twice, or the course is materially different from how we described it, email us with your
        order number and we&apos;ll fix it, or refund you where the law requires it.
      </p>

      <h3 className="mt-6 font-medium text-foreground">Live workshops and Setup Days</h3>
      <p>
        The no-refund rule above is for online courses. A Setup Day is different: you book a seat in advance, so the
        Consumer Protection Act (section 17) lets you cancel. Here is how that works:
      </p>
      <ul>
        <li>The live online workshop is free. We may change or cancel a date; if we do, we&apos;ll offer you another one.</li>
        <li>
          <strong>Setup Day:</strong> your seat is confirmed once your payment is received. You can cancel up to{" "}
          <strong>7 days before the day</strong> for a full refund. After that, we&apos;ll move you to a later Setup Day at no
          cost (once). If we cancel or move a Setup Day, you can choose a full refund or another date.
        </li>
        <li>
          The one-page website built on the day is included in the price. Your domain is registered in your name and you own
          your content. Hosting after the first free month is optional and covered by separate Lead System Care terms.
        </li>
      </ul>

      {/* LAWYER CHECK before any kit goes on sale: the refund wording and the licence in section 5. */}
      <h3 id="kits" className="mt-6 scroll-mt-24 font-medium text-foreground">
        Business kits
      </h3>
      <p>
        Business kits are digital downloads. As with courses, you can download a kit as soon as your payment is confirmed,
        so we don&apos;t offer refunds if you change your mind, and the ECTA cooling-off period doesn&apos;t apply for the same
        reason (section 42(2)). Each kit&apos;s page lists exactly what is in the download. If the file won&apos;t download,
        is damaged, or is materially different from that list, email us with your order number and we&apos;ll fix it or
        refund you.
      </p>
      <p>
        Kits are general procedures and templates, not legal, tax or food-safety advice. Check them against the rules that
        apply to your business before you rely on them.
      </p>

      <h2>5. Using the content</h2>
      <ul>
        <li>You may use the templates, prompts and blueprints in your own business.</li>
        <li>You may change a business kit and share it with the people who work in your business.</li>
        <li>You may not copy, resell or publicly share the course content or the kits.</li>
      </ul>

      <h2>6. Results and responsibility</h2>
      <p>
        Our courses teach practical skills, but we can&apos;t guarantee a specific number of leads or sales. You&apos;re
        responsible for how you use the tools you build – including collecting your own customers&apos; information in line
        with POPIA, and sending messages only to people who expect them.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent the law allows, our total liability to you for any claim is limited to the amount you paid for the
        course concerned. Nothing in these terms limits liability that cannot legally be limited.
      </p>

      <h2>8. Privacy</h2>
      <p>
        See our <Link href="/privacy-policy">Privacy Policy</Link> for how we handle your personal information.
      </p>

      <h2>9. General</h2>
      <p>
        These terms are governed by the laws of the Republic of South Africa. If we change them we&apos;ll update the date above;
        changes don&apos;t affect purchases you&apos;ve already made.
      </p>
    </ProsePage>
  );
}
