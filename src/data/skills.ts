/**
 * Skills and stack.
 *
 * The three-tier split is deliberate and load-bearing. MASTER_EXPERIENCE.md draws
 * hard lines between what was done inside a studio on a shipped product, what was
 * done on personal projects, and what is exposure only. Publishing those lines is
 * the point of this page - a tool list that does not distinguish them is worth
 * less than one that does.
 *
 * Hard rules encoded here:
 *  - Gameplay Ability System, UMG and Level Sequencer are personal-project only.
 *  - C++ is familiarity, never proficiency. "Blueprints-first, C++ only where forced."
 *  - Niagara is exposure on Zoochosis - never a VFX authorship credit.
 *  - Blender and the DAWs are personal projects only, never studio production.
 *  - SQL, never "MS SQL" - the dialect was generic SQL against an analytics warehouse.
 *  - Firebase is never listed. A/B testing was practised without a named platform.
 */

export type SkillGroup = {
  title: string;
  blurb: string;
  items: string[];
};

export const disciplines: SkillGroup[] = [
  {
    title: 'Systems & gameplay design',
    blurb: 'The core craft - across premium PC/console, mobile free-to-play, web and social casino.',
    items: [
      'Systems design',
      'Combat design',
      'Encounter & boss design',
      'Multi-phase encounter structure',
      'Enemy & bot AI behaviour design',
      'Ability & spell systems',
      'Progression & meta design',
      'Economy design & balancing',
      'World-interaction & interaction logic',
      'Scripted events',
      'Environmental puzzle design',
      'Game flow design',
      'Matchmaking design',
      'Weapon design & feel tuning',
      'Movement design',
      'Tutorial & onboarding design',
      'Feature ownership, concept to release',
    ],
  },
  {
    title: 'Level design',
    blurb: 'Single-player levels on a shipped premium title, and multiplayer maps across three shooters.',
    items: [
      'Level schemes & layout',
      'Greybox blocking',
      'Level geometry & metrics',
      'Multiplayer map design',
      'Combat arena & encounter layout',
      'Cover & chokepoint layout',
      'Difficulty curve design',
      'Spatial pacing',
      'Design review of others’ maps',
    ],
  },
  {
    title: 'Live product & LiveOps',
    blurb: 'Six years of running products after launch, not only shipping them.',
    items: [
      'LiveOps event design & scheduling',
      'Live content calendars',
      'Offer & promotion design',
      'Monetization design (IAP & ads)',
      'Player segmentation (RFM)',
      'Retention optimization',
      'Post-release patch cadence',
      'Controlled project shutdown',
      'Localization management (20+ languages)',
    ],
  },
  {
    title: 'Research, data & experimentation',
    blurb: 'Measurement as a habit - playtest instruments I wrote myself, and telemetry I specified.',
    items: [
      'A/B testing & experiment design',
      'Telemetry & event taxonomy design',
      'Analytics dashboarding',
      'Data-driven balancing',
      'Playtest design & moderation',
      'Survey instrumentation',
      'Focus groups & player research',
      'Qualitative feedback analysis',
      'Market & competitive analysis',
      'Build reviews & quality gates',
    ],
  },
  {
    title: 'Production & leadership',
    blurb: 'Ran production for a ~50-person team; led design departments at two studios.',
    items: [
      'Production planning & milestone management',
      'Release management',
      'Roadmap & scope ownership',
      'Vertical-slice production',
      'Risk management',
      'Production pipeline architecture',
      'Cross-discipline coordination',
      'Vendor & contractor management',
      'Distributed & cross-timezone delivery',
      'Hiring, onboarding & performance reviews',
      'Mentoring & design review',
      'Budget preparation & cost modelling',
      'Stakeholder reporting',
    ],
  },
  {
    title: 'Documentation & specification',
    blurb: 'The standing design-documentation owner on every engagement.',
    items: [
      '~225 GDDs authored across 8 studios',
      'Technical specification writing',
      'Concept documentation',
      'Documentation standards & templates',
      'Cross-department workflow design',
      'AI-assisted specification pipelines',
    ],
  },
];

export type ToolTier = 'production' | 'personal' | 'familiarity';

export type Tool = {
  name: string;
  tier: ToolTier;
  where: string;
};

export const toolTiers: Record<ToolTier, { label: string; description: string }> = {
  production: {
    label: 'Production',
    description: 'Used inside a studio, on a commercial product, hands-on.',
  },
  personal: {
    label: 'Personal projects',
    description: 'Real hands-on work, but on own indie projects rather than studio production.',
  },
  familiarity: {
    label: 'Familiarity',
    description: 'Encountered and worked around, not authored. Listed so the line is visible.',
  },
};

export const tools: Tool[] = [
  // Engines and implementation
  { name: 'Unreal Engine 5', tier: 'production', where: 'Zoochosis (Blueprints, Behavior Trees, data tables, in-engine tuning); Chicane; D.E.S.P.A.' },
  { name: 'Unreal Engine 4', tier: 'production', where: 'Android: Origins (behavior trees), DECIMATED' },
  { name: 'Blueprints', tier: 'production', where: 'Zoochosis - gameplay scripting and implementation' },
  { name: 'Behavior Trees', tier: 'production', where: 'Zoochosis boss AI; Android: Origins enemy types' },
  { name: 'Unity', tier: 'production', where: 'Burny Games portfolio, Vireye, MURKA, PixelBoom 3D' },
  { name: 'C# (gameplay scripting)', tier: 'production', where: 'Vireye Studios - implemented gameplay via scripting' },
  { name: 'Custom in-house ECS framework', tier: 'production', where: 'Vireye Studios - designed combat content inside an ECS data model' },
  { name: 'React / WebGL', tier: 'production', where: 'Clash of Coins - web strategy-RPG' },
  { name: 'Gameplay Ability System', tier: 'personal', where: 'Solo turn-based CRPG prototype - attributes, custom Ability Tasks' },
  { name: 'UMG', tier: 'personal', where: 'Solo turn-based CRPG prototype' },
  { name: 'Level Sequencer', tier: 'personal', where: 'Solo turn-based CRPG prototype' },
  { name: 'C++', tier: 'familiarity', where: 'Blueprints-first; C++ only where forced. Not a gameplay-programming claim.' },
  { name: 'Niagara', tier: 'familiarity', where: 'Encountered on Zoochosis. Never authored particle systems.' },
  { name: 'Blender', tier: 'personal', where: 'Own indie projects only - never studio production' },

  // Platform and release
  { name: 'Steamworks', tier: 'production', where: 'Zoochosis - store page, depots, Playtest, achievements, patch deployment' },
  { name: 'Google Play / App Store', tier: 'production', where: 'Vireye (3 titles), MURKA (4 titles), Burny Games, PixelBoom 3D' },

  // Data
  { name: 'Amplitude', tier: 'production', where: 'MURKA, Clash of Coins, Burny Games - 100+ dashboards specified and used' },
  { name: 'SQL', tier: 'production', where: 'MURKA and Clash of Coins - wrote own queries against the analytics warehouse' },
  { name: 'Tableau', tier: 'production', where: 'MURKA, Clash of Coins' },
  { name: 'Google Sheets / Excel', tier: 'production', where: 'Balance sheets and economy models on effectively every engagement' },
  { name: 'Sensor Tower', tier: 'production', where: 'Burny Games - market and competitive analysis' },
  { name: 'AppMagic', tier: 'production', where: 'Burny Games, and own Steam market research' },
  { name: 'Python', tier: 'personal', where: 'Own Steam review scraper feeding a market-analysis pipeline' },
  { name: 'VGInsight / SteamDB / Gamalytic', tier: 'personal', where: 'Own Steam market-analysis pipeline - 1,000+ titles profiled' },

  // AI tooling
  { name: 'Claude', tier: 'production', where: 'Burny Games - built team AI tooling (7× faster specs); own review analyser over ~400,000 reviews' },
  { name: 'ChatGPT', tier: 'production', where: 'Burny Games' },

  // Process and craft
  { name: 'Jira', tier: 'production', where: 'Clapperheads, Vireye, MURKA, Clash of Coins, Gore Games' },
  { name: 'Confluence', tier: 'production', where: 'Clapperheads, Vireye, MURKA, Clash of Coins' },
  { name: 'Asana', tier: 'production', where: 'Burny Games' },
  { name: 'BookStack', tier: 'production', where: 'Burny Games' },
  { name: 'Obsidian', tier: 'production', where: 'Clapperheads' },
  { name: 'Notion', tier: 'personal', where: 'Own indie projects' },
  { name: 'Miro', tier: 'production', where: 'Vireye, MURKA, Clash of Coins, Clapperheads, Burny Games' },
  { name: 'Figma', tier: 'production', where: 'MURKA, Vireye, Burny Games' },
  { name: 'Lucidchart / UML', tier: 'production', where: 'Clash of Coins, Vireye - systems and flow modelling' },
  { name: 'FL Studio / Logic Pro / Cubase / Studio One', tier: 'personal', where: 'Composed original music on own projects. Audio at Burny Games was directed, not authored.' },
];

/**
 * Genre and audience spread - the claim "casual through hardcore" is only worth
 * making if it is backed per project, which is what this table does.
 */
export const audienceSpread = [
  { project: 'Zoochosis', kind: 'Premium survival horror, PC/console', audience: 'Midcore-hardcore' },
  { project: 'D.E.S.P.A.', kind: 'First-person arena shooter, PC', audience: 'Midcore-hardcore' },
  { project: 'DECIMATED', kind: 'MMO survival shooter, PC/console', audience: 'Midcore' },
  { project: 'Clash of Coins', kind: 'Strategy-RPG, web', audience: 'Midcore' },
  { project: 'OuMua', kind: 'Action RPG / roguelike, mobile', audience: 'Midcore' },
  { project: 'Stellar Sports', kind: 'Action MOBA / sports, mobile', audience: 'Midcore' },
  { project: 'Android: Origins', kind: 'Roguelike platformer, PC', audience: 'Midcore' },
  { project: 'PixelBoom 3D', kind: 'Voxel FPS, mobile', audience: 'Midcore' },
  { project: 'Chicane', kind: 'Racing, PC', audience: 'Casual' },
  { project: 'Hamsta Party', kind: 'Social / action, mobile', audience: 'Casual' },
  { project: 'Sortica · Colorwood Sort · Colorwood Screw', kind: 'Casual puzzle, mobile', audience: 'Casual' },
  { project: 'MURKA slot portfolio', kind: 'Social casino, mobile', audience: 'Casual' },
];
