import type { Album, Person, Photo } from "./types";

/*
 * Every album lives here. To add your pictures, drop files into
 * /public/albums/<album-id>/ using the file names below (or change them).
 * Until a file exists, an elegant placeholder is rendered instead.
 *
 * People: add photos to /public/people/<username>.jpg
 */

const p = (album: string, file: string, caption?: string): Photo => ({
  src: `/albums/${album}/${file}`,
  caption,
});

const friend = (n: number, role: string): Person => ({
  name: `[Friend Name ${n}]`,
  username: `username${n}`,
  role,
  avatar: `/people/username${n}.jpg`,
  links: {
    linkedin: "[https://linkedin.com/in/username]",
    github: "[https://github.com/username]",
    email: "mailto:[friend@email.com]",
  },
});

export const albums: Album[] = [
  {
    id: "beginning",
    kind: "career",
    title: "The Beginning",
    subtitle: "Computer Engineering, [University Name]",
    period: "[2020 — 2021]",
    role: "Student",
    tone: "#7d8fa6",
    cover: p("beginning", "cover.jpg", "[First year at university]"),
    summary:
      "I studied a completely different field in high school. In the fall of 2020 I chose Computer Engineering — and started writing code for the first time.",
    tags: ["C++", "Python", "Fundamentals", "Web basics"],
    story: [
      {
        title: "A different starting point",
        text: "Before university my studies had nothing to do with computers. Choosing Computer Engineering was a fresh start, and I had a lot to catch up on.",
        photo: p("beginning", "01.jpg"),
      },
      {
        title: "First two semesters",
        text: "I learned programming fundamentals through C++ and Python. Alongside the courses I started exploring web development on my own — I wanted to build things people could actually use.",
        photo: p("beginning", "02.jpg"),
      },
    ],
    gallery: [p("beginning", "g1.jpg"), p("beginning", "g2.jpg"), p("beginning", "g3.jpg")],
    team: [friend(1, "Classmate")],
    desk: { x: 13, y: 33, r: -6 },
  },
  {
    id: "first-team",
    kind: "career",
    title: "First Team",
    subtitle: "Web Development Intern, [Company Name]",
    period: "[2021 — 2023]",
    role: "Intern → Full-stack developer",
    tone: "#a08f72",
    cover: p("first-team", "cover.jpg", "[The team]"),
    summary:
      "At the end of my second semester I joined a small team building projects for external clients. I started on the frontend and gradually touched every layer of the stack.",
    tags: ["Frontend", "Backend", "Databases", "Servers", "Deployment"],
    highlights: [
      "Frontend and backend development",
      "Database design and management",
      "Server administration and deployment",
      "Real client projects across different domains",
    ],
    story: [
      {
        title: "A summer internship",
        text: "My first real codebase, real deadlines and real clients. I joined as a frontend-focused intern in the company's external projects division.",
        photo: p("first-team", "01.jpg"),
      },
      {
        title: "No single lane",
        text: "The team was small and responsibilities were shared. Over about two years I worked on frontend, backend, databases, servers and deployment — and learned how software lives through its whole lifecycle.",
        photo: p("first-team", "02.jpg"),
      },
    ],
    gallery: [p("first-team", "g1.jpg"), p("first-team", "g2.jpg"), p("first-team", "g3.jpg"), p("first-team", "g4.jpg")],
    team: [friend(2, "Developer"), friend(3, "Developer"), friend(4, "Team lead")],
    desk: { x: 32, y: 25, r: 4 },
  },
  {
    id: "core",
    kind: "career",
    title: "Core Organization",
    subtitle: "Software Engineer, core team",
    period: "[2023]",
    role: "Software Engineer",
    tone: "#6f8f86",
    cover: p("core", "cover.jpg"),
    summary:
      "I moved from client projects into the core engineering organization, working on a new major version of an enterprise platform built to run as a messaging mini-app.",
    tags: ["Platform integration", "Architecture", "Optimization"],
    story: [
      {
        title: "A new environment",
        text: "The goal was to adapt an existing enterprise platform to a messaging ecosystem and make it compatible with its mini-app environment.",
        photo: p("core", "01.jpg"),
      },
      {
        title: "Working inside an existing codebase",
        text: "Platform integration, application architecture, compatibility and optimization — evolving a product rather than starting from zero.",
        photo: p("core", "02.jpg"),
      },
    ],
    gallery: [p("core", "g1.jpg"), p("core", "g2.jpg"), p("core", "g3.jpg")],
    team: [friend(5, "Engineer"), friend(6, "Engineer")],
    desk: { x: 51, y: 34, r: -2 },
  },
  {
    id: "product",
    kind: "project",
    title: "[Product Name]",
    subtitle: "Educational platform for creators",
    period: "[2023 — Present]",
    role: "Core engineer → CTO",
    tone: "#c0714f",
    cover: p("product", "cover.jpg", "[Product screenshot]"),
    summary:
      "A learning platform inside a messaging app's mini-app ecosystem where creators and instructors publish and sell courses. I joined at the very start and now lead its technology.",
    tags: ["React", "Go", "LiveKit", "WebSocket", "NATS"],
    highlights: [
      "Course management & publishing",
      "Video & content delivery",
      "Online learning experiences",
      "Assessments & exams",
      "Certificates",
      "Payments & installments",
      "Analytics & reporting",
      "Dedicated creator mini-apps",
    ],
    story: [
      {
        title: "From an idea",
        text: "The organization decided to build a new edtech product. I was part of the core engineering team from its earliest stages.",
        photo: p("product", "01.jpg"),
      },
      {
        title: "Into a complete platform",
        text: "Courses, video delivery, online classes, exams, certificates, payments and installments, analytics — and a dedicated mini-app for every creator.",
        photo: p("product", "02.jpg"),
      },
      {
        title: "Building, scaling, maintaining",
        text: "This was the shift from delivering individual projects to owning a real product: keeping it fast, reliable and ready to grow.",
        photo: p("product", "03.jpg"),
      },
    ],
    gallery: [p("product", "g1.jpg"), p("product", "g2.jpg"), p("product", "g3.jpg"), p("product", "g4.jpg"), p("product", "g5.jpg")],
    team: [friend(7, "Backend engineer"), friend(8, "Frontend engineer"), friend(9, "Product designer"), friend(10, "Product manager")],
    link: { label: "Visit product", url: "[https://product-url]" },
    desk: { x: 71, y: 26, r: 5 },
  },
  {
    id: "cto",
    kind: "career",
    title: "Leading Technology",
    subtitle: "Chief Technology Officer, [Company Name]",
    period: "[2025 — Present]",
    role: "CTO",
    tone: "#8b7fa8",
    cover: p("cto", "cover.jpg"),
    summary:
      "After two years on the product I stepped into the CTO role. The work moved from implementing features to owning technology as a whole.",
    tags: ["Strategy", "System design", "Infrastructure", "Team"],
    highlights: [
      "Technical strategy and decision-making",
      "Software architecture and system design",
      "Backend, frontend and infrastructure",
      "Performance, scalability and reliability",
      "Product and technical planning with the team",
    ],
    story: [
      {
        title: "A different kind of responsibility",
        text: "Less time writing every feature, more time deciding how the whole system should be designed, built and run — and helping the team do their best work.",
        photo: p("cto", "01.jpg"),
      },
      {
        title: "How I think about it",
        text: "Understand the whole system. Build for the product, not trends. Treat reliability as a feature. Grow people, not just code.",
        photo: p("cto", "02.jpg"),
      },
    ],
    gallery: [p("cto", "g1.jpg"), p("cto", "g2.jpg"), p("cto", "g3.jpg")],
    team: [friend(11, "Engineer"), friend(12, "Engineer")],
    desk: { x: 89, y: 35, r: -4 },
  },
  {
    id: "project-a",
    kind: "project",
    title: "[Project A]",
    subtitle: "Enterprise management platform",
    period: "[Year]",
    role: "Developer",
    tone: "#6d84a8",
    cover: p("project-a", "cover.jpg"),
    summary:
      "A comprehensive platform for managing complex organizational workflows. I worked on building and maintaining a large-scale application.",
    tags: ["Large-scale app", "Workflows"],
    story: [
      {
        title: "Scale and complexity",
        text: "[Write the story of this project: the problem, your part in it, and what you learned.]",
        photo: p("project-a", "01.jpg"),
      },
    ],
    gallery: [p("project-a", "g1.jpg"), p("project-a", "g2.jpg"), p("project-a", "g3.jpg")],
    team: [friend(2, "Developer"), friend(3, "Developer")],
    desk: { x: 21, y: 72, r: 4 },
  },
  {
    id: "project-b",
    kind: "project",
    title: "[Project B]",
    subtitle: "Charity & donation platform",
    period: "[Year]",
    role: "Developer",
    tone: "#a87a86",
    cover: p("project-b", "cover.jpg"),
    summary:
      "A digital platform for charitable contributions and social support, focused on accessible and reliable user experiences.",
    tags: ["Accessibility", "Reliability"],
    story: [
      {
        title: "Making giving simple",
        text: "[Write the story of this project: the problem, your part in it, and what you learned.]",
        photo: p("project-b", "01.jpg"),
      },
    ],
    gallery: [p("project-b", "g1.jpg"), p("project-b", "g2.jpg")],
    team: [friend(4, "Team lead")],
    desk: { x: 40, y: 76, r: -5 },
  },
  {
    id: "project-c",
    kind: "project",
    title: "[Project C]",
    subtitle: "International Quranic & educational website",
    period: "[Year]",
    role: "Developer",
    tone: "#7a9a78",
    cover: p("project-c", "cover.jpg"),
    summary:
      "A Quranic and educational website serving an international audience, focused on content presentation and accessibility.",
    tags: ["Content", "International", "Accessibility"],
    story: [
      {
        title: "For a global audience",
        text: "[Write the story of this project: the problem, your part in it, and what you learned.]",
        photo: p("project-c", "01.jpg"),
      },
    ],
    gallery: [p("project-c", "g1.jpg"), p("project-c", "g2.jpg")],
    team: [friend(3, "Developer")],
    desk: { x: 60, y: 70, r: 2 },
  },
  {
    id: "bootcamp",
    kind: "project",
    title: "[Project D]",
    subtitle: "Frontend development bootcamp",
    period: "[Year]",
    role: "Mentor & organizer",
    tone: "#b0925a",
    cover: p("bootcamp", "cover.jpg", "[Bootcamp class]"),
    summary:
      "I helped organize and deliver a frontend bootcamp, mentoring students through core concepts and hands-on development.",
    tags: ["Mentoring", "Teaching", "Frontend"],
    story: [
      {
        title: "Teaching what I had just learned",
        text: "Guiding students through frontend concepts and practical development, and supporting them through their learning journey.",
        photo: p("bootcamp", "01.jpg"),
      },
    ],
    gallery: [p("bootcamp", "g1.jpg"), p("bootcamp", "g2.jpg"), p("bootcamp", "g3.jpg"), p("bootcamp", "g4.jpg")],
    team: [friend(13, "Co-mentor"), friend(14, "Student")],
    desk: { x: 80, y: 74, r: -3 },
  },
];
