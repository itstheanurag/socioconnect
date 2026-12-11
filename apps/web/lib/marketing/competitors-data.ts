export interface ComparisonRow {
  feature: string;
  socioconnect: string;
  competitor: string;
}

export interface CompetitorData {
  slug: string;
  name: string;
  tagline: string;
  bestKnownFor: string;
  summary: string;
  whySwitch: Array<{ title: string; detail: string }>;
  comparisonRows: ComparisonRow[];
  chooseCompetitorWhen: string[];
  chooseSocioConnectWhen: string[];
  hasComparePage: boolean;
  hasAlternativePage: boolean;
}

export const COMPETITORS: Record<string, CompetitorData> = {
  buffer: {
    slug: "buffer",
    name: "Buffer",
    tagline: "Beyond basic per-channel queues — built for 40+ networks, communities, and AI agents.",
    bestKnownFor: "Simple per-channel social scheduling for solo creators and small businesses.",
    summary:
      "Buffer is a solid starter queue for mainstream social networks, but per-channel pricing scales fast and community destinations like Reddit, Telegram, Discord, and MCP agent workflows are missing or limited.",
    whySwitch: [
      {
        title: "40+ channels including communities & newsletters",
        detail:
          "Publish natively to X, LinkedIn, Reddit, Telegram, Discord, YouTube Shorts, Substack, and Medium instead of stopping at mainstream feeds.",
      },
      {
        title: "Native MCP server for ChatGPT, Claude & Cursor",
        detail:
          "Draft and schedule directly from AI agents with OAuth 2.1 + PKCE and mandatory human-in-the-loop confirmation.",
      },
      {
        title: "One master draft, adapted per room",
        detail:
          "Write once and tailor dialects for each destination instead of copy-pasting the same generic caption across networks.",
      },
    ],
    comparisonRows: [
      { feature: "Supported channel breadth", socioconnect: "40+ social, community & newsletter channels", competitor: "Core social networks (~10)" },
      { feature: "Reddit, Telegram & Discord bots", socioconnect: "Native first-class support", competitor: "Limited / not supported" },
      { feature: "Remote MCP server & AI agents", socioconnect: "OAuth 2.1 + PKCE + approval gate", competitor: "No native remote MCP" },
      { feature: "Per-platform dialect composer", socioconnect: "Built-in master draft forking", competitor: "Basic per-channel edits" },
      { feature: "Developer webhooks & scoped API keys", socioconnect: "Scoped keys, rate limits & webhooks", competitor: "Limited public API access" },
      { feature: "Media upload pipeline", socioconnect: "Direct-to-Cloudflare R2", competitor: "Standard upload queue" },
    ],
    chooseCompetitorWhen: [
      "You only post to 2–3 mainstream networks and want the simplest possible calendar.",
      "You do not need Reddit, Telegram, Discord, newsletters, or AI agent workflows.",
    ],
    chooseSocioConnectWhen: [
      "You distribute across social, developer communities, bots, and newsletters.",
      "You want ChatGPT, Claude, or Cursor to draft posts with strict human approval.",
      "You want scoped API keys, idempotent publish intents, and webhook telemetry.",
    ],
    hasComparePage: true,
    hasAlternativePage: true,
  },
  hootsuite: {
    slug: "hootsuite",
    name: "Hootsuite",
    tagline: "Modern omnichannel orchestration without legacy enterprise bloat or steep seat taxes.",
    bestKnownFor: "Enterprise social media management suites with legacy inbox and listening add-ons.",
    summary:
      "Hootsuite was built for 2010s enterprise social teams. Modern founders, DevRel teams, and lean marketing squads switch to SocioConnect for a faster obsidian workspace, community/bot support, and native AI agent safety.",
    whySwitch: [
      {
        title: "Zero legacy UI clutter",
        detail:
          "Replace crowded multi-column streams with a fast, focused composer and unified broadcast calendar.",
      },
      {
        title: "Built for modern distribution channels",
        detail:
          "Reach technical and niche audiences on Reddit, Telegram, Discord, Substack, and Medium alongside X and LinkedIn.",
      },
      {
        title: "Agent-ready from day one",
        detail:
          "Connect remote MCP clients and CI/CD webhooks with granular scopes instead of fighting heavyweight enterprise APIs.",
      },
    ],
    comparisonRows: [
      { feature: "Pricing & team scaling", socioconnect: "Lean workspace-scoped plans", competitor: "High per-seat enterprise pricing" },
      { feature: "Community & bot publishing", socioconnect: "Reddit, Telegram, Discord native", competitor: "Focused on legacy social feeds" },
      { feature: "Remote MCP & OAuth 2.1", socioconnect: "Built-in with human confirmation", competitor: "Not available" },
      { feature: "Onboarding speed", socioconnect: "Connect & publish in minutes", competitor: "Complex enterprise setup" },
      { feature: "Per-destination error & retry logs", socioconnect: "Idempotent dispatch telemetry", competitor: "Basic queue failure notices" },
    ],
    chooseCompetitorWhen: [
      "You run a large enterprise call-center style social support inbox with legacy compliance contracts.",
      "You require bundled social listening add-ons inside a single enterprise vendor.",
    ],
    chooseSocioConnectWhen: [
      "You want high-velocity publishing across social, communities, and newsletters.",
      "You value clean developer ergonomics, MCP integration, and predictable pricing.",
    ],
    hasComparePage: true,
    hasAlternativePage: true,
  },
  typefully: {
    slug: "typefully",
    name: "Typefully",
    tagline: "Great X threads plus full omnichannel reach across Reddit, Telegram, YouTube & newsletters.",
    bestKnownFor: "Minimalist X/Twitter thread writing and scheduling for solo writers.",
    summary:
      "Typefully shines as an X-first thread editor, but creators outgrow it once they need to publish across Reddit, Telegram, Discord, YouTube Shorts, and newsletters — or automate drafts via MCP and webhooks.",
    whySwitch: [
      {
        title: "True omnichannel beyond X & LinkedIn",
        detail:
          "Keep clean thread writing while simultaneously adapting drafts for Reddit, Telegram bots, YouTube Shorts, and Substack.",
      },
      {
        title: "Full developer & MCP control plane",
        detail:
          "Drive drafts from Claude, ChatGPT, or custom scripts using scoped API keys, webhooks, and publish intents.",
      },
      {
        title: "Workspace RBAC & team approvals",
        detail:
          "Manage multiple brands, workspaces, and approval gates cleanly as your team grows.",
      },
    ],
    comparisonRows: [
      { feature: "X thread scheduling", socioconnect: "Chained threads + splitter tool", competitor: "Strong X-first thread editor" },
      { feature: "Channel coverage", socioconnect: "40+ social, community & newsletter channels", competitor: "X, LinkedIn, Threads, Bluesky, Mastodon" },
      { feature: "Reddit, Telegram & YouTube Shorts", socioconnect: "Native support", competitor: "Not supported" },
      { feature: "Remote MCP server", socioconnect: "OAuth 2.1 + PKCE + preview gate", competitor: "No native remote MCP" },
      { feature: "Direct-to-R2 media & webhooks", socioconnect: "Built-in", competitor: "Limited API webhooks" },
    ],
    chooseCompetitorWhen: [
      "You write almost exclusively for X and want a dedicated distraction-free thread pad.",
    ],
    chooseSocioConnectWhen: [
      "Your audience lives across X, LinkedIn, Reddit, Telegram, YouTube, and newsletters.",
      "You want AI agents and automated pipelines integrated safely into your publishing flow.",
    ],
    hasComparePage: true,
    hasAlternativePage: true,
  },
  later: {
    slug: "later",
    name: "Later",
    tagline: "Built for writers, founders, and multi-format teams — not just visual Instagram grids.",
    bestKnownFor: "Visual Instagram grid planning and link-in-bio tools for lifestyle brands.",
    summary:
      "Later is tailored around visual Instagram calendars. If your growth engine relies on X threads, LinkedIn essays, Reddit communities, YouTube Shorts, Telegram, and developer channels, SocioConnect fits far better.",
    whySwitch: [
      {
        title: "Text, thread, video & community native",
        detail:
          "First-class formatting for long-form LinkedIn, threaded X posts, Markdown Reddit posts, and vertical YouTube Shorts.",
      },
      {
        title: "Direct-to-R2 fast media uploads",
        detail:
          "Stage high-res visuals and short-form video clips without slow media library bottlenecks.",
      },
      {
        title: "Programmatic & AI-native workflows",
        detail:
          "Connect MCP agents, RSS feeds, and signed webhooks for modern automated distribution.",
      },
    ],
    comparisonRows: [
      { feature: "Primary focus", socioconnect: "Omnichannel text, video & communities", competitor: "Visual Instagram & TikTok grids" },
      { feature: "X threads & Reddit markdown", socioconnect: "First-class support", competitor: "Limited / not supported" },
      { feature: "Telegram, Discord & newsletters", socioconnect: "Native orchestration", competitor: "Not supported" },
      { feature: "MCP & scoped API access", socioconnect: "Full OAuth 2.1 MCP + REST API", competitor: "Not developer-focused" },
    ],
    chooseCompetitorWhen: [
      "Instagram visual grid curation and influencer link-in-bio pages are 90% of your workflow.",
    ],
    chooseSocioConnectWhen: [
      "You publish across B2B, creator, developer, and community networks simultaneously.",
    ],
    hasComparePage: true,
    hasAlternativePage: false,
  },
  "sprout-social": {
    slug: "sprout-social",
    name: "Sprout Social",
    tagline: "Enterprise-grade publishing reliability without $200+/seat annual contracts.",
    bestKnownFor: "High-ticket enterprise social CRM, listening, and agency reporting.",
    summary:
      "Sprout Social commands steep per-seat enterprise pricing geared toward large corporate marketing departments. SocioConnect delivers rock-solid idempotent publishing, workspace isolation, and AI agent security at a fraction of the overhead.",
    whySwitch: [
      {
        title: "Predictable workspace economics",
        detail:
          "Scale workspaces and collaborators without paying enterprise CRM seat fees for every writer or founder.",
      },
      {
        title: "Developer & community coverage",
        detail:
          "Reach high-intent audiences on Reddit, Telegram, Discord, and newsletters that enterprise suites ignore.",
      },
      {
        title: "Human-in-the-loop AI governance",
        detail:
          "Give AI assistants scoped drafting permissions while enforcing explicit human publish confirmations.",
      },
    ],
    comparisonRows: [
      { feature: "Target team", socioconnect: "Founders, creators, DevRel & modern teams", competitor: "Large enterprise marketing & CRM orgs" },
      { feature: "Community & newsletter channels", socioconnect: "40+ destinations", competitor: "Mainstream enterprise social only" },
      { feature: "AI agent MCP protocol", socioconnect: "Native remote MCP + OAuth 2.1", competitor: "Closed proprietary AI add-ons" },
      { feature: "Idempotent dispatch & webhooks", socioconnect: "Built-in developer primitives", competitor: "Enterprise tier gated" },
    ],
    chooseCompetitorWhen: [
      "You need a full enterprise social CRM tied into Salesforce/Zendesk with dedicated account reps.",
    ],
    chooseSocioConnectWhen: [
      "You want fast, reliable omnichannel publishing, community reach, and AI-native workflows without enterprise pricing.",
    ],
    hasComparePage: true,
    hasAlternativePage: false,
  },
  metricool: {
    slug: "metricool",
    name: "Metricool",
    tagline: "Purpose-built for multi-dialect publishing, communities, and agent automation.",
    bestKnownFor: "Social analytics dashboards and ad-spend tracking bundled with basic scheduling.",
    summary:
      "Metricool combines paid ad metrics with a general scheduler. SocioConnect focuses deeply on the publishing craft: adapting one master draft into native formats across 40+ social, community, and newsletter channels with MCP support.",
    whySwitch: [
      {
        title: "Cleaner editorial & dialect workflow",
        detail:
          "Craft genuinely native posts per platform instead of forcing one caption across incompatible formats.",
      },
      {
        title: "Community & bot orchestration",
        detail:
          "Publish to Reddit, Telegram bots, Discord, and newsletter ecosystems directly from the same calendar.",
      },
      {
        title: "Modern API & MCP architecture",
        detail:
          "Integrate with ChatGPT, Claude, Cursor, and custom scripts using OAuth 2.1, scoped keys, and webhooks.",
      },
    ],
    comparisonRows: [
      { feature: "Core strength", socioconnect: "Omnichannel publishing & AI orchestration", competitor: "Ad analytics & general reporting" },
      { feature: "Reddit, Telegram & Discord", socioconnect: "Native destinations", competitor: "Not supported" },
      { feature: "Remote MCP server", socioconnect: "Built-in with approval gates", competitor: "Not available" },
      { feature: "Per-platform dialect editing", socioconnect: "First-class master draft forking", competitor: "Standard multi-post composer" },
    ],
    chooseCompetitorWhen: [
      "Your top priority is combining Google/Meta Ads reporting with basic social scheduling in one PDF report.",
    ],
    chooseSocioConnectWhen: [
      "Your top priority is high-craft organic distribution across social, communities, and AI-assisted workflows.",
    ],
    hasComparePage: true,
    hasAlternativePage: false,
  },
  hypefury: {
    slug: "hypefury",
    name: "Hypefury",
    tagline: "Authentic omnichannel growth without spammy auto-DM gimmicks.",
    bestKnownFor: "X/Twitter growth hacks, auto-plugs, and engagement automation.",
    summary:
      "Hypefury focuses on X-centric engagement loops. Creators and founders switch to SocioConnect when they want sustainable, high-trust distribution across X, LinkedIn, Reddit, YouTube Shorts, Telegram, and newsletters.",
    whySwitch: [
      {
        title: "Built for brand trust, not spammy loops",
        detail:
          "Every dispatch respects platform limits, human approval gates, and native formatting.",
      },
      {
        title: "Expand beyond X effortlessly",
        detail:
          "Turn one strong idea into an X thread, a LinkedIn post, a Reddit breakdown, and a Telegram update.",
      },
      {
        title: "AI agents with guardrails",
        detail:
          "Draft with Claude or ChatGPT over MCP without ever risking unauthorized automated posts.",
      },
    ],
    comparisonRows: [
      { feature: "Channel strategy", socioconnect: "40+ omnichannel destinations", competitor: "Primarily X/Twitter growth tools" },
      { feature: "Community & newsletter reach", socioconnect: "Reddit, Telegram, Discord, Substack", competitor: "Not supported" },
      { feature: "Remote MCP & API webhooks", socioconnect: "Full developer control plane", competitor: "Limited automation hooks" },
      { feature: "Team workspaces & RBAC", socioconnect: "Multi-member workspaces & approvals", competitor: "Solo creator focus" },
    ],
    chooseCompetitorWhen: [
      "You only care about X auto-plugs and Gumroad-style auto-reply sales funnels.",
    ],
    chooseSocioConnectWhen: [
      "You are building a durable multi-channel brand across social, communities, and newsletters.",
    ],
    hasComparePage: false,
    hasAlternativePage: true,
  },
  publer: {
    slug: "publer",
    name: "Publer",
    tagline: "A sharper, developer-ready omnichannel workspace with native MCP and community support.",
    bestKnownFor: "Budget-friendly multi-network social scheduling for freelancers and agencies.",
    summary:
      "Publer covers standard social scheduling well, but teams outgrow it when they need modern developer primitives, Reddit/Discord/newsletter workflows, and safe OAuth 2.1 MCP connections for AI assistants.",
    whySwitch: [
      {
        title: "Purpose-built for AI & developer workflows",
        detail:
          "Connect ChatGPT, Claude, Cursor, and CI/CD pipelines with scoped API keys, idempotency, and webhooks.",
      },
      {
        title: "Deep community & newsletter coverage",
        detail:
          "Go beyond standard social networks with first-class Reddit, Telegram bot, Discord, and newsletter workflows.",
      },
      {
        title: "Editorial calm, zero clutter",
        detail:
          "Work inside an obsidian command center designed for high-signal writing and clean previews.",
      },
    ],
    comparisonRows: [
      { feature: "AI agent MCP support", socioconnect: "Native remote MCP + OAuth 2.1", competitor: "Not available" },
      { feature: "Community & newsletter reach", socioconnect: "Reddit, Telegram, Discord, Substack", competitor: "Standard social & Google Business" },
      { feature: "Publish safety model", socioconnect: "Draft → intent → preview → confirm", competitor: "Standard queue scheduling" },
      { feature: "Direct-to-R2 media pipeline", socioconnect: "Built-in presigned uploads", competitor: "Standard media library" },
    ],
    chooseCompetitorWhen: [
      "You manage local brick-and-mortar clients focused on Google Business Profile and Pinterest.",
    ],
    chooseSocioConnectWhen: [
      "You want a fast, modern omnichannel engine for SaaS, creators, DevRel, and AI-assisted teams.",
    ],
    hasComparePage: false,
    hasAlternativePage: true,
  },
};

export const COMPARE_SLUGS = Object.values(COMPETITORS)
  .filter((c) => c.hasComparePage)
  .map((c) => c.slug);

export const ALTERNATIVE_SLUGS = Object.values(COMPETITORS)
  .filter((c) => c.hasAlternativePage)
  .map((c) => c.slug);
