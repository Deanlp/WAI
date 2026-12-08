---
type: experiment
area: MAI Academy
status: draft
date: 2026-12-08
tags: [strategy, validation, simulation, mirofish]
---

# Testing the MAI Academy offer in MiroFish

## What MiroFish will and won't tell you

MiroFish (github.com/666ghj/MiroFish, AGPL-3.0) takes a "seed" document, builds a knowledge graph from it, generates a crowd of AI personas, and lets them react to each other over a number of rounds on two simulated social platforms (a Twitter-like feed and a Reddit-like forum). It then writes a prediction report, and you can chat with any individual persona afterwards.

Treat it as a **cheap focus group made of LLM characters**. It is good for surfacing objections, finding which message spreads and which gets ignored, and comparing two versions of the offer side by side. It is **not** demand evidence. Every persona is the same underlying model wearing a costume, so it will tend to be more articulate, more online and more reasonable than a Bellville plumber at 9pm. The real test is still the funnel numbers in `council-review-2026-12.md` (course sign-ups → workshop registrations → attendance → Setup Day sales).

## 1. Install (about 30 minutes)

Run it on your own laptop, not on a server. You need Node.js 18+, Python 3.11 or 3.12, and `uv`.

```bash
git clone https://github.com/666ghj/MiroFish.git
cd MiroFish
cp .env.example .env
npm run setup:all
npm run dev
```

Open http://localhost:3000 (the backend runs on port 5001). Docker alternative: `cp .env.example .env` then `docker compose up -d`.

### Keys in `.env`

| Variable | What to put | Notes |
|---|---|---|
| `LLM_API_KEY` | Key for any OpenAI-compatible API | Default suggestion is Alibaba Qwen (`qwen-plus`), which is cheap. |
| `LLM_BASE_URL` | That provider's OpenAI-compatible URL | e.g. `https://dashscope.aliyuncs.com/compatible-mode/v1` |
| `LLM_MODEL_NAME` | Model name | Use a cheap, fast model. Hundreds of agents × many rounds burns tokens quickly. |
| `ZEP_API_KEY` | Free key from app.getzep.com | Stores the agents' memory. The free tier is enough for a few runs. |

**Cost control:** the project itself warns of high consumption and suggests **under 40 rounds**. Start with 10–15 rounds and a small crowd. Set a spend cap on the LLM account before the first run.

**POPIA:** the seed text goes to the LLM provider and to Zep (both offshore). Don't put real customer names, numbers or WhatsApp chats in it. Use the fictional, anonymised seed below.

## 2. The seed document (upload this)

Save the block below as `mai-seed.md` (or `.txt`/`.pdf`) and upload it as the seed material. It describes the world, not the answer you want.

```markdown
# Seed: Cape Town service businesses and a WhatsApp lead setup offer (December 2026)

## The market
Owner-run service businesses in Cape Town and wider South Africa: plumbers, electricians,
appliance repairers, salons, mobile car washes, gardeners, tutors. Usually 1–5 people.
The owner does the work and also answers the phone. Most enquiries come in on WhatsApp,
often as voice notes or photos. Many owners are on prepaid data and use an Android phone,
not a laptop. Load-shedding, slow-paying customers, and competition from cheaper
"bakkie" operators found on Facebook Marketplace are everyday concerns. Owners are
sceptical of online courses, "AI" hype and anyone selling marketing.

## The problem
Customers message while the owner is busy on a job. Replies go out hours later and the
customer has already booked someone else. Quotes get sent and never followed up.
Happy customers are never asked for a Google review.

## The offer: MAI Academy
Run by the owner of a Cape Town appliance repair business who uses the setup himself.
Three steps:
1. Free online course, "Get 1 Lead This Week": under an hour on a phone. Builds an
   enquiry form, an automatic reply and a phone alert for new enquiries.
2. Free live workshop on Google Meet, 60 minutes, fixed recurring evening slot.
   Covers follow-up messages, quoting from a photo, and asking for reviews.
3. Setup Day: in person, Cape Town Northern Suburbs, 10 seats, R1,950 early-bird
   (R2,450 standard). Includes lunch and a one-page website on the owner's own
   .co.za address. Promise: you leave with it working on your own phone.
   An optional monthly "Care" plan keeps the system running afterwards.

## Alternatives the market already has
Doing nothing; asking a nephew to "do the website"; WhatsApp Business auto-replies
on their own; paying an agency R5,000+ for a website; free YouTube videos; ChatGPT
used directly.

## Channels where people talk about this
Local Facebook community groups, trade supplier counters (e.g. plumbing and electrical
wholesalers), business networking breakfasts, WhatsApp groups of tradespeople,
Reddit r/southafrica, X/Twitter small-business threads.
```

## 3. The prediction requirement (type this in the prompt box)

Use one question per run. Plain language works.

> **Run A (baseline):** "Simulate how Cape Town owner-run service businesses react over four weeks when MAI Academy promotes its free course, free workshop and R1,950 Setup Day in local Facebook groups and trade WhatsApp groups. Predict the main objections, who shares it and who dismisses it, roughly what share would book the free workshop, and what share of those would pay for Setup Day and why."

> **Run B (price):** Same as A, but the Setup Day is R2,950.

> **Run C (message):** Same as A, but lead with "Learn AI for your business" instead of "Stop losing jobs in your WhatsApp".

> **Run D (shock):** Same as A, then in week two a well-known plumber posts that "these AI courses are a scam, I paid R3,000 and learnt nothing."

Keep every other line of the seed identical between runs. You're comparing **differences between runs**, not trusting any single run's numbers.

## 4. Variables to inject mid-run (the "God's-eye view")

Good ones to try one at a time: a competitor launches a free version; Meta changes WhatsApp Business pricing; a load-shedding stage-6 week; a local radio slot mentions the workshop; SMEG or a trade supplier endorses it; a negative Hellopeter review appears.

## 5. Reading the result

After the report, use the chat to interview individual personas. Ask the sceptics, not the fans:

- "What would make you book the free workshop this week?"
- "What price would make you say no immediately? Why?"
- "Who would you ask before you paid for this?"
- "What do you think 'AI' means here, and does it put you off?"

Fill this table for each run:

| Run | Top 3 objections | Who amplified it | Predicted workshop uptake | Predicted Setup Day conversion | Surprise / new idea |
|---|---|---|---|---|---|
| A baseline | | | | | |
| B R2,950 | | | | | |
| C "Learn AI" | | | | | |
| D scam post | | | | | |

## 6. Turn it into real-world tests

| If the simulation says… | Real test to run | Pass mark |
|---|---|---|
| A specific objection dominates (e.g. "Saturday lost") | Add one line answering it on `/setup-day`, compare registrations for 2 weeks | More registrations per 100 visitors |
| The higher price doesn't hurt much | Offer the next Setup Day at R2,450 standard with no early-bird | Still fills 8+ of 10 seats |
| Trade suppliers are the key amplifiers | Leave flyers/QR at 3 wholesalers' counters | 10+ workshop registrations traced to the QR |
| "AI" wording puts people off | Run two Facebook ads, one with and one without "AI" | Lower cost per workshop registration |

## Gaps and risks

- **Wrong platform for the audience.** MiroFish simulates Twitter/Reddit-style behaviour. Your customers live in WhatsApp groups and Facebook. Read the "word of mouth" results loosely.
- **Garbage in, confident out.** The report will sound authoritative whatever the seed says. Don't put conversion numbers in the seed, or it will echo them back.
- **Run-to-run noise.** Run A twice. If the two baselines differ a lot, the differences between A–D mean little.
- **Licence.** AGPL-3.0. Fine for internal use. Don't build it into the MAI website without legal advice.
- **Data.** Fictional seed only. No real customer data goes offshore (POPIA s72).
