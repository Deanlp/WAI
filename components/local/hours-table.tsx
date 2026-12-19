"use client";

import { useEffect, useState } from "react";
import { DAYS, todayIndex } from "@/lib/local";

/** Opening hours, Monday first. Today (South African time) is bold with a "Today" label. */
export function HoursTable({ hours }: { hours: readonly string[] }) {
  // Worked out in the browser, so a page built yesterday still marks today.
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(todayIndex()), []);

  return (
    <table className="pl-hours">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {DAYS.map((day, i) => (
          <tr key={day} className={i === today ? "is-today" : undefined}>
            <th scope="row">
              {day}
              {i === today && <span className="pl-today">Today</span>}
            </th>
            <td>{hours[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
