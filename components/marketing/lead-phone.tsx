import { Check } from "lucide-react";

/**
 * Hero visual: the inbox a plumber ends up with after the free course.
 * Drawn in HTML/CSS (no image download) so it stays data-friendly.
 * Names and suburbs are illustrative; numbers are masked on purpose.
 */
const earlier = [
  { name: "Pieter v.d. Merwe", place: "Durbanville", time: "11:05" },
  { name: "Ayesha K.", place: "Parow", time: "09:48" },
  { name: "Sipho N.", place: "Kuils River", time: "Mon" },
];

export function LeadPhone({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <div className="relative mx-auto w-[300px] rounded-[44px] bg-[#1f1b16] p-[10px] shadow-[0_24px_48px_-12px_rgba(31,27,22,0.28)]">
        <div className="overflow-hidden rounded-[34px] bg-[#fdfbf7]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pb-2 pt-4 font-mono text-[11px] text-[#1f1b16]">
            <span className="tabular">14:32</span>
            <span className="h-[22px] w-[84px] rounded-full bg-[#1f1b16]" />
            <span className="tabular">4G</span>
          </div>

          <div className="px-4 pb-6">
            <p className="pt-2 text-[20px] font-medium leading-tight text-[#1f1b16]">Inbox</p>
            <p className="mt-1 text-[12px] text-[#7b7266]">Lead form · Free geyser check quote</p>

            {/* The new lead – the one bright moment */}
            <div className="mt-4 rounded-2xl border border-[#0b63bf]/25 bg-white p-4 shadow-[0_8px_24px_rgba(31,27,22,0.08)]">
              <span className="inline-flex items-center gap-2 rounded-md bg-[#0b63bf] px-2 py-1 font-mono text-[11px] leading-none text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                New enquiry · 14:32
              </span>
              <p className="mt-3 text-[16px] font-medium leading-snug text-[#1f1b16]">Thandi M.</p>
              <p className="text-[13px] text-[#5e554a]">Bellville · WhatsApp 072 ••• 5546</p>
              <p className="mt-3 rounded-lg bg-[#f7f4ee] px-3 py-2 text-[13px] leading-snug text-[#1f1b16]">
                Geyser is leaking from the bottom. Can someone come look this week?
              </p>
              <div className="mt-3 flex items-start gap-2 border-t border-[#1f1b16]/[0.08] pt-3 text-[12px] leading-snug text-[#5e554a]">
                <Check className="mt-[1px] h-3.5 w-3.5 shrink-0 text-[#15803d]" strokeWidth={2} />
                <span>Confirmation sent: “Thanks Thandi, we’ll WhatsApp you within 2 hours to book a time.”</span>
              </div>
            </div>

            <p className="mt-6 text-[12px] text-[#7b7266]">Earlier</p>
            <ul className="mt-2 divide-y divide-[#1f1b16]/[0.08]">
              {earlier.map((l) => (
                <li key={l.name} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-[14px] leading-tight text-[#1f1b16]">{l.name}</p>
                    <p className="mt-1 text-[12px] text-[#7b7266]">{l.place} · Replied</p>
                  </div>
                  <span className="font-mono text-[11px] text-[#7b7266] tabular">{l.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
