/**
 * Employment history, newest first. Dates are deliberately omitted site-wide -
 * chronology lives on the CV. Only the current engagement is marked.
 *
 * Wording constraints carried from MASTER_EXPERIENCE.md:
 *  - Clapperheads prints as "Lead Game Designer & Producer" (the producer role was
 *    de facto, not a formal contract). Bare "Producer" is banned.
 *  - Gore Games is printed with studio, title and role progression as normal.
 *    Never add "volunteer" or "unpaid".
 *  - Vireye's title arc is upward and should be shown in full.
 *  - "Product Owner" is banned wording; never printed anywhere.
 *  - Budgets were prepared for stakeholder approval, never owned.
 *  - Investor relations / fundraising are never implied - stakeholder reporting only.
 */

export type Engagement = {
  company: string;
  slug: string;
  titles: string[];
  location: string;
  current?: boolean;
  engagementType?: string;
  context: string;
  projects: { name: string; href?: string }[];
  bullets: string[];
};

export const experience: Engagement[] = [
  {
    company: 'Burny Games',
    slug: 'burny-games',
    titles: [
      'Producer',
      'Game Designer',
      'Game Designer (Feature Owner)',
      'Assistant Producer & Game Designer',
      'Game Designer (Feature Owner)',
    ],
    location: 'Warsaw, Poland',
    current: true,
    context:
      'Casual mobile puzzle studio. Four engagements across three shipped titles and an RnD prototype track - the title moved with the project, while the scope grew.',
    projects: [
      { name: 'Sortica', href: '/work/sortica' },
      { name: 'Colorwood Sort', href: '/work/colorwood-sort' },
      { name: 'Colorwood Screw', href: '/work/colorwood-screw' },
      { name: 'RnD prototype incubation', href: '/work/burny-rnd' },
    ],
    bullets: [
      'Proposed and built AI tooling for the team - prompt systems, pipelines and reusable skills and commands on Claude - then drove its adoption across disciplines: **7× faster specification writing** (timed before/after on real specs), roughly **2× faster feature delivery**, 5-6 concurrent users, still in production use.',
      'Built an AI-assisted level editor plus level-creation and curve-shaping tooling, an AI-built project knowledge base and an AI feature-prototyping workflow - moving level authoring and curve iteration from manual work to tool-assisted.',
      'Ran iterative level-curve experiments on Sortica, reshaping progression difficulty against dashboard metrics: **d1 retention 20% → 60%**, cumulative across many experiments over ~1.5 months from a poor 20% baseline, Amplitude-measured.',
      'Created and owned the Sortica economy from zero, then tuned it through live experimentation: **conversion 2% → 4%**, **ARPPU $5 → $10**.',
      'Ran a continuous A/B programme on Colorwood Sort - **100+ tests in seven months, ~80 of them won and rolled out to 100% of players**.',
      'Led level design and the iterative formation of the difficulty curve on Colorwood Sort, validating every change against A/B metrics: **d1 retention +10 percentage points, average playtime +30%**.',
      'Led a large progression-tied meta feature aimed at long-horizon retention: **d30 retention +3 percentage points** - the hardest retention window to move.',
      'Owned economy and feature balance including A/B tests on ad configuration: **10+ features lifting project financial metrics 10%+**, driven mainly by a **10% rise in average ad revenue**.',
      'Built a full structured production pipeline from scratch on Sortica - processes, task architecture, responsibility matrix and decision gates - where none existed before, and managed ~20 core team members plus 4 partner teams (backend, marketing, analytics and an external audio vendor).',
      'Took over Colorwood Screw in early development as Producer and delivered the studio’s largest MVP to date on schedule - **~20 mechanics and features in two months, against a studio norm of under 10** - then held the title through soft launch, full launch, post-launch operations and a controlled shutdown when scalability declined.',
      'Delivered **~1 playable prototype per day** personally in a five-designer RnD team feeding a pipeline of 30+ test releases per week; the track graduated 5+ concepts to full production, one of them my own.',
      'Prepared production budgets from team cost models and tracked spend against them for stakeholder approval - ~$40k/month production cost plus ~$500/day user acquisition on Colorwood Screw.',
    ],
  },
  {
    company: 'Clapperheads',
    slug: 'clapperheads',
    titles: ['Lead Game Designer & Producer'],
    location: 'Warsaw, Poland',
    engagementType: 'Contract',
    context:
      'Premium survival horror for PC, PS5 and Xbox Series, built in Unreal Engine 5 by a ~50-person team including contractors. Design lead who also absorbed production ownership for the whole team.',
    projects: [{ name: 'Zoochosis', href: '/work/zoochosis' }],
    bullets: [
      'Designed and owned **12 tactical boss encounters** - 8 at release plus 4 through post-release updates - each built around a distinct core challenge, with up to 3 HP-gated phases that change behaviour, add attacks and alter the arena, narrative-driven attack patterns and a stealth layer; **built them in-engine personally** in Unreal Engine 5 (Blueprints, Behavior Trees).',
      'Designed the title’s **non-combat interactive layer**: world-interaction logic and the state changes it drives on the environment, scripted events, exploration and tool interactions, and environmental puzzles.',
      'Owned **level design on 4 levels** - authored the level schemes and built the greybox blocking personally, working to level geometry and level metrics.',
      'Implemented gameplay directly in Unreal Engine 5 - Blueprints, gameplay scripting, data tables and in-engine balance tuning - rather than handing specifications to engineering.',
      'Authored the playtest survey instrument personally, then ran 5+ iteration cycles on the combat mechanics against it: **per-monster encounter score 6-7 → 8-10** on a 1-10 scale, across 4 sessions of 20-40 players.',
      'Shipped the title to Steam and drove its launch window as production lead: **67,000 copies in the first two months, 2,600 peak concurrent players**.',
      'Ran a daily post-release patch cadence to recover a weak launch reception, triaging player feedback into same-day fixes: **Steam review score 50% → 60% positive**.',
      'Owned Steam platform operations end to end - store page, build and depot management, Steam Playtest setup, achievements and live patch deployment.',
      'Owned production planning, the milestone plan and release management for the full ~50-person team, coordinating 5-10 external contractors across lighting, VFX, technical design and engineering, and running delivery across 3 timezones.',
      'Hired and onboarded 5+ people across game design, production, VFX, programming and technical design, then ran their performance reviews and growth plans.',
    ],
  },
  {
    company: 'Vireye Studios',
    slug: 'vireye-studios',
    titles: ['Game Designer', 'Game Owner', 'Lead Game Designer & Producer'],
    location: 'Warsaw, Poland',
    context:
      'A ~50-60-person mobile studio with a four-genre portfolio. Joined as an IC designer and grew to product owner, then design lead and producer, inside nine months. Three mobile titles shipped in that window plus a PC prototype.',
    projects: [
      { name: 'OuMua', href: '/work/oumua' },
      { name: 'Stellar Sports', href: '/work/stellar-sports' },
      { name: 'Hamsta Party', href: '/work/hamsta-party' },
      { name: 'Chicane', href: '/work/chicane' },
    ],
    bullets: [
      'Led design across the studio, directly leading 10-30 people, and shipped **3 mobile titles inside nine months**.',
      'Led a product vision reboot on OuMua after weak soft-launch performance - redefined positioning, mapped the competitive landscape, set long-term strategy - then executed it as an iterative release train of **7-8 releases on a 3-4 week cadence**: **average session time 8 min → 24 min**.',
      'Designed combat systems, abilities and enemy AI behaviours for OuMua on the studio’s **custom in-house Unity ECS framework**, including multi-phase boss encounters tied to narrative beats: **+15% daily playtime**.',
      'Designed OuMua’s tactical layer - **~10 environmental interactions** plus ability synergies - so encounters rewarded positioning and combination play rather than raw damage output.',
      'Designed a scalable progression system for OuMua: **8 equipment slots at 4 upgrade tiers each, 20+ upgradable abilities**.',
      'Led design on **Chicane**, a PC racing title in Unreal Engine 5 - owned core gameplay design and tuned vehicle physics in-engine, delivering a playable prototype built around a procedurally reconfiguring race track.',
      'Ran the player-research loop - focus groups, moderated playtests and store-review mining - across **10+ sessions and 1,000+ respondents**, converting findings into changes to combat, FTUE, tutorials and core systems.',
      'Mentored **3 game designers** as direct reports, running their growth plans and design reviews; 2 progressed from middle to senior.',
      'Built and maintained the product planning stack - roadmap, scope document and milestone plan on weekly through annual horizons - and reported delivery status to studio stakeholders on that cadence.',
      'Scoped the remaining work needed to make an underperforming live title genuinely competitive, put it at **~9 further months**, judged it unaffordable on remaining resources and **recommended freezing the project**; the CEO made the final call.',
    ],
  },
  {
    company: 'Gore Games',
    slug: 'gore-games',
    titles: ['Meta Owner', 'Creative Director / Lead Game Designer', 'Game Design Consultant'],
    location: 'Kharkiv, Ukraine',
    context:
      'A ~25-person team building a first-person arena shooter for PC in Unreal Engine 5. The title reached a public Steam playtest. The consultant phase that followed was a few hours a week, alongside other full-time work.',
    projects: [{ name: 'D.E.S.P.A.', href: '/work/despa' }],
    bullets: [
      '**Defined the project’s USP personally** and drove it into core gameplay and the combat system - framing the match as a spectacle, with character destruction as its signature payoff.',
      'Designed the character destruction system - per-body-part destruction states driven by combat damage - and set its art and VFX direction.',
      'Designed and balanced combat: **10+ combat abilities** plus finishers, combat parameters, crit damage, matchmaking, and combat UI (targeting, damage indicators, parameter readouts).',
      'Designed bot AI imitating real players - behaviours reacting dynamically to player actions and environmental state - and refined the 3C and navigation systems for responsive combat.',
      'Designed the meta layer and owned its UI/UX: inventory, equipment, quests, battle pass, weapon and suit customization and modification, and game modes - on a title with **~1,000 pre-launch wishlists**.',
      'Exposed the game world’s lore through **visual storytelling and systems rather than text**, shipping 3-5 game-fantasy features spanning match commenters, result screens, lobby, in-level screens and player voting on match mechanics.',
      'Designed 2 multiplayer maps - a 10-20-player map and a 3v3 competitive map - and ran design review on 5+ maps built by other designers.',
    ],
  },
  {
    company: 'OneWayBlock',
    slug: 'onewayblock',
    titles: ['Creative Director & Game Design Lead'],
    location: 'Kharkiv, Ukraine',
    context:
      'A cyberpunk strategy-RPG for web (React / WebGL) that reached 10,000 DAU. Led a four-person game design department.',
    projects: [{ name: 'Clash of Coins', href: '/work/clash-of-coins' }],
    bullets: [
      'Owned core loop, economy, meta, abilities, RPG systems and the in-game store as design lead on a title reaching **10,000 DAU**, leading a **4-person game design department** with 10+ people contributing.',
      'Designed the event-collection and telemetry system from scratch - authored the spec personally, defined **100+ tracked events** and the underlying data model, and drove implementation into Amplitude plus a custom analytics backend.',
      'Led a full rebalance of the in-game economy and integrated abilities tied to it, so resource management directly affected combat outcomes: **+50% currency turnover** immediately following the rebalance, measured in Amplitude.',
      'Designed and supervised implementation of core-system enhancements and rebalances - playtime +20-40%, d1 retention +10-20%, d7 retention ~+5% *(recalled from memory, not re-verified)*.',
      'Proposed and shipped 3 global RPG gameplay features covering progression, the combat system and the player’s strategic planning layer.',
      'Owned feature triage - decided which features were worth building and in what form, **killing or reshaping 5-10 roadmap items**.',
      'Created the game’s lore and designed its in-game presentation; modelled player behaviour flows to drive UI/UX decisions.',
      'Introduced documentation and balance-sheet templates, optimized the design department’s workflow and set up the project management and operations tooling.',
    ],
  },
  {
    company: 'MURKA Games',
    slug: 'murka-games',
    titles: ['Game Designer', 'Game Designer & Team Lead'],
    location: 'Kharkiv, Ukraine',
    context:
      'Four flagship social-casino slot titles, each above 1M MAU and Top-10 in genre. Grew from junior to senior/lead within a year. Social casino - free-to-play with virtual currency, not real-money gambling.',
    projects: [{ name: 'MURKA slot portfolio', href: '/work/murka-slots' }],
    bullets: [
      'Shipped **20+ features across four titles each exceeding 1M MAU**, working to pre-agreed KPI targets per feature and validating ~90% of them by A/B test.',
      'Originated slot-machine concepts end to end - theme, core mechanic and feature set - **pitching ~40-50 and shipping 5-15 designed machines**.',
      'Designed base-game slot math from scratch - reel strips, paylines, symbol sets, hit frequency and volatility profile - **calculating target RTP personally in the 94-96% band**, writing the math specifications and reviewing math designers’ models against PAR sheets and simulation output.',
      'Pitched, designed and shipped Scatter Slots’ main payment feature, personalized player-segment-driven offers: **+30% ARPU**, A/B-measured on a title at ~200k DAU / ~3M MAU.',
      'Ran an A/B testing programme across the portfolio - designing hypotheses, success metrics and split logic personally - **100+ tests** used to select features and balance paradigms.',
      'Designed free-spin and bonus-buy mechanics in **both available forms** - paid feature entry and soft-currency buy-feature - including trigger conditions and in-feature economy.',
      'Designed a discount system for the in-game store (**+15% project revenue on average**), a revenue-focused minigame (**~+10% revenue**), a standalone offer/discount system (**+5-10% conversion to repeat purchases**) and a session-depth minigame (**+10% playtime, ~+5% ARPU**) - all A/B-measured.',
      'Reworked UI/UX on a key player flow to drive traffic to a target screen: **+40% attendance**, A/B-measured.',
      'Designed and balanced *Scatter Tower*, a main meta-event - spin to earn climb currency, ascend a tower with escalating per-floor rewards - later ported to ARK Slots as its main meta-feature.',
      'Designed per-title jackpot systems, competitive tournament events (the best-performing event type I shipped) and mission/quest progression layers across the portfolio.',
      'Segmented the player base with **RFM matrices** on Scatter Slots and used the segments to drive targeted offers and pricing.',
      'Owned **localization across 20+ languages** - wrote the source copy, ran LQA, and reviewed and approved vendor deliveries.',
      'Led **2 cross-functional sub-teams totalling 50+ people** including dev, art and QA - one designer as a direct report, the rest functional leadership - running them on deliberately different delivery cadences to sustain a release rhythm.',
    ],
  },
  {
    company: 'Size of Games',
    slug: 'size-of-games',
    titles: ['Game Designer & AI Design Lead'],
    location: 'Kharkiv, Ukraine',
    engagementType: 'Part-time',
    context: 'A roguelike platformer for PC with gamepad support, built in Unreal Engine 4.',
    projects: [{ name: 'Android: Origins', href: '/work/android-origins' }],
    bullets: [
      'Created **3 unique enemy types** with distinct behaviours using **UE4 behavior trees** as AI Design Lead, and owned combat design and core systems.',
      'Implemented the core movement set - running, jumping and ziplines - and designed and built the tutorial level teaching the base mechanics.',
      'Consulted level designers on encounter layout and built maps from design through whitebox alongside other designers.',
    ],
  },
  {
    company: 'Fracture Labs',
    slug: 'fracture-labs',
    titles: ['Level Designer'],
    location: 'Remote',
    engagementType: 'Freelance',
    context: 'An MMO survival shooter with RPG systems for PC and consoles, built in Unreal Engine 4.',
    projects: [{ name: 'DECIMATED', href: '/work/decimated' }],
    bullets: [
      'Built **3 multiplayer maps** from layout to graybox - a large open vehicle-combat map, a multi-arena teamfight map for 20-30 players and a small 5v5 competitive map - balanced across multiple playstyles.',
      'Designed the combat arenas around strategic cover, chokepoints and open space, shaping geometry and environment interactions so players could read the combat space at a glance.',
    ],
  },
  {
    company: 'PixelBoom 3D',
    slug: 'pixelboom-3d',
    titles: ['Game Designer'],
    location: 'Kharkiv, Ukraine',
    engagementType: 'Contract',
    context:
      'A Minecraft-style voxel mobile FPS, soft-launched to Google Play and the App Store. Sole designer - first commercial role.',
    projects: [{ name: 'PixelBoom 3D', href: '/work/pixelboom-3d' }],
    bullets: [
      'Sole game designer on a competitive multiplayer product: core, combat, weapon and UI/UX design, plus the in-match round system, matchmaking, the lobby and shop meta layer, and the game’s economy - **every system designed from scratch**.',
      'Built **2 maps** including a 5v5 competitive map from scratch, and **~10 weapons**, tuning each gun for a distinct feel.',
      'Built the balance sheets and editor scripts the design work ran on; supervised implementation through to soft launch.',
    ],
  },
];

/**
 * Pre-professional work. Kept separate from employment on purpose - these are
 * student-era and jam projects, not jobs.
 */
export const earlyWork = [
  {
    title: 'Indie prototypes and student startups',
    detail:
      'Designed and produced **15-20 nonprofit prototype projects** in small teams, mostly RPG, roguelike and RPG-hybrid, authoring ~10 GDDs and taking both design and production roles. ~5 shipped publicly on game-jam platforms; ~5-7 built inside the NURE Game Dev Lab. Shipped three deep RPG systems into playable prototypes - an attribute and skill system, a spell system and a procedural location generation system.',
  },
  {
    title: 'Game Design Instructor (peer), NURE Game Dev Lab',
    detail:
      'Taught game design theory to younger students over a semester, running lectures and workshops.',
  },
  {
    title: 'Bachelor’s thesis - procedural roguelike',
    detail:
      'Designed and built a roguelike desktop game in a team of 2 over 6-9 months in Unreal Engine 4 - a procedural generation system covering **20+ unique rooms**, a room-spawn algorithm and procedural enemy, loot and layout rules. Playable build delivered and presented at diploma defence.',
  },
  {
    title: 'Turn-based tactics prototype',
    detail:
      'Designed and prototyped the core systems of an XCOM-style turn-based tactics game in a team of ~5 - turn order and turn queue, grid-based movement, the 3Cs, the ability system and character parameters. Early mechanic prototypes only; never completed.',
  },
  {
    title: 'Global Game Jam 2020',
    detail:
      'Built and submitted a 2D PC platformer in 48 hours in a team of 3 - managed the process and owned idea approval, systems design, narrative and music production. **Designed the signature mechanic personally**: a reality-switch that reshapes the environment to solve puzzles, themed on the jam’s "Repair" prompt.',
  },
  {
    title: 'Producer, 2D action mobile (student indie)',
    detail:
      'Game designer and producer on a ~10-person nonprofit team - resource and people management, task planning and scheduling, GDD and balance authoring, leading 1-2 other designers. Reached playable build.',
  },
  {
    title: 'Mobile card game (NURE advanced game design course)',
    detail:
      'Authored the full GDD in a team of 3, then built a **physical board-game prototype to test the rules before any code was written** - **50-100 playtest sessions with 10-20+ players**.',
  },
  {
    title: '*Steam Wars* - roguelike mobile (student indie)',
    detail:
      'Owned both the twin-stick combat layer and the guild-upgrade meta progression in a team of 3. Reached playable build.',
  },
];

export const education = {
  degree: 'B.S. Computer Science and Software Engineering',
  institution: 'Kharkiv National University of Radioelectronics (NURE)',
  location: 'Kharkiv, Ukraine',
  highlights: [
    'Average grade 90-100 (A / A+), strongest in game-development disciplines.',
    'Game-design coursework: **Balance - 100 (A+)**, **Game Analytics - 100 (A+)**, **Game Design - 90 (A)**.',
    'Member of the NURE Game Dev Lab, where ~5-7 indie prototypes were built.',
    'Bachelor’s thesis: a roguelike desktop application with a procedural generation system.',
  ],
};

export const languages = [
  { name: 'Ukrainian', level: 'Native' },
  { name: 'Russian', level: 'Native' },
  { name: 'English', level: 'C1 reading & listening · B2 writing & speaking' },
  { name: 'Polish', level: 'Basic - currently learning' },
];
