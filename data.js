// =====================================================================
//  EDIT THIS FILE to update your site. Everything on the page is built
//  from this object — no HTML editing needed.
//  Entries seeded from the 2017 blog (now at /archive/) — update freely.
// =====================================================================
window.SITE = {
  name: "Adam Pridgen",
  title: "Information Security · Reverse Engineering · Software",
  location: "",
  photo: "assets/profile.jpg",       // add an image here; initials show until then
  cv: "",                            // e.g. "assets/cv.pdf" once you add the PDF

  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/-dso-", icon: "linkedin" },
    { label: "GitHub",   url: "https://github.com/deeso",          icon: "github" },
    { label: "Blog archive", url: "archive/",                      icon: "link" }
  ],

  about: [
    "I'm an information security practitioner who not only writes code, but also reverse engineers it. I try to share new ideas and tools through open source contributions, conferences, and conversation.",
    "My work spans code review, threat modeling, software penetration testing, and building security tooling. I've presented on a range of security topics as a lecturer and instructor in public, private, and academic settings."
  ],

  skills: ["Reverse Engineering", "Penetration Testing", "Code Review", "Threat Modeling", "Python", "Java", "Go"],

  // start/end are optional — leave "" to hide the dates.
  experience: [
    {
      role: "Information Security Consultant",
      company: "Independent",
      url: "",
      start: "",
      end: "",
      summary: "Code reviews, threat modeling, and software penetration testing.",
      highlights: []
    },
    {
      role: "Security Engineer",
      company: "Praetorian",
      url: "https://www.praetorian.com",
      start: "",
      end: "",
      summary: "",
      highlights: [
        "Helped build internal security testing standards and guidelines.",
        "Developed tools and executed security engagements."
      ]
    },
    {
      role: "Infantryman",
      company: "U.S. Army",
      url: "",
      start: "",
      end: "",
      summary: "Where my information security career began.",
      highlights: []
    }
  ],

  education: [
    { degree: "Ph.D., Computer Science", school: "Rice University", year: "" },
    { degree: "M.S., Engineering", school: "University of Texas", year: "" },
    { degree: "B.S., Electrical Engineering", school: "University of Texas", year: "" }
  ],

  // Hand-picked projects shown as cards. Tags power the filter buttons.
  projects: [
    {
      name: "radare2 Java support",
      description: "Contributed support for analyzing Java class files, plus several other features, to the radare reverse engineering framework.",
      tags: ["Reverse Engineering", "C"],
      repo: "https://github.com/radareorg/radare2",
      demo: "archive/posts/2014/04/radare-java-intro/"
    },
    {
      name: "XML tag trickery",
      description: "A write-up on XML parsing tricks, from the blog archive.",
      tags: ["Parsing", "Go"],
      repo: "",
      demo: "archive/posts/2017/03/xml-tag-tickery/"
    }
  ],

  // Pulls your latest public repos live from the GitHub API. "" to turn off.
  githubUser: "deeso",
  githubRepoCount: 6
};
