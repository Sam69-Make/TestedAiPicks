const SITE_CONFIG = {
  brandName: "TestedAIPicks",
  baseUrl: "https://testedaipicks.pages.dev",
  defaultTitle: "TestedAIPicks — Task-Based Tested AI Tools, Free Limits & Real Benchmarks",
  defaultDescription:
    "Pick your task and get tested AI solutions. Compare free vs paid AI tools, real accuracy tests, AI agents, and alternatives for video editing, coding, product photos, and Excel."
};

const TASKS = [
  {
    id: "all",
    label: "All Tasks",
    title: "TestedAIPicks — Tested AI Solutions By Task, Free Limits & Alternatives",
    description:
      "Browse tested AI tools by task, compare free vs paid plans, check accuracy notes, and find backup alternatives.",
    summary:
      "Showing tested picks across Video Editing, Website Coding, Product Photography, and Excel Automation."
  },
  {
    id: "video-editing",
    label: "Video Editing",
    title: "Best AI for Video Editing (Tested) — Free Limits & Alternatives | TestedAIPicks",
    description:
      "Tested AI video editing tools for captions, cuts, and social clips. See free tier limits, where tools fail, and backup alternatives.",
    summary:
      "Task focus: Short-form cuts, auto-captions, and clean exports without hitting unexpected paywalls."
  },
  {
    id: "website-coding",
    label: "Website Coding",
    title: "Best AI for Coding Websites (Tested) — Free Tiers & Workflows | TestedAIPicks",
    description:
      "Tested AI coding assistants and site builders for HTML, CSS, JavaScript, and static web apps. Compare free limits and alternatives.",
    summary:
      "Task focus: Building clean HTML/CSS/JS pages, debugging scripts, and fast static deployments."
  },
  {
    id: "product-photography",
    label: "Product Photography",
    title: "Best AI Tools for Product Photography (Tested) — Clean Backgrounds & Mockups | TestedAIPicks",
    description:
      "Tested AI tools for product photography, background cleanup, and clean scenes for online stores. Check free quotas and alternatives.",
    summary:
      "Task focus: Clean product cutouts, realistic lighting/scenes, and keeping product details consistent."
  },
  {
    id: "excel-automation",
    label: "Excel Automation",
    title: "Best AI & AI Agents for Excel Automation (Tested) — Formulas & Cleanup | TestedAIPicks",
    description:
      "Tested AI tools and agents for Excel and spreadsheet automation, formulas, cleaning messy data, and reporting.",
    summary:
      "Task focus: Generating formulas, cleaning data tables, and automating repetitive spreadsheet steps."
  }
];

const TESTED_TOOLS = [
  {
    id: "capcut-web",
    name: "CapCut",
    taskId: "video-editing",
    taskLabel: "Video Editing",
    verdictBadge: "Best for Fast Social Cuts",
    badgeType: "pass",
    hasFreeTier: true,
    isAgent: false,
    freeLimit: "Free tier available; many Pro effects/exports are paid/pro-gated.",
    passNote: "Fast auto-captions, templates, and social aspect ratios.",
    failNote: "Pro features frequently lock behind paid plans mid-edit.",
    alternativeId: "davinci-resolve",
    alternativeName: "DaVinci Resolve (Free)",
    lastTested: "Dec 2026",
    keywords: ["best ai for video editing", "free video editor", "captions", "reels", "shorts"]
  },
  {
    id: "davinci-resolve",
    name: "DaVinci Resolve",
    taskId: "video-editing",
    taskLabel: "Video Editing",
    verdictBadge: "Best Free Backup (No Watermark)",
    badgeType: "pass",
    hasFreeTier: true,
    isAgent: false,
    freeLimit: "Generous free desktop version with no watermark on standard exports.",
    passNote: "Rock-solid timeline control, color, and audio without subscription lock-in.",
    failNote: "Steeper learning curve and higher PC hardware needs than browser tools.",
    alternativeId: "capcut-web",
    alternativeName: "CapCut",
    lastTested: "Dec 2026",
    keywords: ["free video editing software", "no watermark", "video alternative"]
  },
  {
    id: "gemini-code",
    name: "Gemini (Code & Web)",
    taskId: "website-coding",
    taskLabel: "Website Coding",
    verdictBadge: "Top Pick for Static Web & UI",
    badgeType: "pass",
    hasFreeTier: true,
    isAgent: true,
    freeLimit: "Free tier available with usage limits; higher limits on paid plans.",
    passNote: "Strong at structuring HTML/CSS/JS layouts, SEO tags, and iterative fixes.",
    failNote: "Large multi-file edits can drift if you do not review diffs carefully.",
    alternativeId: "vscode-copilot",
    alternativeName: "VS Code + AI Assistant",
    lastTested: "Dec 2026",
    keywords: ["best ai for coding websites", "html css js ai", "website development"]
  },
  {
    id: "vscode-copilot",
    name: "VS Code + AI Assistant",
    taskId: "website-coding",
    taskLabel: "Website Coding",
    verdictBadge: "Best for Local File Editing",
    badgeType: "pass",
    hasFreeTier: true,
    isAgent: true,
    freeLimit: "Free editor; AI tiers vary between free quotas and paid plans.",
    passNote: "Direct edits inside your project folder with instant local preview.",
    failNote: "Requires local setup and basic comfort with code files.",
    alternativeId: "gemini-code",
    alternativeName: "Gemini (Code & Web)",
    lastTested: "Dec 2026",
    keywords: ["ai coding assistant", "website coding", "frontend"]
  },
  {
    id: "photoroom",
    name: "PhotoRoom",
    taskId: "product-photography",
    taskLabel: "Product Photography",
    verdictBadge: "Best for Product Cutouts",
    badgeType: "pass",
    hasFreeTier: true,
    isAgent: false,
    freeLimit: "Free tier with basic exports/watermarks or limits; Pro unlocks batch & HD.",
    passNote: "Clean background removal and product staging for e-commerce listings.",
    failNote: "Complex straps, thin edges, or patterned backgrounds may need touch-ups.",
    alternativeId: "canva-bg",
    alternativeName: "Canva (Product Mockups)",
    lastTested: "Dec 2026",
    keywords: ["ai tools for product photography", "product background", "ecommerce photos"]
  },
  {
    id: "canva-bg",
    name: "Canva (Product Mockups)",
    taskId: "product-photography",
    taskLabel: "Product Photography",
    verdictBadge: "Best for Quick Promo Layouts",
    badgeType: "warn",
    hasFreeTier: true,
    isAgent: false,
    freeLimit: "Free plan available; some AI background/magic tools require paid plan.",
    passNote: "Easy text overlays, banners, and listing layouts in one place.",
    failNote: "Fine product details can look slightly generic if over-stylized.",
    alternativeId: "photoroom",
    alternativeName: "PhotoRoom",
    lastTested: "Dec 2026",
    keywords: ["product photography", "banner maker", "free ai tools for business"]
  },
  {
    id: "excel-copilot-formulas",
    name: "AI Spreadsheet Formula & Cleanup Workflow",
    taskId: "excel-automation",
    taskLabel: "Excel Automation",
    verdictBadge: "Best AI Agent / Workflow Pick",
    badgeType: "pass",
    hasFreeTier: true,
    isAgent: true,
    freeLimit: "Can be run using free chat tiers + standard Excel/Google Sheets formulas.",
    passNote: "Generates XLOOKUP/INDEX-MATCH, cleans text, and spots formula errors fast.",
    failNote: "Always verify formulas on sample rows before applying to big sheets.",
    alternativeId: "sheets-apps-script",
    alternativeName: "Google Sheets + AI Script",
    lastTested: "Dec 2026",
    keywords: ["ai agent for excel automation", "excel formulas ai", "data cleaning"]
  },
  {
    id: "sheets-apps-script",
    name: "Google Sheets + AI Script",
    taskId: "excel-automation",
    taskLabel: "Excel Automation",
    verdictBadge: "Best for Repeatable Automation",
    badgeType: "warn",
    hasFreeTier: true,
    isAgent: true,
    freeLimit: "Free Google account + script runtime quotas apply.",
    passNote: "Automates recurring formatting, summaries, and sheet updates once tested.",
    failNote: "Script errors need quick testing on a duplicate sheet first.",
    alternativeId: "excel-copilot-formulas",
    alternativeName: "AI Spreadsheet Formula & Cleanup Workflow",
    lastTested: "Dec 2026",
    keywords: ["excel automation", "spreadsheet ai", "free ai tools for business"]
  }
];

const KEYWORD_HUBS = [
  {
    title: "Best Free AI Tools for Business",
    query: "free ai tools for business",
    taskId: "all",
    desc: "Practical picks that help small teams and solo builders save time without heavy software bills."
  },
  {
    title: "AI Tools for Product Photography",
    query: "product photography",
    taskId: "product-photography",
    desc: "Clean up product images, test backgrounds, and avoid visual distortion on key details."
  },
  {
    title: "Best AI for Coding Websites",
    query: "coding websites",
    taskId: "website-coding",
    desc: "Build fast HTML/CSS/JS pages, fix bugs, and keep code clean and maintainable."
  },
  {
    title: "AI Agent for Excel Automation",
    query: "excel automation",
    taskId: "excel-automation",
    desc: "Automate repetitive spreadsheet formulas, cleanup tasks, and reporting workflows."
  }
];

const FAQS = [
  {
    q: "Why does TestedAIPicks organize tools by task instead of a huge directory?",
    a: "People search for a specific job—like cleaning product photos or automating Excel—not 500 random tools. Task-based tested picks help you choose faster with clear trade-offs."
  },
  {
    q: "How should I check if a 'free' AI tool fits my workflow?",
    a: "Check the free limit note on each card, test one real sample file or prompt, and check whether exports, credits, or team features hit a paywall."
  },
  {
    q: "Why include a 'Watch Out (Fail)' note and an alternative on every tool?",
    a: "Every AI tool has weak spots—such as credit caps, layout drift, or edge-case errors. Having a tested alternative saves time when a tool falls short."
  }
];