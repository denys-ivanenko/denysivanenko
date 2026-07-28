---
title: Turn-based CRPG prototype
summary: A solo Unreal Engine 5 prototype of CRPG combat systems - initiative order, a Gameplay Ability System spell and effects layer and evaluation-driven enemy AI. Built as systems in isolation, and paused.
studio: Personal Project
role: Game Designer & UE5 Developer
platforms: [PC]
genre: Turn-based CRPG
engine: [Unreal Engine 5]
audience: Hardcore
status: Paused
kind: personal
order: 20.2
featured: false
metrics:
  - value: "~10-20"
    label: Abilities built, alongside 3 enemy types and ~10 status effects
linkNote: Solo prototype - never playtested, published or shown. Paused.
---

## The project

A solo turn-based CRPG prototype, built in Unreal Engine 5. It was built as
**systems in isolation rather than as a playable slice**, and it is **paused** -
not in active development.

## What was built

- **Initiative-based turn order** and a turn queue.
- **Action Points-based tactical movement.**
- A **spell system with ability trees**, targeting rules, and area and status
  effects - built on **Gameplay Ability System** attributes with custom Ability
  Tasks.
- **Effects and spells combinations**.
- **Enemy AI combining pathfinding with action evaluation** - the AI scores each
  available ability by expected tactical outcome before committing to a turn.
- A top-down interaction system, scripted combat events and a modular enemy setup
  pipeline.

Scale: **~10-20 abilities, 3 enemy types, ~10 status effects.**

## Implementation

The implementation is UE5 Blueprints-first, with C++ used where forced.