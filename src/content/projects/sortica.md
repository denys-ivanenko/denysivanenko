---
title: Sortica
summary: A casual mobile puzzle title taken from idea to full launch. Built the economy from zero, tripled d1 retention through level-curve experiments, and built the AI tooling the wider studio now runs on.
studio: Burny Games
role: Game Designer (Feature Owner) · Assistant Producer
platforms: [Mobile]
genre: Casual Puzzle
engine: [Unity]
audience: Casual
status: Live
kind: studio
order: 19
featured: true
cover: /images/sortica_cover.png
metrics:
  - value: "20% → 60%"
    label: d1 retention, via level-curve experiments
    note: Cumulative across many experiments over ~1.5 months, from a poor 20% baseline. Amplitude-measured.
  - value: "2% → 4%"
    label: Conversion, on an economy built from zero
    note: ARPPU moved $5 → $10 over the same work.
  - value: "7×"
    label: Faster specification writing, studio-wide
    note: Timed before/after on real specs. 5-6 concurrent users, still in production use.
links:
  - label: Sensor Tower
    url: https://app.sensortower.com/overview/games.burny.sortica.card.sort.solitaire?country=US
    kind: site
  - label: Google Play
    url: https://play.google.com/store/apps/details?id=games.burny.sortica.card.sort.solitaire&gl=US
    kind: store
  - label: App Store
    url: https://apps.apple.com/us/app/sortica-match-cards-game/id6777068687
    kind: store
---

## The project

Sortica is a casual mobile puzzle title carried from idea through release into
post-launch operations. Before production committed, I built a **playable
prototype to pre-validate the core hypothesis** - the same pattern that runs
through my personal work and the studio's RnD track.

The scope grew across that change: the production
architecture, the economy, the retention curve and the studio's AI tooling all
sit inside it.

## Retention: 20% → 60% d1

The largest single player-metric movement on this site, and it needs its
qualifiers to be read correctly.

I ran **iterative level-curve experiments** on the live title, reshaping
progression difficulty against dashboard readings. Over roughly **1.5 months**
and **cumulatively across many experiments**, d1 retention moved from **20% to
60%**, measured in Amplitude.

The starting point matters: 20% d1 is poor for a casual title. A large part of
this was fixing a broken curve, not optimizing a good one. It was not one change,
and it was not one week.

## Economy from zero

I **created and owned the game economy from scratch**, then tuned it through
live experimentation:

- **Conversion 2% → 4%**
- **ARPPU $5 → $10** - revenue per *paying* user, not per user

Both are doublings. On top of that I owned LiveOps: the recurring event suite
(daily bonuses, tournaments, a win-streak event, narrative meta features) and the
commercial offer lines - welcome, special and seasonal offers.

## AI tooling the studio adopted

This is the most transferable piece of work on the project, and it was my own
initiative before it was assigned.

I **built AI tooling for the team** - prompt systems, pipelines, and reusable
skills and commands on Claude - and drove adoption across disciplines:

- **7× faster specification writing.** Timed before and after on real specs, not
  estimated.
- **~2× faster feature delivery**, with measurably fewer miscommunications.
- **5-6 concurrent users** across game design, level design and deployment.
- **Still in production use.**

Alongside the workflow tooling I built the content tooling: an **AI-assisted
level editor** and AI-driven level-creation and curve-shaping tools, an AI-built
project knowledge base, and an AI feature-prototyping workflow. The curve
experiments above were run with that tooling.

## Production architecture

Sortica was greenfield, and it had no process. I **built the production pipeline
from scratch** - processes, task architecture, a responsibility matrix and
decision gates - then ran it: roadmap, scope, priorities and delivery timelines on
an iterative vertical-slice model validated by playtests, with proactive risk
management and scope correction across iterations.

Team scope: **~20 core team members plus 4 partner teams** - backend, marketing,
analytics and sound. One of the four is a true external vendor (audio
outsourcing); the rest are internal departments.
