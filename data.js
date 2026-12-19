// =====================================================================
//  EDIT THIS FILE to update your site. Everything on the page is built
//  from this object — no HTML editing needed.
//  Public site: keep employer figures, internal metrics and personal
//  contact details out of this file.
// =====================================================================
window.SITE = {
  name: "Adam Pridgen",
  title: "Security Leadership & Engineering · PhD, CISSP",
  location: "",
  photo: "assets/avatar.svg",        // profile image; initials show if it fails to load
  cv: "",                            // e.g. "assets/cv.pdf" once you add a public CV

  // One or two sentences for the minimal home page.
  intro: "Player-coach security leader. About 20 years in security and 15 in engineering, building programs from zero and shipping alongside the teams I lead.",

  // Writing (blog/). Each post is a page in blog/; newest shows first.
  posts: [
    {
      title: "AI-Assisted Incident Response: Beginning, Middle and End",
      url: "blog/ai-assisted-incident-response.html",
      date: "2026-12-19",
      readTime: "13 min read",
      summary: "AI swarms outpace human ticket queues. What AI and humans each own across an IR engagement, how AI closes loops and tags owners, post-response threat modeling, prompts and model picks."
    },
    {
      title: "AI Is a Plasticizer",
      url: "blog/ai-is-a-plasticizer.html",
      date: "2026-12-19",
      readTime: "4 min read",
      summary: "AI made our operations roles flexible. Why that flexibility can leach out, and the principles and platforms that make it last."
    },
    {
      title: "SEV0 to SEV3: A Practical Incident Severity Scale",
      url: "blog/incident-severity-levels.html",
      date: "2026-12-19",
      readTime: "6 min read",
      summary: "A four-level severity scale defined across security, infrastructure, reliability and financial impact. The highest lens wins, and here is how to tailor it."
    },
    {
      title: "PSA: Your GitHub Actions Logs Are a Target",
      url: "blog/github-actions-logs-are-a-target.html",
      date: "2026-12-19",
      readTime: "9 min read",
      summary: "Workflow logs and artifacts are attack surface. Pin actions, review what they print, sweep for leaked secrets, collect every org\u2019s logs and alert on who pulls them."
    },
    {
      title: "The Diagnosis Is In: Why Post-Quantum Migration Can\u2019t Wait for the Quantum Computer",
      url: "blog/post-quantum-diagnosis.html",
      date: "2026-12-14",
      readTime: "9 min read",
      summary: "The quantum threat is real but distant. AI finding flaws in today\u2019s cryptography is happening now. Why PQC migration is a strategic risk, and how to start."
    },
    {
      title: "Closing the Speed Gap: Faster Detection and Response Against AI-Driven Attacks",
      url: "blog/closing-the-speed-gap.html",
      date: "2026-12-14",
      readTime: "6 min read",
      summary: "Most lost time in detection and response is waiting for data, context and permission. How to remove each wait before AI-driven attackers exploit it."
    },
    {
      title: "Building Resilient Security in the Age of AI",
      url: "blog/ai-evolution-resilient-teams.html",
      date: "2026-12-13",
      readTime: "8 min read",
      summary: "AI turns doers into managers of agents. What that means for security tooling, team sizing, agility and how we measure resilience."
    }
  ],

  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/-dso-", icon: "linkedin" },
    { label: "Blog archive", url: "archive/",                      icon: "link" }
  ],

  about: [
    "I'm a player-coach security leader who builds programs and ships solutions alongside the teams I manage. I've spent about 20 years in security and 15 in engineering, and I go deep technically: architecting infrastructure, writing code and running investigations, while helping executives understand and manage security risk.",
    "My work spans incident response, product security, detection and abuse, cloud infrastructure, compliance (SOC 2 Type II, ISO 27001) and privacy. I've built security teams and programs from zero at an AI company, at Roblox and across my career, and I hold two U.S. patents in security automation (US 11,019,083 and US 11,003,790)."
  ],

  skills: [
    "Incident Response", "Product Security", "Threat Modeling", "Detection & Abuse",
    "SecOps", "Privacy", "GRC & Compliance", "AWS", "Kubernetes", "Terraform",
    "CI/CD", "Python", "AI / LLM Security"
  ],

  // start/end are optional — leave "" to hide the dates.
  experience: [
    {
      role: "Head of Security and Infrastructure",
      company: "You.com",
      url: "https://you.com",
      start: "2023",
      end: "Present",
      summary: "Leading security, infrastructure, IT and privacy at an AI search company.",
      highlights: [
        "Lead a team across infrastructure, IT, security and privacy, including incident response for privacy, security and reliability events.",
        "Built security, compliance and privacy programs from zero to SOC 2 Type II, with HIPAA, GDPR and Data Privacy Framework work alongside.",
        "Built bot and abuse defenses with data science, and architected AWS infrastructure (EKS, Redis, Cloudflare) fully as code with Terraform.",
        "Led platform migrations for cloud, observability and source control, and automated compliance monitoring across vendors and services."
      ]
    },
    {
      role: "Senior Threat Intelligence Engineer",
      company: "Amazon",
      url: "",
      start: "2022",
      end: "2023",
      summary: "",
      highlights: [
        "Drove policy changes across multiple business units based on threat analysis.",
        "Architected scalable AWS-based malware analysis infrastructure integrated with security platforms.",
        "Created automated response protocols for emerging threats, and mentored peers."
      ]
    },
    {
      role: "Principal Software Security Engineer",
      company: "Roblox",
      url: "",
      start: "2020",
      end: "2022",
      summary: "",
      highlights: [
        "Built security frameworks, roadmaps and metrics with executive leadership.",
        "Led technical recruiting and formed two security teams.",
        "Built a threat intelligence program and defined cloud security strategy.",
        "Led threat modeling, defense-in-depth design and automated security testing."
      ]
    },
    {
      role: "Threat Intelligence Engineer / CSIRT Investigator",
      company: "Cisco",
      url: "",
      start: "2018",
      end: "2020",
      summary: "",
      highlights: [
        "Led incident response and investigations, and wrote incident response playbooks.",
        "Automated threat intelligence collection and analysis with Python.",
        "Identified novel Docker-based threat activity and linked it to known threat actor groups."
      ]
    },
    {
      role: "Earlier career",
      company: "Independent consulting · Praetorian · U.S. Army",
      url: "",
      start: "",
      end: "",
      summary: "Security consulting (code review, threat modeling, software penetration testing), building security testing standards and tools at Praetorian, and a start in the U.S. Army as an infantryman.",
      highlights: []
    }
  ],

  education: [
    { degree: "Ph.D., Computer Science (security, AI/ML)", school: "Rice University", year: "2017" },
    { degree: "M.S., Electrical Engineering", school: "University of Texas", year: "2007" },
    { degree: "B.S., Electrical Engineering", school: "University of Texas", year: "" }
  ],

  // Patents (public records). Shown in their own section.
  patents: [
    {
      title: "Preventing data leakage via version control systems",
      number: "US 11,003,790 B2",
      granted: "2021",
      assignee: "Cisco Technology, Inc.",
      summary: "Detects and prevents leakage of an organization's data through external version control services by tying outgoing traffic to the person and account behind it.",
      url: "https://patents.google.com/patent/US11003790B2/en"
    },
    {
      title: "System for coordinating distributed website analysis",
      number: "US 11,019,083 B2",
      granted: "2021",
      assignee: "Cisco Technology, Inc.",
      summary: "Coordinates many network devices to query a domain and combines their reports to decide whether the domain is malicious.",
      url: "https://patents.google.com/patent/US11019083B2/en"
    }
  ],

  // Papers for papers.html, newest first. "kind" groups them on the page.
  papers: [
    {
      kind: "Peer-reviewed", year: "2017",
      title: "Picking up the trash: Exploiting generational GC for memory analysis",
      authors: "Adam Pridgen, Simson Garfinkel, Dan Wallach",
      venue: "DFRWS EU 2017 · Digital Investigation 20, S20–S28",
      links: [
        { label: "Paper", url: "https://doi.org/10.1016/j.diin.2017.01.002" },
        { label: "Talk", url: "https://dfrws.org/presentation/picking-up-the-trash-exploiting-generational-gc-for-memory-analysis/" }
      ]
    },
    {
      kind: "Peer-reviewed", year: "2017",
      title: "Present but Unreachable: Reducing Persistent Latent Secrets in HotSpot JVM",
      authors: "Adam Pridgen, Simson Garfinkel, Dan Wallach",
      venue: "50th Hawaii International Conference on System Sciences (HICSS)",
      award: "Best Paper, Software Assurance track",
      links: [{ label: "Paper", url: "https://scholarspace.manoa.hawaii.edu/items/ee5dd0d2-5ec7-4bb7-83f5-d961d67250ee/full" }]
    },
    {
      kind: "Peer-reviewed", year: "2013",
      title: "The Velocity of Censorship: High-Fidelity Detection of Microblog Post Deletions",
      authors: "Tao Zhu, David Phipps, Adam Pridgen, Jedidiah R. Crandall, Dan S. Wallach",
      venue: "22nd USENIX Security Symposium",
      links: [
        { label: "Paper", url: "https://www.usenix.org/conference/usenixsecurity13/technical-sessions/paper/zhu" },
        { label: "arXiv", url: "https://arxiv.org/abs/1303.0597" }
      ]
    },
    {
      kind: "Peer-reviewed", year: "2013",
      title: "Longitudinal Analysis of Android Ad Library Permissions",
      authors: "Theodore Book, Adam Pridgen, Dan S. Wallach",
      venue: "Mobile Security Technologies (MoST)",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/1303.0857" }]
    },
    {
      kind: "Peer-reviewed", year: "2012",
      title: "STAAF: Scaling Android Application Analysis with a Modular Framework",
      authors: "Ryan W. Smith, Adam Pridgen",
      venue: "45th Hawaii International Conference on System Sciences (HICSS)",
      links: [{ label: "Paper", url: "https://doi.org/10.1109/HICSS.2012.543" }]
    },
    {
      kind: "Peer-reviewed", year: "2006",
      title: "SMASH: Modular Security for Mobile Agents",
      authors: "Adam Pridgen, Christine Julien",
      venue: "Software Engineering for Multi-Agent Systems V (LNCS)",
      links: [{ label: "Paper", url: "https://doi.org/10.1007/978-3-540-73131-3_6" }]
    },
    {
      kind: "Peer-reviewed", year: "2006",
      title: "A Secure Modular Mobile Agent System",
      authors: "Adam Pridgen, Christine Julien",
      venue: "International Workshop on Software Engineering for Large-Scale Multi-Agent Systems (SELMAS)",
      links: [{ label: "Paper", url: "https://doi.org/10.1145/1138063.1138076" }]
    },
    {
      kind: "Peer-reviewed", year: "2006",
      title: "Virtual Sensors: Abstracting Data from Physical Sensors",
      authors: "Sanem Kabadayi, Adam Pridgen, Christine Julien",
      venue: "International Symposium on a World of Wireless, Mobile and Multimedia Networks (WoWMoM)",
      links: [{ label: "Paper", url: "https://doi.org/10.1109/WOWMOM.2006.115" }]
    },
    {
      kind: "Preprints", year: "2012",
      title: "Tracking and Quantifying Censorship on a Chinese Microblogging Site",
      authors: "Tao Zhu, David Phipps, Adam Pridgen, Jedidiah R. Crandall, Dan S. Wallach",
      venue: "arXiv preprint",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/1211.6166" }]
    },
    {
      kind: "Policy", year: "2013",
      title: "Cybersecurity Issues and Policy Options for the US Energy Industry",
      authors: "",
      venue: "Rice University's Baker Institute for Public Policy, policy report",
      links: []
    },
    {
      kind: "Theses", year: "2017",
      title: "Exploiting Generational Garbage Collection: Using Data Remnants to Improve Memory Analysis and Digital Forensics",
      authors: "Adam Pridgen",
      venue: "Ph.D. dissertation, Rice University",
      links: [{ label: "Slides", url: "https://www.sambuz.com/doc/exploiting-generational-garbage-collection-ppt-presentation-786196" }]
    },
    {
      kind: "Theses", year: "2007",
      title: "A Secure Mobile Agent Platform",
      authors: "Adam Pridgen",
      venue: "M.S. thesis, University of Texas at Austin",
      links: []
    }
  ],

  // Project cards. Tags power the filter buttons. "demo" is the link shown.
  projects: [
    {
      name: "Vocabulary Builder",
      description: "A vocabulary app with synonym and antonym challenges, etymology and spaced repetition. It installs as an offline web app.",
      tags: ["Web App", "PWA"],
      demo: "https://deeso.github.io/vocabulary-builder/",
      demoLabel: "Open app →"
    },
    {
      name: "Kettlebell Timer",
      description: "An installable, offline-first workout timer for kettlebell and bodyweight training: AMRAP, rounds and EMOM workouts, voice calls, form cues and load categories.",
      tags: ["Web App", "PWA"],
      demo: "https://deeso.github.io/kettlebell-app/",
      demoLabel: "Open app →"
    },
    {
      name: "radare2 Java support",
      description: "Contributed support for analyzing Java class files, plus several other features, to the radare reverse engineering framework.",
      tags: ["Reverse Engineering"],
      demo: "archive/posts/2014/04/radare-java-intro/"
    },
    {
      name: "XML tag trickery",
      description: "A write-up on XML parsing tricks, from the blog archive.",
      tags: ["Writing"],
      demo: "archive/posts/2017/03/xml-tag-tickery/"
    }
  ],

  // Content for opportunities.html. Each section becomes a block of cards.
  connect: {
    intro: "I enjoy working with people who are building security programs, growing into security roles, or sharing what they've learned. Here is what I'm open to and how to reach me.",
    sections: [
      {
        id: "opportunities",
        title: "Opportunities",
        lead: "Conversations I'm glad to have.",
        items: [
          { title: "Security leadership", text: "Building security, infrastructure, IT and privacy programs at startups. I prefer companies from pre-seed through Series B, in any industry, and I'm also open to Series C." },
          { title: "Advisory", text: "Security program design, SOC 2 and ISO 27001 readiness, incident response, abuse and fraud defense, and AI security." },
          { title: "Collaboration", text: "Research, tooling and writing on detection, incident response and using AI agents safely in security work." }
        ]
      },
      {
        id: "outreach",
        title: "Outreach",
        lead: "Talks, teaching and community.",
        items: [
          { title: "Speaking", text: "Conference talks, panels, podcasts and internal tech talks on security leadership, incident response and AI in security." },
          { title: "Teaching", text: "Guest lectures and workshops. I've taught security topics in public, private and academic settings." },
          { title: "Past talks", text: "Slides and talks from earlier years are in the blog archive.", link: { label: "See past talks →", url: "archive/pages/talks.html" } }
        ]
      },
      {
        id: "mentorship",
        title: "Mentorship",
        lead: "Paying it forward.",
        items: [
          { title: "Who I can help", text: "Engineers moving into security, security engineers moving into leadership, and people considering a PhD or research path." },
          { title: "Topics", text: "Career paths in security, incident response, building a program from zero, compliance without the busywork, and practical AI workflows." },
          { title: "Format", text: "Occasional one-off conversations. Send a short note with your background and what you'd like to talk about." }
        ]
      }
    ],
    cta: "The best way to reach me is a LinkedIn message. A sentence or two about who you are and what you have in mind helps me reply quickly."
  },

  // Reading lists for books.html, loaded live from GitHub gists, so editing
  // a gist updates the site with no commit. Format: category lines, each
  // followed by items like "a. Title" or "-. Title".
  booklists: [
    { title: "Just a book list from someone who's not famous", user: "deeso", gist: "00504e723458c66ed418ee69fb1373ac", file: "booklist" }
  ],

  // Pulls your latest public repos live from the GitHub API. "" to turn off.
  githubUser: "",
  githubRepoCount: 6
};
