#!/usr/bin/env python3
"""MiroFish-style social simulation for MAI Academy (standard library only).

Each round is one week of the launch campaign. Agents are the 20 buyer personas
from founder/panel/personas.json, grouped into four social circles. Every round,
one sub-agent plays each circle: it reads a brief (who each person is, what they
remember, what reached them this week) and writes one decision per person:
their state, whether they attend the workshop or book, and what they say to whom.
What they say becomes next week's inbox for the people they told.

    python3 sim.py brief <A|B> <round>    # writes runs/<S>/r<k>/<cluster>.md
    python3 sim.py check <A|B> <round>    # validates the answers
    python3 sim.py tally                  # writes results.json and results.md

Scenario A: the founder runs the campaign alone.
Scenario B: the same, plus three dry-run testers (scripted, mixed results) who
are known inside three of the circles. The question: does peer proof spread?

The sub-agents play the people. This script never decides for an agent; it only
routes what agents said, adds the founder's scripted campaign, and counts.
"""

import json
import os
import random
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
WORLD = json.load(open(os.path.join(HERE, "world.json")))
PERSONAS = {p["id"]: p for p in json.load(open(os.path.join(HERE, "..", "panel", "personas.json")))}
ROUNDS = {1: "11-17 Jan 2027", 2: "18-24 Jan", 3: "25-31 Jan", 4: "1-7 Feb (trades morning Sat 6 Feb, beauty morning Mon 8 Feb)",
          5: "8-14 Feb (after the first mornings; next groups 20 and 22 Feb)"}
WORKSHOP_ROUNDS = {1: "Tue 12 Jan", 3: "Tue 26 Jan", 5: "Tue 9 Feb"}
STATES = ["unaware", "ignoring", "curious", "registered", "attended_workshop", "considering", "booked", "decided_no"]
CLUSTER_OF = {pid: c for c, v in WORLD["clusters"].items() for pid in v["members"]}

# Scenario B only: three people who did the founder's dry run on Sat 9 Jan. Scripted, deliberately mixed.
TESTERS = {
    "C1": ("Gerrit, a plumber everyone at the counter knows", {
        1: "At the counter: \"Did the appliance repair guy's setup on Saturday as a test run. Too early to say. The form's on my phone now, we'll see.\"",
        2: "In the counter WhatsApp group: \"Week one: 3 messages came in while I was in a roof. Normally I'd have seen them at 6pm. One turned into a geyser job, R2,800. The auto-reply was a bit stiff, I changed the words.\"",
        3: "At the counter: \"Still using it. 2 more this week. It's not magic, it just stops me forgetting people.\"",
        4: "At the counter: \"Told the founder to fix one thing: the ping is too quiet on my phone. Sorted on a call in 5 minutes.\"",
        5: "At the counter: \"A month in. I'd pay for it, yes. Don't expect extra work to fall from the sky though, it saves the ones you were losing.\""}),
    "C2": ("Sipho, an electrician with 3 staff from the business breakfast", {
        1: "In the business owners' group: \"Tried the WhatsApp setup thing on Saturday as a guinea pig. Will report back.\"",
        2: "In the business owners' group: \"A week in. Mostly useful because my office lady and I see the same list now. Haven't got more jobs yet, just fewer lost ones, I think.\"",
        3: "In the business owners' group: \"Got one job from the review request link, a customer left a review and her neighbour called. Small things.\"",
        4: "",
        5: "At the breakfast: \"Still running. Took me one evening to get my staff to use the list properly.\""}),
    "C3": ("Nadine, a nail tech in the beauty group", {
        1: "In the beauty pros group: \"Tried that WhatsApp setup from the repair guy on Saturday.\"",
        2: "In the beauty pros group: \"Honest review: the away message and the quick replies are great. The job form is too much for my clients, they just want a slot. I use half of it.\"",
        3: "In the beauty pros group: \"The founder changed the form to a 'pick a time' link for me. Better. Still not sure it's worth R1,450 for us, it's basically WhatsApp settings plus a booking link.\"",
        4: "",
        5: ""}),
}


def founder_events(round_no, pid, seats_left):
    """The founder's scripted campaign as it reaches one person this week."""
    ev = []
    name = PERSONAS[pid]["name"]
    if round_no == 1:
        if pid in WORLD["warm_list"]:
            ev.append("Personal WhatsApp from the founder (you know the founder from the trade): \"Howzit %s. I set up a system on my phone that logs every WhatsApp enquiry while I'm on a job. Last month it caught 9 I'd have answered late. Free 75-min online session Tue 12 Jan 19:00 on Google Meet if you want to see it.\"" % name)
        if pid in WORLD["supplier_poster"]:
            ev.append("A poster at the parts supplier counter: \"How many WhatsApps did you miss last week? Free online session Tue 12 Jan 19:00. Setup morning Sat 6 Feb, R1,450, working on your phone by 12:30 or you don't pay. 8 seats.\"")
        ev.append("A post in the neighbourhood Facebook group, from a local appliance repair business owner: \"How many WhatsApps did you miss while you were under a sink last week? I counted mine. Free 75-min online session Tue 12 Jan 19:00, link in comments.\"")
    if round_no == 2:
        ev.append("Facebook group post from the founder: a photo of their enquiry list on their phone (names blurred): \"This is what came in last week while I was on jobs. 6 of these I'd have seen at night.\"")
    if round_no == 3:
        ev.append("Facebook group post from the founder: \"Second free session Tue 26 Jan 19:00. Trades setup morning Sat 6 Feb: %d of 8 seats left. Salons and beauty: Mon 8 Feb.\"" % seats_left["group1"])
        if pid in WORLD["warm_list"]:
            ev.append("Short WhatsApp from the founder: \"No pressure %s. Session again Tuesday night if you missed the first one.\"" % name)
    if round_no == 4:
        if seats_left["group1"] > 0:
            ev.append("Facebook group post from the founder: \"Bookings for Saturday 6 Feb close Thursday. %d seats left.\"" % seats_left["group1"])
        else:
            ev.append("Facebook group post from the founder: \"Saturday 6 Feb is full. Next trades morning Sat 20 Feb.\"")
    if round_no == 5:
        ev.append("Facebook group post from the founder: \"%d trades and %d beauty owners set up this week. Next: trades Sat 20 Feb, beauty Mon 22 Feb. Free session Tue 9 Feb.\"" % (8 - seats_left["group1"], 8 - seats_left["beauty1"]))
    return ev


def path(*p):
    return os.path.join(HERE, "runs", *p)


def load_round(scen, r):
    out = {}
    for c in WORLD["clusters"]:
        fp = path(scen, "r%d" % r, c + ".json")
        if os.path.exists(fp):
            for a in json.load(open(fp))["agents"]:
                out[a["id"]] = a
    return out


def history(scen, upto):
    return {r: load_round(scen, r) for r in range(1, upto + 1)}


def booked_before(scen, upto):
    """Who has booked, and when, from rounds 1..upto."""
    b = {}
    for r, rows in history(scen, upto).items():
        for pid, a in rows.items():
            if a.get("books") and pid not in b:
                b[pid] = r
    return b


def seats_left(scen, upto):
    b = booked_before(scen, upto)
    beauty = set(WORLD["clusters"]["C3"]["members"])
    g1 = sum(1 for pid, r in b.items() if r <= 4 and pid not in beauty)
    b1 = sum(1 for pid, r in b.items() if r <= 4 and pid in beauty)
    return {"group1": max(0, 8 - g1), "beauty1": max(0, 8 - b1)}


def morning_outcome(pid):
    """Deterministic, seeded outcome of a person's setup morning (an assumption of the simulation)."""
    rng = random.Random("mai-%s" % pid)
    ok = rng.random() < 0.85
    logged = rng.randint(1, 6)
    on_job = rng.randint(0, logged)
    if ok:
        return ("You did the setup morning. It was working on your phone by 12:30. In the first week the list logged %d enquiries; %d came in while you were busy working, and the ping meant you replied within the hour." % (logged, on_job))
    return ("You did the setup morning. One step (the ping) didn't work on your phone by 12:30, so under the guarantee you paid nothing yet; the founder came to your place on Wednesday evening and fixed it in 20 minutes. Since then it has logged %d enquiries." % logged)


def inbox(scen, r, pid):
    items = []
    prev = load_round(scen, r - 1) if r > 1 else {}
    sl = seats_left(scen, r - 1)
    items += founder_events(r, pid, sl)
    if r in WORKSHOP_ROUNDS:
        items.append("This week's free online session is on %s, 19:00 (Google Meet)." % WORKSHOP_ROUNDS[r])
    # workshop experience
    if r - 1 in WORKSHOP_ROUNDS and prev.get(pid, {}).get("attend_workshop"):
        items.append(WORLD["workshop_content"])
    # morning outcome for people booked by round 4
    b = booked_before(scen, 4) if r >= 5 else {}
    if r == 5 and pid in b:
        items.append(morning_outcome(pid))
    # scenario B testers
    if scen == "B":
        c = CLUSTER_OF[pid]
        if c in TESTERS and TESTERS[c][1].get(r):
            items.append("From %s: %s" % (TESTERS[c][0], TESTERS[c][1][r]))
    # what other people said last week
    for other, a in prev.items():
        if other == pid:
            continue
        for t in a.get("tells", []):
            if t.get("to") in (pid, PERSONAS[pid]["name"]):
                items.append("%s (%s) told you: \"%s\"" % (PERSONAS[other]["name"], PERSONAS[other]["segment"].split(" (")[0], t.get("message", "")))
        post = (a.get("facebook_post") or "").strip()
        if post:
            items.append("In the neighbourhood Facebook group, %s (%s) posted or commented: \"%s\"" % (PERSONAS[other]["name"], PERSONAS[other]["segment"].split(" (")[0], post))
    return items


def memory(scen, r, pid):
    lines = []
    for k, rows in history(scen, r - 1).items():
        a = rows.get(pid)
        if a:
            did = []
            if a.get("attend_workshop"):
                did.append("attended the online session")
            if a.get("books"):
                did.append("BOOKED a setup morning")
            said = "; ".join("told %s: \"%s\"" % (t.get("to"), t.get("message")) for t in a.get("tells", []))
            lines.append("Week %d: state %s. %s %s Your thought: \"%s\" %s" % (
                k, a.get("state"), ", ".join(did), ("Posted: \"%s\"" % a["facebook_post"]) if a.get("facebook_post") else "",
                a.get("thought", ""), said))
    return lines


def contacts(pid):
    c = CLUSTER_OF[pid]
    same = [("%s %s" % (o, PERSONAS[o]["name"])) for o in WORLD["clusters"][c]["members"] if o != pid]
    cross = []
    for a, b, why in WORLD["bridges"]:
        if pid in (a, b):
            o = b if pid == a else a
            cross.append("%s %s (%s)" % (o, PERSONAS[o]["name"], why))
    return same, cross


BRIEF = """You are running {n} people in a social simulation of a small business launch in Cape Town. Each person decides on their own; they are not a group and do not have to agree. You play each of them in turn, honestly. Most people ignore most offers; a polite yes is worse than a clear no. Do not invent facts about the business beyond what reaches each person. All money is South African rand.

=== THE CIRCLE ===
{cname}: {setting}

=== THE OFFER (as advertised, if a person looks it up) ===
{offer}

=== THIS IS WEEK {r} OF 5: {dates} ===

{people}

=== WHAT TO WRITE ===
Create the file {out} with your file-writing tool (do not just print it) containing ONLY this JSON:
{{"round": {r}, "cluster": "{c}", "agents": [
  {{"id": "P0xx",
    "state": one of {states},
    "attend_workshop": true/false (only possible if a session is on this week and they know about it),
    "books": true/false (true only in the week they pay to book; only if they know about the offer),
    "facebook_post": "a post or comment in the neighbourhood Facebook group, in their voice, or empty",
    "tells": [{{"to": "P0xx", "message": "what they say to that person this week, in their voice"}}] (only people from their contact list; often empty),
    "thought": "one sentence: what they privately think this week"}}
  ... one entry per person above, in the same order
]}}
Keep each person consistent with their memory. Most weeks most people do nothing visible. People talk when something actually happened to them or when asked.
"""

PERSON = """--- {id}: {name}, {age} ---
{segment}. Earns about R{income:,} a year. How they buy: {behaviour}. {behaviour_how}
Their day: {habit}. The doubt that comes to mind with offers like this: "{objection}"
Contacts in this circle: {same}
Contacts outside it: {cross}
What they remember from earlier weeks:
{memory}
What reached them this week:
{inbox}
"""


def brief(scen, r):
    os.makedirs(path(scen, "r%d" % r), exist_ok=True)
    written = []
    for c, info in WORLD["clusters"].items():
        people = []
        for pid in info["members"]:
            p = PERSONAS[pid]
            same, cross = contacts(pid)
            mem = memory(scen, r, pid) or ["(nothing yet)"]
            inb = inbox(scen, r, pid) or ["(nothing about this business reached them)"]
            people.append(PERSON.format(same=", ".join(same) or "none", cross=", ".join(cross) or "none",
                                        memory="\n".join("- " + m for m in mem),
                                        inbox="\n".join("- " + i for i in inb), **dict(p, objection=p["objection"].replace("R1,950", "R1,450"))))
        out = path(scen, "r%d" % r, c + ".json")
        text = BRIEF.format(n=len(info["members"]), cname=info["name"], setting=info["setting"], offer=WORLD["offer"],
                            r=r, dates=ROUNDS[r], people="\n".join(people), out=out, c=c, states=" / ".join(STATES))
        bp = path(scen, "r%d" % r, c + ".md")
        open(bp, "w").write(text)
        written.append(bp)
    return written


def check(scen, r):
    probs = []
    for c, info in WORLD["clusters"].items():
        fp = path(scen, "r%d" % r, c + ".json")
        if not os.path.exists(fp):
            probs.append("%s: missing" % c)
            continue
        try:
            d = json.load(open(fp))
        except ValueError as e:
            probs.append("%s: bad JSON %s" % (c, e))
            continue
        ids = [a.get("id") for a in d.get("agents", [])]
        if ids != info["members"]:
            probs.append("%s: ids %s != %s" % (c, ids, info["members"]))
        for a in d.get("agents", []):
            if a.get("state") not in STATES:
                probs.append("%s %s: state %r" % (c, a.get("id"), a.get("state")))
            if a.get("attend_workshop") and r not in WORKSHOP_ROUNDS:
                a["attend_workshop"] = False
                probs.append("%s %s: workshop attended in a week without one (set to false)" % (c, a.get("id")))
        json.dump(d, open(fp, "w"), indent=1, ensure_ascii=False)
    return probs


def tally():
    res = {}
    for scen in ("A", "B"):
        rows = []
        ever_aware, ever_ws = set(), set()
        booked = booked_before(scen, 5)
        msgs = 0
        for r in range(1, 6):
            d = load_round(scen, r)
            for pid, a in d.items():
                if a["state"] not in ("unaware",):
                    ever_aware.add(pid)
                if a.get("attend_workshop"):
                    ever_ws.add(pid)
                msgs += len(a.get("tells", [])) + (1 if (a.get("facebook_post") or "").strip() else 0)
            states = {}
            for a in d.values():
                states[a["state"]] = states.get(a["state"], 0) + 1
            rows.append({"round": r, "states": states, "workshop": sum(1 for a in d.values() if a.get("attend_workshop")),
                         "new_bookings": sorted(pid for pid, rr in booked.items() if rr == r)})
        by_cluster = {c: sum(1 for pid in v["members"] if pid in booked) for c, v in WORLD["clusters"].items()}
        res[scen] = {"rounds": rows, "booked": booked, "ever_aware": len(ever_aware), "ever_workshop": len(ever_ws),
                     "booked_total": len(booked), "booked_by_r4": sum(1 for r in booked.values() if r <= 4),
                     "by_cluster": by_cluster, "messages": msgs}
    json.dump(res, open(os.path.join(HERE, "results.json"), "w"), indent=1)
    return res


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "brief":
        for b in brief(sys.argv[2], int(sys.argv[3])):
            print(b)
    elif cmd == "check":
        p = check(sys.argv[2], int(sys.argv[3]))
        print("\n".join(p) if p else "ok")
    elif cmd == "tally":
        print(json.dumps(tally(), indent=1))
