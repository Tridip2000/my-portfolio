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

export const hero = {
  lines: ["I build systems", "that hold up,", "and lead the team", "that ships them."],
  intro:
    "Full-stack engineer and tech lead at Evatril. Three years of Node.js, Python, PostgreSQL, Redis, AWS and React, now leading a team across web, mobile and AI.",
  chips: ["Node.js", "PostgreSQL", "AWS"],
};

export const about = {
  paragraphs: [
    "I have spent three years at Evatril, a product company, and today I lead engineering delivery there. I'm 26, and most of what I know about building software I learned by shipping it to real users.",
    "My days are split between hands-on work (database design, queues, deployments, performance) and making sure every person on the team knows what they own and finishes it.",
    "If I do something twice, I look for a way to automate it.",
  ],
  facts: [
    ["Role", `${profile.role}, ${profile.company}`],
    ["Experience", `${profile.years} years in a product company`],
    ["Works with", "Node.js, Python, PostgreSQL, MySQL, Redis"],
    ["Ships on", "AWS (EC2, S3, RDS) and Docker"],
    ["Builds", "Next.js sites, React Native and Expo apps"],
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
    group: "Backend",
    items: [
      ["Node.js", "APIs, authentication with OAuth, background workers with BullMQ."],
      ["Python", "Advanced services and workers with Dramatiq and Redis."],
      ["LLM integration", "Connecting models to products and managing prompts per use case."],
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
    group: "Frontend and mobile",
    items: [
      ["React and Next.js", "Fast, animated web apps and admin panels."],
      ["React Native CLI", "Native-feeling apps with full control of the build."],
      ["Expo", "Quick iteration and smooth releases for mobile."],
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
      sub: "PostgreSQL · MySQL · RDS",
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
      text: "Set up two staging databases in PostgreSQL and planned how migrations are written and run.",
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
      text: "Optimized the invitation panel, tested the OAuth flow end to end, and shipped guest import on web.",
    },
    {
      title: "Themes and content",
      text: "Removed duplicate and weak themes, reviewed every Hindu wedding theme, and completed Save the Date.",
    },
    {
      title: "Mobile app",
      text: "Redesigned the cart pages for themes, invitations, aura and memory, with a navbar that hides on scroll.",
    },
  ],
};

export const projects = {
  title: "Projects",
  // TODO: check this description and add a link or screenshots when you can.
  featured: {
    name: "Evatril AI invitations",
    text: "An AI-assisted way to create invitations on Evatril. Each occasion has its own prompt, managed from the admin panel, and LLM calls run in background workers so the app stays fast. I also trace why AI output can differ between staging and production.",
    tags: ["LLM integration", "Python", "Dramatiq", "Redis", "Next.js admin"],
  },
  reposTitle: "On GitHub",
  // TODO: replace these short descriptions with your own.
  repos: [
    { name: "Evatril_Vendor", text: "Vendor-side code for the Evatril platform.", tag: "JavaScript" },
    { name: "Evatril_Venue_Project_new", text: "Venue-side code for the Evatril platform.", tag: "JavaScript" },
    { name: "my-portfolio", text: "An earlier version of this portfolio.", tag: "Web" },
    { name: "tridip-demo", text: "Practice project from early in my Git journey.", tag: "Demo" },
  ],
};

export const contact = {
  title: "Let's build something that scales",
  text: "I'm open to conversations about engineering leadership, backend and DevOps work, and product teams that care about stability.",
};
