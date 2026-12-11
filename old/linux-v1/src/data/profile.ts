import type { Links } from "./types";

export const profile = {
  name: "[Your Name]",
  firstName: "[Name]",
  role: "Software Engineer & CTO",
  company: "[Company Name]",
  location: "[City, Country]",
  email: "[your@email.com]",
  avatar: "/people/me.jpg",
  intro:
    "I came to software from a completely different field. I learned by building real things on small teams, helped grow a product from its first lines of code, and today lead its technology.",
  bio: [
    "In high school I studied something entirely unrelated. When I entered university in [Fall 2020] I chose Computer Engineering — and found that I enjoyed building far more than studying.",
    "A summer internship turned into two years of working across frontend, backend, databases and servers. Then came the core team, a new product built from scratch, and eventually the CTO role.",
  ],
  links: {
    linkedin: "[https://linkedin.com/in/username]",
    github: "[https://github.com/username]",
    x: "[https://x.com/username]",
    telegram: "[https://t.me/username]",
    email: "mailto:[your@email.com]",
  } satisfies Links,
  resume: "[/resume.pdf]",
  skills: [
    { group: "Frontend", items: ["React", "Zustand", "React Query"] },
    { group: "Backend & Real-time", items: ["Go", "Go Fiber", "Laravel", "LiveKit", "WebSocket", "REST APIs"] },
    { group: "Databases & Messaging", items: ["[Database]", "NATS"] },
    { group: "DevOps & Tools", items: ["CI/CD", "Server administration", "Deployment"] },
  ],
};
