# Word-of-mouth simulation: WhatsApp setup mornings

The simulation ran 20 simulated buyers in four social circles over five weeks, from 11 Jan to 14 Feb 2027, ending with the launch mornings. Each week the buyers read the founder's campaign, Facebook group posts and messages from friends, then decided what to do. It ran twice:

- **Scenario A** has no early proof from other buyers.
- **Scenario B** has three scripted testers (Gerrit, Sipho and Nadine) sharing mixed, honest results from week 1 onwards.

Raw data is in `results.json` and `runs/`. The engine is `sim.py`.

## Headline

| | A: no peer proof | B: peer proof |
|---|---|---|
| Heard of it | 20 / 20 | 20 / 20 |
| Attended the online session | 6 | 3 |
| Total bookings | **2** | **5** |
| Seats on Sat 6 Feb (trades launch) | 2 / 8 | 2 / 8 |
| Seats on Mon 8 Feb (beauty launch) | 0 / 8 | 0 / 8 |
| Booked into the 20 Feb group | 0 (Tomas and Omar intend to) | 3 (Tomas, Idris, Elle; Rhys pending) |
| Bookings by circle (C1 / C2 / C3 / C4) | 0 / 2 / 0 / 0 | 2 / 2 / 0 / 1 |

**Verdict:** peer proof is about 2.5 times more effective than marketing alone. Even so, neither launch morning reaches the 4-seat break-even, and the beauty morning sells nothing in either scenario. This supports the "Not yet" in `business-plan.md`: the idea gets traction, but the launch dates are too early.

## What the simulation showed

**1. Proof sells, but it arrives too late for the launch.** In B, Tomas and Idris booked in week 4 because Gerrit was a month in and "the founder sorts problems in five minutes". By then they chose the 20 Feb group, not 6 Feb. Peer proof takes about three weeks to travel, so a campaign of about four weeks only fills the *second* group. To fill a launch, testers need to be posting at least 6 weeks before it.

**2. Every booking came in pairs.** All seven paid bookings across both scenarios used the R1,200 "with a friend" price:

- Yara and Declan
- Tomas and Idris
- Elle and Rhys

No one booked alone. The friend discount is the strongest lever in the offer. Market the pair, not the seat.

**3. The R249 question cost the most bookings.** Elle, Omar and Talia all stalled on the same question: *"If I don't take the R249 a month, does the website and auto-reply keep working?"* The hosting sits inside Care, so the honest answer is unclear. Elle asked three times in the Facebook group without an answer: *"They had time to post numbers but not to answer one straight question… half of three jobs' money stays in my pocket until they put it in writing."* In A, this one gap held back at least four people who were considering booking.

**4. The online session builds interest, not bookings.** A had twice as many session attendees as B (6 vs 3) and fewer than half the bookings. Only one session attendee booked: Declan, the next week. People went from curious to considering after the session, then waited for someone like them to go first.

**5. The beauty circle never moved.** Talia came closest. Her blockers were practical:

- The Tuesday-night session clashes with evening clients.
- She was unsure whether nail and lash techs count as "beauty".
- Nobody in her circle had done it.

The bridge from Declan to Talia carried no proof, because Declan is a tradesman. No beauty tester was effective. Sipho's mixed result did not reach C3.

**6. Early results were modest and honest.** First-week outcomes ranged from one enquiry to six. Declan: *"It logged six but none came in while we were busy… it saved my wife some chasing rather than catching a lost job."* That sounds credible, but it is not a story that goes viral. The most effective post in A was Idris asking the *buyers*, not the founder, how it went.

## What to change (template-ready)

1. **Answer the R249 question in the offer itself.** Pick one and print it on every post and the booking page:
   - "Your website and auto-reply keep working forever without Care. Care adds updates and support."
   - Or move hosting out of Care and charge it once-off.

   An unclear subscription reads as a hidden subscription. Also check this against the CPA s.48 (unfair terms) and the cooling-off rules for direct marketing (s.16).
2. **Recruit 3 testers per segment 6–8 weeks before launch**, including at least one nail or lash tech for beauty. Give them the morning free in exchange for an honest post after 2 weeks and 4 weeks.
3. **Sell pairs.** Lead with "Bring a mate: R1,200 each", and add a group of three at R1,100.
4. **Treat the 6 and 8 Feb mornings as pilots.** Make the 20 and 22 Feb mornings the launch. Run the 6 Feb morning at 2–4 seats only if the cost of the venue and helper can be avoided.
5. **Run the beauty session on a Monday daytime**, the beauty trade's day off, not a Tuesday evening. Name nails, lashes, brows and hair in the copy.
6. **Answer every question in the group within 24 hours.** In the simulation the founder posted seat counts but never replied. In real life that silence costs the same.

## Assumptions and limits

- **The people are simulated.** One AI subagent played each circle each week. Its choices are plausible reactions, not market data. Treat the gap between A and B as directional, not as a forecast.
- **Tester results were scripted** and kept deliberately mixed. B is only as good as the claim that real testers would post.
- **Workshop numbers are assumed.** The founder's "23 enquiries, 9 on a job, 2 jobs worth about R3,100" log is an assumption for the workshop, not a measured figure.
- **Morning outcomes were random:** each morning had an 85% chance of working by 12:30, with 1–6 enquiries logged in the first week. The engine also gave week-5 results to Tomas and Idris, who booked the 20 Feb group. Their quotes are a preview of what that group would say, not results from the 6 Feb morning.
- **The founder's campaign was scripted.** It could not reply to questions. Point 3 above partly comes from that, but the gap it exposed (the R249 question) is real.
- **Small population.** There were 20 people. A single buyer changes the totals by 20–50%.

## How to validate this cheaply

Fix the R249 wording first. Then post the offer in two real Facebook groups, one for trades and one for beauty, with the pair price and a booking link that takes a R600 deposit. The test is a hard number: **4 paid pairs within 21 days** means go for 20/22 Feb. Fewer means more tester proof is needed before spending on a venue.
