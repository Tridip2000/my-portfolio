// ─────────────────────────────────────────────────────────────
//  EDIT YOUR DETAILS HERE. Every piece of text on the site
//  comes from this file.  Items marked TODO need your input.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Tridip Maharana",
  role: "Tech Lead", // TODO: put your exact job title
  company: "Evatril",
  years: 3,
  age: 26,
  github: "https://github.com/Tridip2000",
  linkedin: "", // TODO: e.g. "https://www.linkedin.com/in/your-id"
  email: "tridipmaharana123@gmail.com",
  phone: "+918144929119",
  phoneDisplay: "+91 81449 29119",
  resume: "", // TODO: put resume.pdf in /public and set "/resume.pdf"
};

export const siteUrl = "https://my-portfolio-xi-sage-53.vercel.app";

export const hero = {
  lines: ["I build systems", "that hold up,", "and lead the team", "that ships them."],
  intro:
    "Full-stack engineer and tech lead at Evatril. I build web apps in React and Next.js, mobile apps in React Native and Expo, and the Node.js and FastAPI services behind them.",
  stack: ["React", "Next.js", "React Native CLI", "Expo", "Node.js", "FastAPI", "PostgreSQL", "AWS"],
};

export const about = {
  paragraphs: [
    "I have spent three years at Evatril, a product company, and today I lead engineering delivery there. I'm 26, and most of what I know about building software I learned by shipping it to real users.",
    "My days are split between hands-on work (database design, queues, deployments, performance) and making sure every person on the team knows what they own and finishes it.",
    "If I do something twice, I look for a way to automate it. Right now I'm working through the foundations of machine learning, so I understand the models I connect to products.",
  ],
  facts: [
    ["Role", `${profile.role}, ${profile.company}`],
    ["Experience", `${profile.years} years in a product company`],
    ["Works with", "Node.js, Python, FastAPI, PostgreSQL, Redis"],
    ["Ships on", "AWS (EC2, S3, RDS) and Docker"],
    ["Builds", "Next.js sites, React Native and Expo apps"],
    ["Learning", "Machine learning foundations"],
  ] as [string, string][],
};

export const leadership = {
  title: "Leading a team, not only a codebase",
  principles: [
    {
      title: "One owner, one outcome",
      text: "Every person starts the day knowing exactly what they own, whether that is a database, a queue, an admin panel or a mobile screen.",
    },
    {
      title: "A written report every day",
      text: "At the end of the day each person reports what is finished, not what is in progress. It keeps delivery honest and easy to review.",
    },
    {
      title: "Done means tested",
      text: "Work is complete only after it has been tested properly: in the admin dashboard, on web, on device, and against production behaviour.",
    },
    {
      title: "Automate repeat work",
      text: "Deploys, migrations, environments and checks should run from a script, so the team spends its time on the product.",
    },
  ],
  areas: [
    { name: "Data and environments", items: ["PostgreSQL staging", "Migrations", "Production parity"] },
    { name: "Background jobs and AI", items: ["Redis and BullMQ", "Python and Dramatiq", "LLM integration"] },
    { name: "Web and admin", items: ["Invitation panel", "OAuth and guest import", "Theme management"] },
    { name: "Mobile", items: ["Cart and checkout screens", "Scroll-aware navigation", "Video and media"] },
    { name: "Quality", items: ["Test passes per feature", "Data checks across occasions"] },
  ],
};

export const skills = [
  {
    group: "Web",
    items: [
      ["React", "Reusable components, shared state and accessible forms."],
      ["Next.js", "Server rendering, static export and search-friendly pages."],
      ["Interface and motion", "Type, colour and animation that work on every screen size."],
    ],
  },
  {
    group: "Mobile",
    items: [
      ["React Native CLI", "Full control of the iOS and Android projects and their native modules."],
      ["Expo", "Fast iteration on real devices, with less native setup to maintain."],
      ["App architecture", "Navigation, Redux Toolkit for state, and smooth Reanimated motion."],
    ],
  },
  {
    group: "Backend",
    items: [
      ["Node.js", "APIs, authentication with OAuth, background workers with BullMQ."],
      ["Python and FastAPI", "Async APIs with SQLAlchemy and Pydantic, plus Dramatiq workers."],
    ],
  },
  {
    group: "AI and machine learning",
    items: [
      ["LLM integration", "Function calling, chat history and one prompt per use case."],
      ["Machine learning (foundations)", "Regression, gradient descent, train and test splits, error metrics."],
    ],
  },
  {
    group: "Databases",
    items: [
      ["PostgreSQL", "Schema design, separate staging databases, safe migrations."],
      ["MySQL", "Relational modelling, indexing and query tuning."],
      ["Redis", "Caching hot reads and powering job queues."],
    ],
  },
  {
    group: "Cloud and DevOps",
    items: [
      ["AWS EC2", "Hosting services and tuning servers for load."],
      ["AWS S3", "Storing images, video and generated files off the app server."],
      ["AWS RDS", "Managed databases with backups and scaling room."],
      ["Docker", "Repeatable builds from laptop to server."],
    ],
  },
  {
    group: "Engineering",
    items: [
      ["DSA", "Choosing the right data structure before writing the code."],
      ["System design", "Drawing the whole stack before building any part of it."],
      ["Scalability and optimization", "Measuring first, then removing the slowest part."],
    ],
  },
];

export const architecture = {
  title: "A stack I would trust at scale",
  intro: "Select a block to see what it does and how I tune it.",
  nodes: {
    clients: {
      label: "Clients",
      sub: "Next.js · Expo",
      text: "Next.js on the web and React Native (Expo or CLI) on mobile. Static output where possible, cached API calls, lazy-loaded screens and navigation that responds to scroll.",
    },
    api: {
      label: "API",
      sub: "Node.js · Docker · EC2",
      text: "Stateless Node.js services in Docker on EC2, so more instances can be added behind a load balancer. Validation and OAuth sit at the edge of the service.",
    },
    redis: {
      label: "Redis",
      sub: "Cache · BullMQ",
      text: "A cache for hot reads and the queue behind BullMQ. Slow work leaves the request path and runs in the background.",
    },
    workers: {
      label: "Workers",
      sub: "Python · Dramatiq",
      text: "Python workers for heavy jobs, including LLM calls and prompt-based generation, scaled separately from the API.",
    },
    db: {
      label: "Database",
      sub: "PostgreSQL · RDS",
      text: "Indexed queries, paginated reads, separate staging and production databases, and migrations tested before they reach production.",
    },
    s3: {
      label: "Storage",
      sub: "AWS S3",
      text: "Images, videos and generated files live in S3, not on the app server, which keeps servers small and deploys fast.",
    },
  },
};

export const experience = {
  company: "Evatril",
  meta: `${profile.role} · ${profile.years} years · Product company`,
  items: [
    {
      title: "Data and environments",
      text: "Set up separate PostgreSQL staging databases and a migration plan, so schema changes are tried before production.",
    },
    {
      title: "Queues and background jobs",
      text: "Moved slow work out of requests with Redis and BullMQ on Node.js and Dramatiq on Python.",
    },
    {
      title: "AI features",
      text: "Integrated LLMs, wrote one prompt per occasion for the admin panel, and tracked down why AI output differed in production.",
    },
    {
      title: "Web panels",
      text: "Optimized the invitation panel, tested sign-in with OAuth end to end, and shipped guest import.",
    },
    {
      title: "Product quality",
      text: "Led a full review of the theme catalogue, cut duplicates and weak designs, and completed Save the Date.",
    },
    {
      title: "Mobile app",
      text: "Redesigned the cart pages for themes, invitations, aura and memory, with a navbar that hides on scroll.",
    },
  ],
};

export const projects = {
  title: "Three systems, and the decisions behind them",
  intro:
    "Most of my work lives in private repositories, so here is the thinking instead of the code. I'm happy to walk through any of it on a call.",
  studies: [
    {
      name: "Daily Expense Tracker",
      kind: "Personal project, public code",
      summary: "An expense tracker split into a React app, a Node.js API and a separate FastAPI analytics service.",
      problem:
        "Reports need heavy grouping and totals. Run inside the main API, they compete with the requests people are waiting for.",
      decisions: [
        "Moved reporting into its own async FastAPI service with eight endpoints and a pooled PostgreSQL connection.",
        "Cached repeat reads in Redis and cleared them on every write, so lists stay fast and correct.",
        "Queued email and push notifications in BullMQ. Failed pushes are tried up to three times, with a longer wait each time.",
        "Gave the AI assistant tools that read real reports. The signed-in user's id is set by the server, never by the model.",
      ],
      tags: ["FastAPI", "Node.js", "React", "PostgreSQL", "Redis", "BullMQ", "Gemini", "Docker"],
      links: [
        ["FastAPI service", "https://github.com/Tridip2000/daily-expense-analytics-service"],
        ["Main API", "https://github.com/Tridip2000/daily-expense-main"],
        ["Frontend", "https://github.com/Tridip2000/daily-expense-frontend"],
      ],
    },
    {
      name: "DukaanLink",
      kind: "In development, private code",
      summary: "Ordering, billing and customer credit for distributors, local shops and their customers.",
      problem:
        "Shops lose their connection in the middle of a sale. A bill must survive that, and must never be counted twice when it syncs.",
      decisions: [
        "Each bill gets an id on the phone and a unique key in the database, so sending it twice changes nothing.",
        "Money is stored as whole numbers in the smallest unit, which removes rounding errors.",
        "Order updates lock the row first, so two people cannot move the same order at once.",
        "Credit balances are worked out from ledger entries, never stored, so they cannot drift.",
      ],
      tags: ["NestJS", "Next.js", "PostgreSQL", "Drizzle", "Offline sync", "Docker"],
      links: [],
    },
    {
      name: "Evatril AI invitations",
      kind: "Company product, private code",
      summary: "An AI-assisted way to create invitations, with a separate prompt for each occasion.",
      problem:
        "Calls to an AI model are slow and their timing is hard to predict. Inside a request, they hold up the whole app.",
      decisions: [
        "Model calls run in background workers, so the app stays responsive while an invitation is written.",
        "Prompts are managed from the admin panel, so wording can change without a deploy.",
        "Traced why the same prompt gave different results in staging and production.",
      ],
      tags: ["Python", "Dramatiq", "Redis", "LLM integration", "Next.js admin"],
      links: [["Visit Evatril", "https://www.evatril.com/"]],
    },
  ] as {
    name: string;
    kind: string;
    summary: string;
    problem: string;
    decisions: string[];
    tags: string[];
    links: [string, string][];
  }[],
};

export const apps = {
  title: "One product on web, iOS and Android",
  intro: "Switch the platform and the same React screen adapts. Your guest list stays as you left it. Try it.",
  platforms: [
    {
      id: "web",
      name: "React and Next.js",
      bar: "yourapp.com/guests",
      when: "When people arrive from a link or a search",
      points: [
        "Pages are rendered ahead of time, so they open fast and search engines can read them.",
        "One layout adapts from a phone browser to a wide desktop.",
        "Updates go live with a deploy, with no app store wait.",
      ],
    },
    {
      id: "cli",
      name: "React Native CLI",
      bar: "9:41",
      when: "When the app needs full native control",
      points: [
        "The iOS and Android projects are mine to change, down to the build settings.",
        "Custom native modules and SDKs can be added directly.",
        "It suits large apps with video, payments and heavy animation.",
      ],
    },
    {
      id: "expo",
      name: "Expo",
      bar: "9:41",
      when: "When speed to a working app matters most",
      points: [
        "Changes show on a real phone in seconds while I build.",
        "Camera, notifications and other device features come ready to use.",
        "JavaScript fixes can reach users without a new store build.",
      ],
    },
  ],
};

export const capacity = {
  title: "How many servers does it need?",
  intro:
    "Move the sliders to size a system. This is the estimate I start with, before a load test replaces it with real numbers.",
  principles: [
    ["Stability", "Run a spare instance, retry with growing delays, and make repeat requests harmless."],
    ["Optimization", "Measure first. Then index, cache and remove the slowest step."],
    ["Scalability", "Keep services stateless and move slow work to queues, so adding servers is enough."],
  ] as [string, string][],
};

export const learning = {
  title: "Machine learning, from the ground up",
  intro:
    "I'm at the foundations stage. This small model predicts order volume with linear regression, trained by gradient descent in your browser. The data is made up for the demo.",
};

export const contact = {
  title: "Let's build something that scales",
  text: "I'm open to conversations about engineering leadership, backend and DevOps work, and product teams that care about stability.",
};
