export const projects = [
  {
    id: "callstrix",
    name: "Callstrix",
    category: "Voice AI",
    role: "Founder",
    url: "https://callstrix.com/",
    mark: "callstrix.svg",
    summary:
      "An AI receptionist that answers calls in English and French, books appointments and transfers callers to a person.",
    stack: "Claude API, Supabase, Google Calendar, Outlook, Vercel, GitHub Actions",
    title: "From a phone call to a calendar entry",
    intro:
      "If a customer calls while everyone is busy, a voicemail still leaves two people trying to find time to talk. I built Callstrix so the caller can book an appointment during that first call.",
    flow: ["Incoming call", "Intent", "Permission check", "Calendar or team"],
    sections: [
      [
        "One conversation, several outcomes",
        "I designed and launched Callstrix independently. A caller can ask a question, leave a message, book through Google Calendar or Outlook, or reach the on-call team. The business gets an email summary.",
      ],
      [
        "Who can book the appointment?",
        "A model can understand “next Tuesday at ten.” It cannot decide which business calendar it should be allowed to change. I use Claude tool calls to propose an action, then validate its arguments and check the business’s permissions on the server. I also verify incoming webhook signatures.",
      ],
      [
        "What stays after the call",
        "The owner needs enough detail to follow up. Callstrix stores transcripts and summaries in Canada and keeps no audio recordings. Customers control how long to retain their records and when to delete them.",
      ],
      [
        "Running the service",
        "Callstrix is live with paying customers. I track usage and cost so I can see what it takes to handle calls, alongside maintaining the booking and transfer integrations.",
      ],
    ],
  },
  {
    id: "virovanta",
    name: "ViroVanta",
    category: "Cybersecurity",
    role: "Engineering Lead",
    url: "https://virovanta.com/",
    mark: "virovanta.png",
    summary:
      "A scanner that checks suspicious files, links and websites for malware and phishing, then explains the findings in plain language.",
    stack: "React, Node.js, Express, PostgreSQL, BullMQ, Redis, ClamAV, YARA, Claude",
    title: "What happens after you press scan?",
    intro:
      "Someone has a file they’re unsure about. They need a clear reason to trust it or leave it alone. The engineering challenge starts with handling that file safely.",
    flow: ["Scan request", "Job queue", "Isolated worker", "Report"],
    sections: [
      [
        "Separating the scan from the request",
        "I lead engineering and guide three to five contributors. I designed the Express API to hand work to BullMQ and Redis. The request can return while a worker handles the scan, and a failed job can be retried independently.",
      ],
      [
        "Examining the evidence",
        "I run each scan in a separate, restricted process. File checks combine ClamAV, YARA and custom rules. For links, I trace redirects and look at domain age, hosting, certificates and signs of brand impersonation. An optional deeper check uses Claude to analyze website content.",
      ],
      [
        "Explaining a verdict",
        "A score from 0 to 100 gives readers a starting point. The report explains the signals behind it and can be exported as PDF, CSV, JSON or STIX. I built scheduled monitoring so a change in verdict can trigger an alert through a signed webhook.",
      ],
      [
        "Keeping a queue healthy",
        "Moving work off the request creates another place for failures to hide. I run the platform on Ubuntu with Caddy and systemd, and use health and readiness checks to distinguish a failing API from a stalled queue or an unavailable worker.",
      ],
    ],
  },
  {
    id: "jostrix",
    name: "JoStrix",
    category: "Cloud infrastructure",
    role: "Independent product",
    url: "https://jostrix.com/",
    mark: "jostrix.png",
    summary:
      "Managed Valkey databases for developers. Create a database, then connect with a Redis client over TLS or use the REST API.",
    stack: "Next.js, TypeScript, Fastify, PostgreSQL, BullMQ, Valkey, Docker",
    title: "A database without the server chores",
    intro:
      "A developer needs somewhere to store a key. Before that first write, someone has to provision a database, restrict access and make sure one busy tenant can’t consume all the resources. I built JoStrix to handle that work.",
    flow: ["Dashboard", "Control API", "Worker", "Runtime agent"],
    sections: [
      [
        "Drawing a boundary around Docker",
        "I split the platform into a Next.js dashboard, a Fastify API, a background worker and a private runtime agent. The API accepts a request, BullMQ schedules provisioning and only the agent has access to Docker.",
      ],
      [
        "One database per container",
        "Each Valkey instance runs as a non-root user with a read-only filesystem and limits on memory, CPU and processes. The extra provisioning work gives each database its own resource boundaries. I added scoped keys, role-based access, encrypted credentials and audit logs.",
      ],
      [
        "Seeing more than an average",
        "I sample usage every 30 seconds and track commands, memory, bandwidth and p95 and p99 latency. The higher percentiles make slow requests visible even when most commands finish quickly.",
      ],
      [
        "Operating the platform",
        "I automated deployments with database migrations and health checks. I also set up daily backups and tested restores so that recovery is part of operating the service.",
      ],
    ],
  },
];

export const jobs = [
  [
    "ViroVanta",
    "Engineering Lead",
    "Feb 2026 – Present",
    "I guide three to five contributors and run the scanner in production. I designed the job queue, isolated scans and built a public API with scoped keys and signed webhooks.",
  ],
  [
    "Callstrix",
    "Founder",
    "2026 – Present",
    "I built and launched the bilingual phone service independently. I maintain the calendar integrations, call transfers and privacy controls for paying customers.",
  ],
  [
    "JoStrix",
    "Independent product",
    "Apr 2026 – Present",
    "I built the dashboard, API and provisioning services, then automated deployments, usage metering and backups.",
  ],
  [
    "Rexera",
    "Software Engineer",
    "Jan – Jun 2024",
    "I built React and Flask applications for real estate transactions, supported AWS and Kubernetes deployments and wrote unit and integration tests that reached about 90% coverage.",
  ],
  [
    "Rexera",
    "Software Engineer Intern",
    "Jun – Dec 2023",
    "I shipped React features, integrated REST APIs and helped senior engineers investigate live incidents.",
  ],
  [
    "Tradift",
    "Full Stack Developer Intern",
    "Mar 2021 – Apr 2023",
    "I built e-commerce features and authentication flows in React and Django. Changes to SQL queries and schemas cut response times by about 25%.",
  ],
];
