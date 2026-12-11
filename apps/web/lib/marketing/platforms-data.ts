export interface PlatformPageData {
  slug: string;
  name: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  accent: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  capabilities: Array<{ title: string; detail: string }>;
  workflow: Array<{ step: string; title: string; detail: string }>;
  relatedTool: { label: string; href: string };
  faqs: Array<{ q: string; a: string }>;
}

export const PLATFORM_PAGES: Record<string, PlatformPageData> = {
  x: {
    slug: "x",
    name: "X (Twitter)",
    shortLabel: "X Thread Scheduler",
    seoTitle: "X Thread Scheduler & Auto-Publisher",
    seoDescription:
      "Write, split, preview, and schedule X posts and multi-tweet threads alongside LinkedIn, Reddit, and newsletters from one SocioConnect workspace.",
    eyebrow: "Channels · X (Twitter)",
    headline: "Schedule X threads that read",
    accent: "like they were crafted natively.",
    description:
      "Turn a single idea into a tight X thread with automatic 280-character boundaries, media previews, and synchronized cross-posting to LinkedIn, Bluesky, and Threads — without losing your voice.",
    specs: [
      { label: "Standard limit", value: "280 chars / post" },
      { label: "Long-form / Premium", value: "Up to 25,000 chars" },
      { label: "Thread support", value: "Multi-tweet chained dispatch" },
      { label: "Media pipeline", value: "Direct-to-R2 images & video" },
      { label: "Agent safety", value: "Approval gate via MCP" },
    ],
    capabilities: [
      {
        title: "Automatic thread chaining",
        detail:
          "Compose long-form breakdowns once and dispatch cleanly chained replies with consistent numbering and hook pacing.",
      },
      {
        title: "Per-channel dialect adaptation",
        detail:
          "Keep punchy hooks on X while automatically expanding the exact same master draft into a LinkedIn essay or Reddit discussion.",
      },
      {
        title: "Idempotent retry protection",
        detail:
          "Transient X API hiccups never double-post your thread thanks to idempotency keys and per-destination dispatch logs.",
      },
      {
        title: "AI agent drafting with human sign-off",
        detail:
          "Let Claude, ChatGPT, or Cursor draft threads over MCP while requiring your explicit confirmation before anything goes live.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Draft or split your hook",
        detail: "Start with a raw outline or paste an essay. Split cleanly at sentence boundaries without breaking links.",
      },
      {
        step: "02",
        title: "Attach visuals & preview",
        detail: "Upload screenshots or clips directly to R2 and inspect exact tweet crops and character counts.",
      },
      {
        step: "03",
        title: "Schedule & cross-post",
        detail: "Queue for peak engagement windows and mirror adapted versions to LinkedIn, Threads, and Bluesky.",
      },
    ],
    relatedTool: { label: "Try the free X Thread Splitter", href: "/tools/thread-splitter" },
    faqs: [
      {
        q: "Does SocioConnect support multi-tweet threads on X?",
        a: "Yes. You can draft, preview, and schedule chained X threads while managing single posts and cross-channel variants in the same composer.",
      },
      {
        q: "Can I cross-post an X thread to LinkedIn or Bluesky automatically?",
        a: "Yes. Start from one master draft and customize the dialect per destination so X gets a tight thread while LinkedIn gets a readable single post.",
      },
      {
        q: "Will an AI agent ever publish to my X account without permission?",
        a: "No. Every MCP publish action requires an explicit publish intent preview and confirmation step.",
      },
    ],
  },
  linkedin: {
    slug: "linkedin",
    name: "LinkedIn",
    shortLabel: "LinkedIn Scheduler",
    seoTitle: "LinkedIn Scheduler for Founders, Teams & Pages",
    seoDescription:
      "Schedule LinkedIn personal profile and company page posts with clean formatting, first-fold hook previews, and omnichannel repurposing.",
    eyebrow: "Channels · LinkedIn",
    headline: "Publish LinkedIn posts with",
    accent: "editorial precision.",
    description:
      "Schedule founder updates, product launches, and company announcements to personal profiles and organization pages — with exact 'see more' fold previews and team approval workflows.",
    specs: [
      { label: "Post limit", value: "3,000 characters" },
      { label: "Fold preview", value: "~210 chars before 'See more'" },
      { label: "Destinations", value: "Personal profiles & Company pages" },
      { label: "Workspaces", value: "Role-based team approvals" },
      { label: "Media support", value: "Images, carousels & native video" },
    ],
    capabilities: [
      {
        title: "Personal & company page routing",
        detail:
          "Coordinate founder thought leadership alongside official company page announcements from one calendar.",
      },
      {
        title: "First-fold hook visibility",
        detail:
          "Verify your opening two lines before the LinkedIn truncation fold so readers actually click through.",
      },
      {
        title: "Workspace approvals for executives",
        detail:
          "Ghostwriters, DevRel teams, and AI agents prepare drafts in shared workspaces; principals approve with one click.",
      },
      {
        title: "Zero-effort repurposing",
        detail:
          "Turn a LinkedIn launch post into an X thread, Reddit community update, and Substack note in seconds.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Write once in the master editor",
        detail: "Craft your core narrative with structured spacing and clear takeaways.",
      },
      {
        step: "02",
        title: "Verify length and tone",
        detail: "Tune the LinkedIn variant separately from casual X or technical Reddit copy.",
      },
      {
        step: "03",
        title: "Queue on the unified calendar",
        detail: "Lock in weekday morning slots and track delivery telemetry from one dashboard.",
      },
    ],
    relatedTool: { label: "Check limits with Character Counter", href: "/tools/character-counter" },
    faqs: [
      {
        q: "Can I schedule to both my personal LinkedIn profile and a Company Page?",
        a: "Yes. Connect both destinations in SocioConnect and target either or both from a single post.",
      },
      {
        q: "How does SocioConnect handle LinkedIn token expiration?",
        a: "SocioConnect notifies you via dashboard alerts and optional webhooks before or when a platform token expires so you can reconnect cleanly.",
      },
      {
        q: "Can my team draft LinkedIn posts for me to review?",
        a: "Yes. Workspace roles and publish intents separate drafting from publishing.",
      },
    ],
  },
  reddit: {
    slug: "reddit",
    name: "Reddit",
    shortLabel: "Reddit Scheduler",
    seoTitle: "Reddit Scheduler & Multi-Subreddit Publisher",
    seoDescription:
      "Schedule Reddit posts across target subreddits with flair awareness, community-first formatting, and anti-spam cadence controls.",
    eyebrow: "Channels · Reddit",
    headline: "Schedule Reddit posts that",
    accent: "respect every subreddit.",
    description:
      "Reddit rewards genuine, tailored community posts and punishes lazy cross-posting. SocioConnect lets you adapt titles, markdown bodies, and timing per subreddit without tripping spam filters.",
    specs: [
      { label: "Title limit", value: "300 characters" },
      { label: "Body format", value: "Markdown text, links & media" },
      { label: "Targeting", value: "Per-subreddit titles & flairs" },
      { label: "Cadence control", value: "Staggered multi-sub queues" },
      { label: "Safety", value: "Manual approval & rate awareness" },
    ],
    capabilities: [
      {
        title: "Subreddit-specific voice adaptation",
        detail:
          "Rewrite promotional launch copy into technical breakdowns for r/webdev or transparent build logs for r/SideProject.",
      },
      {
        title: "Staggered dispatch scheduling",
        detail:
          "Space out submissions across timezones and communities so you can reply to early comments while threads are fresh.",
      },
      {
        title: "Markdown-native composer",
        detail:
          "Write clean headings, code blocks, and bullet lists that render cleanly on old and new Reddit.",
      },
      {
        title: "Community feed tracking",
        detail:
          "Keep community destinations organized per workspace alongside Discord and Telegram channels.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Pick the right communities",
        detail: "Validate subreddit rules, self-promo windows, and flair requirements before scheduling.",
      },
      {
        step: "02",
        title: "Customize title & markdown body",
        detail: "Tailor each subreddit variant so it reads like a native community contribution.",
      },
      {
        step: "03",
        title: "Dispatch at peak activity",
        detail: "Schedule when your target subreddit is most active and jump into comments right away.",
      },
    ],
    relatedTool: { label: "Run the Subreddit Fit Checker", href: "/tools/subreddit-checker" },
    faqs: [
      {
        q: "Can I customize the title for each subreddit?",
        a: "Yes. SocioConnect lets you override the title and body per destination so you never spam identical titles across communities.",
      },
      {
        q: "Does SocioConnect work with Reddit markdown?",
        a: "Yes. Markdown formatting including bold, lists, links, and code snippets is preserved cleanly.",
      },
      {
        q: "When is the best time to schedule Reddit posts?",
        a: "Most English-speaking tech and founder subreddits peak Tuesday through Thursday between 8:00 AM and 11:00 AM EST. Use our Best Time to Post tool for specific windows.",
      },
    ],
  },
  telegram: {
    slug: "telegram",
    name: "Telegram",
    shortLabel: "Telegram Bots",
    seoTitle: "Telegram Channel & Bot Scheduler",
    seoDescription:
      "Automate Telegram channel broadcasts and group announcements using connected bots, rich markdown, media attachments, and webhook triggers.",
    eyebrow: "Channels · Telegram",
    headline: "Automate Telegram channels",
    accent: "and broadcast bots.",
    description:
      "Deliver crisp updates, changelog drops, and media announcements to Telegram channels and groups right alongside your social feeds — powered by reliable bot orchestration.",
    specs: [
      { label: "Message limit", value: "4,096 chars (1,024 w/ media)" },
      { label: "Integration", value: "Official Telegram Bot API" },
      { label: "Destinations", value: "Public/private channels & groups" },
      { label: "Formatting", value: "Markdown & inline links" },
      { label: "Automation", value: "Schedules, webhooks & MCP" },
    ],
    capabilities: [
      {
        title: "Multi-channel bot routing",
        detail:
          "Connect your Telegram bot once and route announcements to release channels, VIP groups, or regional communities.",
      },
      {
        title: "Caption-aware media dispatch",
        detail:
          "Automatically respect Telegram's 1,024-character media caption limit versus 4,096-character text broadcasts.",
      },
      {
        title: "Paired Discord & community sync",
        detail:
          "Keep Telegram and Discord communities in sync from a single scheduled announcement.",
      },
      {
        title: "Webhook & CI/CD triggers",
        detail:
          "Trigger release notes or status broadcasts from your build pipeline using scoped API keys.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Connect your Telegram bot",
        detail: "Add your bot token in Connectors and select the channels or groups where the bot is an admin.",
      },
      {
        step: "02",
        title: "Compose with clean formatting",
        detail: "Draft rich announcements with links, media, and concise call-to-action lines.",
      },
      {
        step: "03",
        title: "Broadcast or schedule",
        detail: "Send immediately, schedule on the calendar, or trigger via API/MCP.",
      },
    ],
    relatedTool: { label: "Build tracked links with UTM Builder", href: "/tools/utm-builder" },
    faqs: [
      {
        q: "How do I connect a Telegram channel to SocioConnect?",
        a: "Create a bot via @BotFather, add it as an admin with post permissions to your channel, and connect it in the SocioConnect dashboard.",
      },
      {
        q: "Can I send images and videos through Telegram bots?",
        a: "Yes. Media uploaded to SocioConnect is dispatched natively with your formatted caption.",
      },
      {
        q: "Can one post go to both Telegram and X at the same time?",
        a: "Yes. Select both destinations in the composer and customize the copy for each room.",
      },
    ],
  },
  youtube: {
    slug: "youtube",
    name: "YouTube",
    shortLabel: "YouTube Shorts",
    seoTitle: "YouTube Shorts & Video Metadata Scheduler",
    seoDescription:
      "Upload, schedule, and cross-promote YouTube Shorts with direct-to-R2 media pipelines, title/description optimization, and simultaneous social blasts.",
    eyebrow: "Channels · YouTube",
    headline: "Ship YouTube Shorts and",
    accent: "promote them everywhere.",
    description:
      "Queue vertical Shorts with clean titles, tags, and descriptions — then automatically schedule companion teasers on X, LinkedIn, Reddit, and Telegram the moment your video goes live.",
    specs: [
      { label: "Aspect ratio", value: "9:16 vertical (1080×1920)" },
      { label: "Title limit", value: "100 characters" },
      { label: "Description limit", value: "5,000 characters" },
      { label: "Upload pipeline", value: "Direct-to-Cloudflare R2" },
      { label: "Cross-promo", value: "Synced X, LinkedIn & Discord blasts" },
    ],
    capabilities: [
      {
        title: "Direct-to-R2 video staging",
        detail:
          "Upload vertical clips fast without sluggish proxy servers, ready for scheduled YouTube publishing.",
      },
      {
        title: "Coordinated launch promotion",
        detail:
          "Pair every scheduled Short with companion announcements across X, LinkedIn, and community channels.",
      },
      {
        title: "Metadata & hashtag discipline",
        detail:
          "Validate 100-character titles and clean descriptions with UTM-tracked links in one pass.",
      },
      {
        title: "Dispatch status visibility",
        detail:
          "Track upload and publish completion per destination with clear error reporting if quotas or tokens need attention.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Stage your vertical clip",
        detail: "Upload 9:16 video assets directly to R2 and attach your thumbnail or cover notes.",
      },
      {
        step: "02",
        title: "Write title & companion posts",
        detail: "Optimize the YouTube title and adapt short teaser copy for X and Telegram.",
      },
      {
        step: "03",
        title: "Publish on schedule",
        detail: "Release your Short and fire synchronized launch announcements automatically.",
      },
    ],
    relatedTool: { label: "Prep covers with Social Image Resizer", href: "/tools/image-resizer" },
    faqs: [
      {
        q: "What dimensions work best for YouTube Shorts?",
        a: "1080×1920 pixels (9:16 aspect ratio) in MP4 or MOV format.",
      },
      {
        q: "Can SocioConnect announce my new YouTube video on other platforms?",
        a: "Yes. Schedule companion posts to X, LinkedIn, Reddit, Discord, and Telegram in the same workflow.",
      },
      {
        q: "Does SocioConnect store my YouTube password?",
        a: "Never. SocioConnect uses official Google/YouTube OAuth 2.0 tokens that you can revoke anytime.",
      },
    ],
  },
  newsletters: {
    slug: "newsletters",
    name: "Substack & Medium",
    shortLabel: "Substack & Medium",
    seoTitle: "Substack, Medium & Long-Form Newsletter Distribution",
    seoDescription:
      "Turn long-form Substack issues and Medium articles into native social threads, LinkedIn takeaways, and community posts in one workflow.",
    eyebrow: "Channels · Newsletters & Long-Form",
    headline: "Turn every essay into",
    accent: "an omnichannel launch.",
    description:
      "Writing a great Substack issue or Medium post takes hours. Distributing it shouldn't. Orchestrate long-form publishing alongside native teasers across X, LinkedIn, Reddit, and Telegram.",
    specs: [
      { label: "Channels", value: "Substack, Medium, Ghost & Dev.to" },
      { label: "Repurposing", value: "1 essay → threads, posts & notes" },
      { label: "Tracking", value: "Built-in UTM attribution links" },
      { label: "Formatting", value: "Markdown & canonical URL aware" },
      { label: "Automation", value: "RSS & webhook workflows" },
    ],
    capabilities: [
      {
        title: "Essay-to-thread distribution",
        detail:
          "Extract the strongest insights from your newsletter and schedule a multi-day drip across X and LinkedIn.",
      },
      {
        title: "Canonical-safe cross-posting",
        detail:
          "Keep SEO equity pointed at your primary blog or newsletter when syndicating across developer and publishing networks.",
      },
      {
        title: "RSS & webhook automation",
        detail:
          "Trigger draft creation automatically whenever a new issue publishes so your promotion queue stays full.",
      },
      {
        title: "Community launch packs",
        detail:
          "Prepare tailored summaries for Telegram, Discord, and relevant subreddits without sounding like a link dump.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Import or paste your issue",
        detail: "Bring your newsletter draft or published URL into the SocioConnect workspace.",
      },
      {
        step: "02",
        title: "Fork into channel dialects",
        detail: "Generate an X summary thread, a LinkedIn takeaway post, and a community discussion starter.",
      },
      {
        step: "03",
        title: "Schedule a 7-day launch arc",
        detail: "Spread teasers across launch day and follow-up days to maximize readership.",
      },
    ],
    relatedTool: { label: "Plan slots with Best Time to Post", href: "/tools/best-time-to-post" },
    faqs: [
      {
        q: "Can SocioConnect help promote my Substack newsletter on X and LinkedIn?",
        a: "Yes. Draft or import your issue and schedule native promotional threads and takeaways across all your connected channels.",
      },
      {
        q: "Does cross-posting to Medium hurt my SEO?",
        a: "Not when you set the canonical URL back to your original domain. SocioConnect encourages canonical-first syndication workflows.",
      },
      {
        q: "Can I automate drafts when a new newsletter publishes?",
        a: "Yes. Use RSS or webhook triggers to stage promotion drafts for your approval.",
      },
    ],
  },
};

export const PLATFORM_SLUGS = Object.keys(PLATFORM_PAGES);
