---
title: Zoochosis
summary: Premium survival horror for PC and consoles, built in Unreal Engine 5. Design lead who also carried production for the whole studio - 12 boss encounters, the systemic world layer and 4 levels, built in-engine personally.
studio: Clapperheads
role: Lead Game Designer & Producer
platforms: [PC, PS5, Xbox Series]
genre: Survival Horror
engine: [Unreal Engine 5]
audience: Midcore-hardcore
status: Shipped
kind: studio
order: 20
featured: true
cover: /images/zoochosis_cover.jpg
metrics:
  - value: "67,000"
    label: Copies sold in the first two months
    note: Peak of 2,600 concurrent players.
  - value: "12"
    label: Tactical boss encounters designed and built
    note: 8 at release, 4 through post-release updates.
  - value: "6-7 → 8-10"
    label: Per-monster encounter score, 1-10 scale
    note: Across 4 playtest sessions of 20-40 players, on a survey instrument I wrote myself.
links:
  - label: Steam
    url: https://store.steampowered.com/app/2458560/Zoochosis/
    kind: store
---

## The project

A premium, paid survival-horror title for PC, PS5 and Xbox Series, built in Unreal
Engine 5 by a team of around fifty including contractors.

## Combat: twelve boss encounters

The core of the design work was **twelve tactical monster (boss) encounters** - eight at
release, four more through post-release updates. Sole design ownership, and built
in-engine personally in Blueprints and Behavior Trees.

Each encounter was built around **a distinct core challenge**, not a shared
template with swapped numbers. The clearest example is the Elephant: the creature
carries an **armour layer that cannot be damaged through**, a mechanic unique to
that one boss. The player has to work out how to strip it, and there are several
removal methods - some driven by objects placed in the arena for exactly that
purpose, some via the player's own tools. The arena is built around those
affordances.

Structurally, each fight runs up to **three phases gated on HP thresholds**. A
transition changes the creature's behaviour, adds new attacks and alters the
arena itself. A stealth layer runs across the whole set and interacts with the
encounters three ways: as an avoidance route, as a resource, and through timed
windows in which the boss actively hunts the player.

## The world between the encounters

A first-person horror title is built substantially out of what happens when
nothing is attacking you. I designed that layer too:

- **World-interaction logic** - usable objects, interaction rules, and the state
  changes they drive on the environment.
- **Scripted events.**
- **Exploration and tool interactions** - the player's toolset and how it reads
  and acts on the world.
- **Environmental puzzles.**

No counts are attached to this deliberately. The scope is real and each area was
confirmed individually; the numbers were not retained, and inventing them would
be worse than leaving them off.

## Level design

**Four levels**, with the level schemes authored and the greybox blocking built
personally, working to level geometry and level metrics. This is distinct from
the twelve boss arenas above - those are encounter spaces claimed separately, and
the two counts are not additive.

## Measuring it

I **wrote the playtest survey instrument myself** - questions, 1-10 scales and
a per-monster encounter breakdown - then ran **5+ iteration cycles on the combat
mechanics** against it, watching sessions and reading written comments alongside
the scores.

Three problems surfaced repeatedly: deaths that felt unfair, encounters players
could not read (they could not tell what was killing them), and controls-and-feel.
The response was rebalancing numbers, telegraphing and readability, arena layout,
and in several cases the mechanics themselves.

Four sessions of 20-40 players produced two readings of the same programme, and
they are two cuts rather than two results: the **overall build rating moved 7 → 8**
(combat, UX, level design and meta together), and the **per-monster encounter
score moved 6-7 → 8-10**.

## Launch, and the recovery after it

The title shipped to Steam and sold **67,000 copies in its first two months**,
peaking at **2,600 concurrent players**. I owned Steam platform operations end
to end - store page, build and depot management, Steam Playtest setup,
achievements and live patch deployment.

The launch reception was weak. The response was a **daily patch cadence**,
triaging player feedback into same-day fixes, alongside a combat rework. Between
them, the **Steam review score moved from 50% to 60% positive**.

The console versions for PS5 and Xbox Series shipped after I left. The
console-targeted work was carried from project start, so the contribution is
real, but I did not ship those versions and do not claim to.

## Production

- Owned production planning, the milestone plan and release management for the
  full ~50-person team - not a design sub-slice.
- Coordinated **5-10 external contractors across four disciplines**: lighting
  artists, VFX artists, technical designers and developers.
- Drove the cross-department asset pipeline for the encounters - roughly **5-7
  art, VFX, animation, narrative and scripting requests per encounter**, so on the
  order of 60-85 requests followed through to delivery.
- Ran delivery across a team split over **three timezones**, with overlap windows
  for synchronous decisions and async handoff documentation for everything else.
- Hired and onboarded 5+ people across game design, production, VFX, programming
  and technical design, then ran their reviews and growth plans.
- Prepared the project budget from team cost models - around **$100k total** -
  and tracked spend against it for stakeholder approval.
- Owned the game's economy: on a premium survival-horror title that means
  resource and crafting balance, not monetization.
