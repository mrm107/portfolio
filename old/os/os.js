/* =========================================================
   [Name]OS — a portfolio you can explore like an OS
   Edit the PROFILE / CHAPTERS / PROJECTS / ... data below.
   ========================================================= */

// ---------------------------------------------------------------- DATA
const PROFILE = {
  name: "[Your Name]",
  initials: "[YN]",
  role: "Software Engineer · Full-Stack Developer · CTO",
  company: "[Company Name]",
  university: "[University Name]",
  location: "[City, Country]",
  email: "[your@email.com]",
  socials: [
    ["GitHub", "[https://github.com/username]"],
    ["LinkedIn", "[https://linkedin.com/in/username]"],
    ["X / Twitter", "[https://x.com/username]"],
    ["Résumé", "[resume.pdf]"],
  ],
};

const CHAPTERS = [
  {
    year: "[2020]", title: "Discovering programming",
    text: `After studying a completely different field in high school, I entered <strong>${PROFILE.university}</strong> in <strong>[Fall 2020]</strong> and chose Computer Engineering.`,
    points: [
      "Learned programming fundamentals in my first two semesters.",
      "Studied C++ and Python.",
      "Started exploring web development alongside university courses.",
      "Slowly realized I wanted to build real-world applications, not just pass exams.",
    ],
    tags: ["C++", "Python", "Fundamentals", "Web basics"],
  },
  {
    year: "[2021]", title: "First job — Web Development Intern",
    text: `At the end of my second semester, during summer break, I joined <strong>${PROFILE.company}</strong> as a frontend-focused intern in its external projects division.`,
    points: [
      "My first real-world codebase, real deadlines and real clients.",
      "Joined a small, collaborative team building projects for external clients.",
    ],
    tags: ["Frontend", "Client projects", "Teamwork"],
  },
  {
    year: "[2021–23]", title: "Becoming full-stack",
    text: "The team was small and responsibilities were shared, so I didn't stay in one lane. Over about two years I touched every layer of the stack.",
    points: [
      "Frontend and backend development.",
      "Database design and management.",
      "Server administration, deployment and infrastructure.",
      "Projects across enterprise, charity and international education — plus mentoring in a frontend bootcamp.",
    ],
    tags: ["Backend", "Databases", "Servers", "Deployment"],
    link: ["projects", "Browse those projects →"],
  },
  {
    year: "[2023]", title: "Moving to the core organization",
    text: "I moved from the external projects division into the core engineering organization, working on a major new version of an existing enterprise platform.",
    points: [
      "Adapted the platform to a messaging ecosystem as a mini-app.",
      "Platform integration, application architecture, compatibility and optimization.",
      "Learned to evolve a product inside an existing codebase.",
    ],
    tags: ["Integration", "Architecture", "Optimization"],
  },
  {
    year: "[2023–25]", title: "Building a product from zero",
    text: "The organization started a new edtech product: a mini-app platform where creators and instructors offer and sell courses. I joined the core team from its early stages.",
    points: [
      "Helped grow it from an idea into a complete learning platform.",
      "Courses, video delivery, exams, certificates, payments & installments, analytics, creator mini-apps.",
      "Shifted from shipping individual projects to building, scaling and maintaining a real product.",
    ],
    tags: ["Product engineering", "Scaling", "Ownership"],
    link: ["projects:product", "Open the product file →"],
  },
  {
    year: "[2025]", title: "Chief Technology Officer",
    text: "After about two years on the product, I stepped into the CTO role. My focus moved from implementing features to owning technology as a whole.",
    points: [
      "Technical strategy and decision-making.",
      "Software architecture and system design.",
      "Backend, frontend, infrastructure and deployment.",
      "Working with the team on product and technical planning — with performance, scalability and reliability in mind.",
    ],
    tags: ["Strategy", "System design", "Leadership"],
    link: ["leadership", "Read how I think about engineering →"],
  },
];

const EXPERIENCE = [
  {
    role: "Chief Technology Officer", at: PROFILE.company, date: "[Month Year] — Present", current: true,
    points: [
      "Technical strategy and key engineering decisions.",
      "Software architecture and system design across backend and frontend.",
      "Infrastructure, deployment, performance, scalability and reliability.",
      "Collaborating with the engineering team on product and technical planning.",
    ],
  },
  {
    role: "Software Engineer, Core Team", at: PROFILE.company, date: "[Month Year] — [Month Year]",
    points: [
      "New version of an enterprise platform, adapted to a messaging platform's mini-app environment.",
      "Core team of a new edtech product from its early stages.",
      "Features across course management, content delivery, assessments, certificates, payments and analytics.",
    ],
  },
  {
    role: "Web Development Intern → Developer", at: PROFILE.company, date: "[Month Year] — [Month Year]",
    points: [
      "Started as a frontend intern in the external client projects division.",
      "Grew into backend, databases, server administration and deployment.",
      "Mentored students in a frontend development bootcamp.",
    ],
  },
];

const PROJECTS = {
  product: {
    folder: "Product", icon: "🎓", color: "linear-gradient(135deg,#7c5cff,#22d3ee)",
    name: "[Product Name]", subtitle: "Educational platform · mini-app ecosystem",
    text: "A learning platform running inside a messaging app's mini-app ecosystem, letting creators and instructors publish and sell courses. I joined the core team in its early stages and now lead its technical direction.",
    features: ["Course management & publishing", "Video & content delivery", "Online learning experiences", "User management", "Assessments & exams", "Certificates", "Payments & installments", "Analytics & reporting", "Dedicated creator mini-apps"],
    tags: ["React", "Go", "LiveKit", "WebSocket", "NATS"],
    url: "[product-url]",
  },
  projectA: {
    folder: "Client Projects", icon: "🏢", color: "linear-gradient(135deg,#3b82f6,#1e40af)",
    name: "[Project A]", subtitle: "Enterprise management platform",
    text: "A comprehensive platform for managing complex organizational workflows. I worked on building and maintaining a large-scale application — and later on its new version as a messaging mini-app.",
    tags: ["Large-scale app", "Workflows", "Mini-app"],
  },
  projectB: {
    folder: "Client Projects", icon: "💝", color: "linear-gradient(135deg,#ec4899,#be185d)",
    name: "[Project B]", subtitle: "Charity & donation platform",
    text: "A digital platform for charitable contributions and social support, focused on accessible and reliable user experiences.",
    tags: ["Accessibility", "Reliability"],
  },
  projectC: {
    folder: "Client Projects", icon: "📖", color: "linear-gradient(135deg,#10b981,#047857)",
    name: "[Project C]", subtitle: "International Quranic & educational website",
    text: "A Quranic and educational website serving an international audience, focused on content presentation and user accessibility.",
    tags: ["Content", "International users", "Accessibility"],
  },
  projectD: {
    folder: "Mentoring", icon: "🧑‍🏫", color: "linear-gradient(135deg,#f59e0b,#b45309)",
    name: "[Project D]", subtitle: "Frontend development bootcamp",
    text: "Helped organize and deliver a frontend bootcamp. As a mentor I guided students through frontend concepts and practical development, and supported them throughout their learning journey.",
    tags: ["Mentoring", "Teaching", "Frontend"],
  },
};

const SKILLS = [
  { name: "Frontend", icon: "🖥️", color: "linear-gradient(135deg,#22d3ee,#0e7490)", items: ["React", "Zustand", "React Query", "[More]"] },
  { name: "Backend & Real-time", icon: "⚡", color: "linear-gradient(135deg,#7c5cff,#4c1d95)", items: ["Go (Golang)", "Go Fiber", "Laravel", "LiveKit", "WebSocket", "REST APIs"] },
  { name: "Databases & Messaging", icon: "🗄️", color: "linear-gradient(135deg,#10b981,#065f46)", items: ["[Database]", "[Database]", "NATS"] },
  { name: "DevOps & Tools", icon: "⚙️", color: "linear-gradient(135deg,#f59e0b,#92400e)", items: ["CI/CD", "Server administration", "Deployment", "[Tool]"] },
];
const ALSO = "Zustand · React Query · Go Fiber · LiveKit · WebSocket · REST APIs · NATS · CI/CD";

const NOTES = [
  { title: "Understand the whole system", date: "Principle 01", body: "Working across every layer early on — frontend, backend, databases, servers — taught me that most problems live <strong>between</strong> components, not inside them. I try to keep the whole picture in mind before changing one piece of it." },
  { title: "Build for the product", date: "Principle 02", body: "Technical decisions should serve the people using the product and the team maintaining the code — not trends. The best architecture is the one your team can run, understand and change." },
  { title: "Reliability is a feature", date: "Principle 03", body: "When people pay for courses and learn on your platform, performance and uptime are part of the experience. Real-time features only feel magical when they don't break." },
  { title: "Grow people, not just code", date: "Principle 04", body: "From mentoring bootcamp students to working with my team today, helping others learn is part of the job. A team that keeps learning keeps shipping." },
  { title: "Personal note", date: "Draft", body: "“[A short personal quote about how you lead or why you build software.]”" },
];

// ---------------------------------------------------------------- APPS
const APPS = {
  readme:     { title: "README.md",        icon: "📄", color: "linear-gradient(135deg,#e2e8f0,#94a3b8)", w: 600, h: 520, desktop: true },
  about:      { title: "About Me",         icon: "👤", color: "linear-gradient(135deg,#a78bfa,#7c5cff)", w: 620, h: 560, desktop: true, dock: true },
  journey:    { title: "My Journey",       icon: "🧭", color: "linear-gradient(135deg,#22d3ee,#3b82f6)", w: 820, h: 580, desktop: true, dock: true },
  experience: { title: "Experience.log",   icon: "💼", color: "linear-gradient(135deg,#64748b,#334155)", w: 640, h: 560, desktop: true, dock: true },
  projects:   { title: "Projects",         icon: "📁", color: "linear-gradient(135deg,#60a5fa,#2563eb)", w: 800, h: 560, desktop: true, dock: true },
  skills:     { title: "System Monitor — Skills", icon: "📊", color: "linear-gradient(135deg,#34d399,#059669)", w: 720, h: 560, desktop: true, dock: true },
  leadership: { title: "Notes — Leadership", icon: "📝", color: "linear-gradient(135deg,#fde047,#f59e0b)", w: 720, h: 500, desktop: true, dock: true },
  contact:    { title: "Mail — New Message", icon: "✉️", color: "linear-gradient(135deg,#38bdf8,#0284c7)", w: 600, h: 520, desktop: true, dock: true },
  terminal:   { title: "Terminal",         icon: "⌨️", color: "linear-gradient(135deg,#1f2937,#030712)", w: 680, h: 440, desktop: true, dock: true },
  settings:   { title: "Settings",         icon: "🎨", color: "linear-gradient(135deg,#f472b6,#a855f7)", w: 520, h: 440, dock: true, extra: true },
  trash:      { title: "Trash",            icon: "🗑️", color: "linear-gradient(135deg,#475569,#1e293b)", w: 520, h: 380, desktop: true },
};

const iconHTML = (a) => `<span class="app-icon" style="background:${a.color}">${a.icon}</span>`;

// Renderers: each returns HTML and can wire events through mount(el, win)
const RENDER = {
  readme: () => `
    <div class="readme">
      <span class="wave">👋</span>
      <h1 class="h1" style="margin-top:10px">Welcome to <span class="grad">${PROFILE.name}</span>OS</h1>
      <p class="p">I'm a software engineer, full-stack developer, and currently <strong>CTO at ${PROFILE.company}</strong>.
      Instead of a regular website, this portfolio is a small operating system — explore it however you like.</p>
      <div class="howto">
        <div><b>🖱 Open apps</b>Double-click desktop icons, or click the dock.</div>
        <div><b>🧭 Start here</b>“My Journey” tells the story in six chapters.</div>
        <div><b>⌨️ Power user?</b>Open Terminal and type <kbd>help</kbd>.</div>
        <div><b>🪟 Windows</b>Drag, resize, double-click the title bar to maximize.</div>
      </div>
      <div class="row">
        <button class="btn primary" data-open="journey">Start the journey →</button>
        <button class="btn" data-open="about">About me</button>
        <a class="btn" href="../classic/index.html">Classic website</a>
      </div>
    </div>`,

  about: () => `
    <div class="about-hero">
      <div class="avatar">${PROFILE.initials}</div>
      <div>
        <p class="label">About this developer</p>
        <h1 class="h1" style="margin-top:6px">${PROFILE.name}</h1>
        <p class="muted" style="margin-top:4px">${PROFILE.role}</p>
      </div>
    </div>
    <dl class="specs">
      <dt>Version</dt><dd>CTO @ ${PROFILE.company}</dd>
      <dt>Origin</dt><dd>A different field in high school → Computer Engineering, ${PROFILE.university}</dd>
      <dt>First boot</dt><dd>[Fall 2020]</dd>
      <dt>Architecture</dt><dd>Full-stack — frontend to infrastructure</dd>
      <dt>Core modules</dt><dd>React · Go · Laravel · LiveKit · NATS</dd>
      <dt>Location</dt><dd>${PROFILE.location}</dd>
    </dl>
    <div class="pad" style="padding-top:0">
      <p class="p">I didn't start in computer science. I found programming at university, learned it by shipping real projects
      on a small team, and grew from frontend intern to building a product from zero — and eventually leading its technology.</p>
      <div class="row">
        <button class="btn primary" data-open="journey">Read my story</button>
        <button class="btn" data-open="contact">Get in touch</button>
      </div>
    </div>`,

  journey: () => `
    <div class="split">
      <aside class="sidebar">
        <p class="side-title">Chapters</p>
        ${CHAPTERS.map((c, i) => `<button class="side-item" data-ch="${i}"><span class="n">0${i + 1}</span>${c.title}</button>`).join("")}
      </aside>
      <section class="main" data-chapter-view></section>
    </div>`,

  experience: () => `
    <div class="log">
      <p class="dim muted" style="margin-bottom:14px">$ tail -f career/experience.log</p>
      ${EXPERIENCE.map((e) => `
        <div class="log-entry">
          <p class="meta">${e.date}${e.current ? '<span class="status">RUNNING</span>' : ""}</p>
          <p class="role">${e.role} <span>@ ${e.at}</span></p>
          <ul>${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>`).join("")}
    </div>`,

  projects: () => {
    const folders = [...new Set(Object.values(PROJECTS).map((p) => p.folder))];
    return `
    <div class="split">
      <aside class="sidebar">
        <p class="side-title">Locations</p>
        <button class="side-item active" data-folder="*">🗂 All Projects</button>
        ${folders.map((f) => `<button class="side-item" data-folder="${f}">📁 ${f}</button>`).join("")}
      </aside>
      <section class="main">
        <div class="ex-toolbar"><span class="crumb" data-crumb>~/projects / <b>All Projects</b></span></div>
        <div data-ex-view></div>
      </section>
    </div>`;
  },

  skills: () => `
    <div class="mon-head">
      <div><p class="label">System Monitor</p><p class="h2" style="margin-top:4px">Running skills</p></div>
      <span class="muted mono" style="font-size:.78rem">${SKILLS.reduce((n, s) => n + s.items.length, 0)} processes</span>
    </div>
    <div class="mon-grid">
      ${SKILLS.map((s) => `
        <div class="mon-card">
          <h3>${iconHTML(s)} ${s.name}</h3>
          ${s.items.map((i) => `<div class="proc ${i.startsWith("[") ? "ph" : ""}"><span class="pdot"></span>${i}</div>`).join("")}
        </div>`).join("")}
    </div>
    <div class="also"><b>Also working with:</b> ${ALSO}</div>`,

  leadership: () => `
    <div class="split">
      <aside class="sidebar">
        ${NOTES.map((n, i) => `<button class="note-item" data-note="${i}"><b>${n.title}</b><small>${n.date}</small></button>`).join("")}
      </aside>
      <section class="main" data-note-view></section>
    </div>`,

  contact: () => `
    <form class="mail" data-mail>
      <div class="mail-field"><label>To:</label><input value="${PROFILE.email}" readonly /></div>
      <div class="mail-field"><label>From:</label><input name="from" placeholder="Your name" /></div>
      <div class="mail-field"><label>Subject:</label><input name="subject" placeholder="Let's build something" /></div>
      <textarea name="body" placeholder="Hi ${PROFILE.name}, …"></textarea>
      <div class="mail-foot">
        <div class="socials">${PROFILE.socials.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}</div>
        <button class="btn primary" type="submit">Send ✈</button>
      </div>
    </form>`,

  terminal: () => `
    <div class="term" data-term>
      <div data-out></div>
      <div class="term-input"><span><span class="pr">guest</span>@<span class="pa">portfolio</span>:~$</span><input data-in autocomplete="off" spellcheck="false" aria-label="Terminal input" /></div>
    </div>`,

  settings: () => `
    <div class="pad">
      <p class="label">Appearance</p>
      <p class="h2" style="margin-top:6px">Wallpaper</p>
      <div class="wall-grid">
        ${["aurora", "midnight", "sunset", "forest"].map((w) => `<button class="wall" data-w="${w}"><span>${w[0].toUpperCase() + w.slice(1)}</span></button>`).join("")}
      </div>
    </div>`,

  trash: () => `
    <div class="pad">
      <p class="label">Trash · 1 item</p>
      <div class="log-entry" style="margin-top:14px">
        <p class="meta">Deleted [2020]</p>
        <p class="role">📄 my-old-career-plan.txt</p>
        <ul><li>Studied a completely different field in high school.</li><li>Then I discovered Computer Engineering. No regrets.</li></ul>
      </div>
      <button class="btn" data-action="restore">Restore</button>
    </div>`,
};

// Per-app behaviours after mount
const MOUNT = {
  journey(el) {
    const view = el.querySelector("[data-chapter-view]");
    const items = el.querySelectorAll("[data-ch]");
    const seen = new Set();
    const show = (i) => {
      seen.add(i);
      const c = CHAPTERS[i];
      items.forEach((b, j) => { b.classList.toggle("active", j === i); b.classList.toggle("done", seen.has(j) && j !== i); });
      view.innerHTML = `
        <div class="chapter">
          <div class="progress">${CHAPTERS.map((_, j) => `<span class="${j <= i ? "on" : ""}"></span>`).join("")}</div>
          <p class="label">Chapter 0${i + 1} / 0${CHAPTERS.length}</p>
          <p class="year grad" style="margin-top:10px">${c.year}</p>
          <h2 class="h1" style="margin-top:10px">${c.title}</h2>
          <p class="p">${c.text}</p>
          <ul>${c.points.map((p) => `<li>${p}</li>`).join("")}</ul>
          <div class="tags">${c.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          ${c.link ? `<div class="row"><button class="btn" data-open="${c.link[0]}">${c.link[1]}</button></div>` : ""}
          <div class="chapter-nav">
            <button class="btn" data-prev ${i === 0 ? "disabled style='opacity:.4'" : ""}>← Previous</button>
            ${i < CHAPTERS.length - 1
              ? `<button class="btn primary" data-next>Next chapter →</button>`
              : `<button class="btn primary" data-open="contact">Let's talk →</button>`}
          </div>
        </div>`;
      view.scrollTop = 0;
      view.querySelector("[data-prev]")?.addEventListener("click", () => i > 0 && show(i - 1));
      view.querySelector("[data-next]")?.addEventListener("click", () => show(i + 1));
      if (i === CHAPTERS.length - 1) toast("🏆 Journey complete", "Thanks for reading my story!");
    };
    items.forEach((b) => b.addEventListener("click", () => show(+b.dataset.ch)));
    el._show = show;
    show(0);
  },

  projects(el) {
    const view = el.querySelector("[data-ex-view]");
    const crumb = el.querySelector("[data-crumb]");
    const side = el.querySelectorAll("[data-folder]");
    const list = (folder) => {
      side.forEach((b) => b.classList.toggle("active", b.dataset.folder === folder));
      crumb.innerHTML = `~/projects / <b>${folder === "*" ? "All Projects" : folder}</b>`;
      const entries = Object.entries(PROJECTS).filter(([, p]) => folder === "*" || p.folder === folder);
      view.innerHTML = `<div class="ex-grid">${entries.map(([id, p]) => `
        <button class="file" data-file="${id}">${iconHTML(p)}<span>${p.name}<br><small class="muted">${p.subtitle.split("·")[0]}</small></span></button>`).join("")}</div>
        <p class="muted" style="font-size:.78rem;padding:0 18px 16px">Double-click (or tap) a file to open it.</p>`;
      view.querySelectorAll("[data-file]").forEach((f) => {
        f.addEventListener("click", () => {
          view.querySelectorAll(".file").forEach((x) => x.classList.remove("selected"));
          f.classList.add("selected");
          if (isMobile()) open(f.dataset.file);
        });
        f.addEventListener("dblclick", () => open(f.dataset.file));
      });
    };
    const open = (id) => {
      const p = PROJECTS[id];
      crumb.innerHTML = `~/projects / ${p.folder} / <b>${p.name}</b>`;
      view.innerHTML = `
        <div class="file-detail">
          <button class="btn" data-back style="margin-bottom:18px">← Back</button>
          <div style="display:flex;gap:16px;align-items:center">${iconHTML(p)}
            <div><p class="label">${p.folder}</p><h2 class="h1" style="margin-top:4px">${p.name}</h2><p class="muted">${p.subtitle}</p></div>
          </div>
          <p class="p">${p.text}</p>
          ${p.features ? `<ul class="feature-list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>` : ""}
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          ${p.url ? `<div class="row"><a class="btn primary" href="${p.url}" target="_blank" rel="noopener">Visit product ↗</a></div>` : ""}
        </div>`;
      view.querySelector("[data-back]").addEventListener("click", () => list(p.folder === "Product" ? "*" : p.folder));
    };
    side.forEach((b) => b.addEventListener("click", () => list(b.dataset.folder)));
    el._open = open;
    list("*");
  },

  leadership(el) {
    const view = el.querySelector("[data-note-view]");
    const items = el.querySelectorAll("[data-note]");
    const show = (i) => {
      items.forEach((b, j) => b.classList.toggle("active", j === i));
      const n = NOTES[i];
      view.innerHTML = `<div class="note-body"><p class="label">${n.date}</p><h2 class="h1" style="margin-top:8px">${n.title}</h2><p class="p">${n.body}</p></div>`;
    };
    items.forEach((b) => b.addEventListener("click", () => show(+b.dataset.note)));
    show(0);
  },

  contact(el) {
    el.querySelector("[data-mail]").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const body = `${f.get("body") || ""}\n\n— ${f.get("from") || ""}`;
      location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(f.get("subject") || "Hello")}&body=${encodeURIComponent(body)}`;
      toast("✉️ Opening your mail app", "Your message is ready to send.");
    });
  },

  settings(el) {
    const mark = () => el.querySelectorAll(".wall").forEach((w) => w.classList.toggle("active", w.dataset.w === desktop.dataset.wallpaper));
    el.querySelectorAll(".wall").forEach((w) => w.addEventListener("click", () => { setWallpaper(w.dataset.w); mark(); }));
    mark();
  },

  trash(el) {
    el.querySelector("[data-action=restore]").addEventListener("click", () =>
      toast("🙅 Restore failed", "Some decisions are final. Computer Engineering it is."));
  },

  terminal(el) { Terminal(el); },
};

// ---------------------------------------------------------------- WINDOW MANAGER
const desktop = document.getElementById("desktop");
const winLayer = document.getElementById("windows");
const mbApp = document.getElementById("mbApp");
const isMobile = () => window.matchMedia("(max-width: 760px)").matches;
const wins = new Map(); // id -> {el, minimized, maximized, prev}
let z = 100;
let cascade = 0;

function openApp(id, opts = {}) {
  const [appId, sub] = id.split(":");
  const app = APPS[appId];
  if (!app) return;
  let w = wins.get(appId);
  if (w) {
    if (w.minimized) restore(appId);
    focus(appId);
  } else {
    w = createWindow(appId, app);
  }
  if (sub && w.el._open) w.el._open(sub);
  if (opts.chapter != null && w.el._show) w.el._show(opts.chapter);
  return w;
}

function createWindow(id, app) {
  const el = document.createElement("div");
  el.className = "window";
  el.dataset.id = id;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", app.title);

  const vw = window.innerWidth, vh = window.innerHeight;
  const width = Math.min(app.w, vw - 40);
  const height = Math.min(app.h, vh - 140);
  const left = Math.max(20, (vw - width) / 2 + (cascade % 6) * 28 - 70);
  const top = Math.max(46, (vh - height) / 2 + (cascade % 6) * 24 - 60);
  cascade++;
  Object.assign(el.style, { width: width + "px", height: height + "px", left: left + "px", top: top + "px" });

  el.innerHTML = `
    <div class="titlebar">
      <div class="tb-btns"><button class="close" aria-label="Close"></button><button class="min" aria-label="Minimize"></button><button class="max" aria-label="Maximize"></button></div>
      <div class="tb-title">${app.title}</div>
    </div>
    <div class="win-body">${RENDER[id]()}</div>
    <div class="resize"></div>`;
  winLayer.appendChild(el);

  const state = { el, minimized: false, maximized: false, prev: null };
  wins.set(id, state);

  el.addEventListener("pointerdown", () => focus(id));
  el.querySelector(".close").addEventListener("click", (e) => { e.stopPropagation(); closeWin(id); });
  el.querySelector(".min").addEventListener("click", (e) => { e.stopPropagation(); minimize(id); });
  el.querySelector(".max").addEventListener("click", (e) => { e.stopPropagation(); toggleMax(id); });
  el.querySelector(".titlebar").addEventListener("dblclick", (e) => { if (!e.target.closest(".tb-btns")) toggleMax(id); });
  makeDraggable(el, state);
  makeResizable(el, state);
  MOUNT[id]?.(el, state);

  focus(id);
  updateDock();
  return state;
}

function focus(id) {
  const w = wins.get(id);
  if (!w) return;
  wins.forEach((o, k) => o.el.classList.toggle("inactive", k !== id));
  w.el.style.zIndex = ++z;
  mbApp.textContent = APPS[id].title.split(" — ")[0];
  if (id === "terminal") setTimeout(() => w.el.querySelector("[data-in]")?.focus(), 0);
}

function closeWin(id) {
  const w = wins.get(id);
  if (!w) return;
  w.el.classList.add("closing");
  wins.delete(id);
  setTimeout(() => w.el.remove(), 160);
  updateDock();
  focusTop();
}

function minimize(id) {
  const w = wins.get(id);
  w.el.classList.add("minimizing");
  w.minimized = true;
  setTimeout(() => { w.el.style.display = "none"; w.el.classList.remove("minimizing"); }, 240);
  focusTop();
}

function restore(id) {
  const w = wins.get(id);
  w.minimized = false;
  w.el.style.display = "";
}

function toggleMax(id) {
  const w = wins.get(id);
  if (isMobile()) return;
  w.el.classList.add("animate-geom");
  if (w.maximized) {
    Object.assign(w.el.style, w.prev);
    w.el.classList.remove("maximized");
  } else {
    w.prev = { left: w.el.style.left, top: w.el.style.top, width: w.el.style.width, height: w.el.style.height };
    Object.assign(w.el.style, { left: "0px", top: "34px", width: "100vw", height: "calc(100vh - 34px)" });
    w.el.classList.add("maximized");
  }
  w.maximized = !w.maximized;
  setTimeout(() => w.el.classList.remove("animate-geom"), 250);
}

function focusTop() {
  let top = null, best = -1;
  wins.forEach((w, k) => { if (!w.minimized && +w.el.style.zIndex > best) { best = +w.el.style.zIndex; top = k; } });
  if (top) focus(top); else mbApp.textContent = "Desktop";
}

function makeDraggable(el, state) {
  const bar = el.querySelector(".titlebar");
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".tb-btns") || isMobile() || e.button !== 0) return;
    if (state.maximized) {
      // un-maximize and keep the cursor proportionally on the bar
      const ratio = e.clientX / window.innerWidth;
      Object.assign(el.style, state.prev);
      el.classList.remove("maximized");
      state.maximized = false;
      el.style.left = e.clientX - el.offsetWidth * ratio + "px";
      el.style.top = "34px";
    }
    const sx = e.clientX - el.offsetLeft, sy = e.clientY - el.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const move = (ev) => {
      el.style.left = Math.min(Math.max(ev.clientX - sx, -el.offsetWidth + 80), window.innerWidth - 80) + "px";
      el.style.top = Math.min(Math.max(ev.clientY - sy, 34), window.innerHeight - 60) + "px";
    };
    const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", up);
  });
}

function makeResizable(el, state) {
  const h = el.querySelector(".resize");
  h.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    if (state.maximized) return;
    const sx = e.clientX, sy = e.clientY, sw = el.offsetWidth, sh = el.offsetHeight;
    h.setPointerCapture(e.pointerId);
    const move = (ev) => {
      el.style.width = Math.max(320, sw + ev.clientX - sx) + "px";
      el.style.height = Math.max(220, sh + ev.clientY - sy) + "px";
    };
    const up = () => { h.removeEventListener("pointermove", move); h.removeEventListener("pointerup", up); };
    h.addEventListener("pointermove", move);
    h.addEventListener("pointerup", up);
  });
}

// ---------------------------------------------------------------- DESKTOP / DOCK
const iconsEl = document.getElementById("desktopIcons");
Object.entries(APPS).filter(([, a]) => a.desktop).forEach(([id, a]) => {
  const b = document.createElement("button");
  b.className = "d-icon";
  b.innerHTML = `${iconHTML(a)}<span>${a.title.split(" — ")[0]}</span>`;
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    iconsEl.querySelectorAll(".d-icon").forEach((x) => x.classList.remove("selected"));
    b.classList.add("selected");
    if (isMobile()) openApp(id);
  });
  b.addEventListener("dblclick", () => openApp(id));
  b.addEventListener("keydown", (e) => { if (e.key === "Enter") openApp(id); });
  iconsEl.appendChild(b);
});

const dock = document.getElementById("dock");
function buildDock() {
  const ids = Object.entries(APPS).filter(([, a]) => a.dock);
  dock.innerHTML = ids.map(([id, a], i) => `
    ${id === "terminal" ? '<span class="dock-sep"></span>' : ""}
    <button class="dock-item ${a.extra ? "extra" : ""}" data-dock="${id}" aria-label="${a.title}">
      <span class="tip">${a.title.split(" — ")[0]}</span>${iconHTML(a)}<span class="run"></span>
    </button>`).join("");
  dock.querySelectorAll("[data-dock]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.dock;
    const w = wins.get(id);
    if (w && !w.minimized && w.el.style.zIndex == z) return minimize(id);
    if (!w) { b.classList.add("bounce"); setTimeout(() => b.classList.remove("bounce"), 500); }
    openApp(id);
  }));
}
function updateDock() {
  dock.querySelectorAll("[data-dock]").forEach((b) => b.classList.toggle("running", wins.has(b.dataset.dock)));
}
buildDock();

// Global [data-open] / [data-action] delegation
document.addEventListener("click", (e) => {
  const o = e.target.closest("[data-open]");
  if (o) { openApp(o.dataset.open); hideMenus(); }
  const a = e.target.closest("[data-action]");
  if (a?.dataset.action === "wallpaper") { cycleWallpaper(); hideMenus(); }
  if (a?.dataset.action === "arrange") { [...wins.keys()].forEach(closeWin); hideMenus(); }
});

// Menus
const osMenu = document.getElementById("osMenu");
const osMenuBtn = document.getElementById("osMenuBtn");
const ctx = document.getElementById("ctx");
function hideMenus() { osMenu.hidden = true; ctx.hidden = true; osMenuBtn.setAttribute("aria-expanded", "false"); }
osMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const open = osMenu.hidden;
  hideMenus();
  osMenu.hidden = !open;
  osMenuBtn.setAttribute("aria-expanded", String(open));
});
desktop.addEventListener("contextmenu", (e) => {
  if (e.target.closest(".window, .dock, .menubar")) return;
  e.preventDefault();
  hideMenus();
  ctx.hidden = false;
  ctx.style.left = Math.min(e.clientX, innerWidth - 230) + "px";
  ctx.style.top = Math.min(e.clientY, innerHeight - 180) + "px";
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".os-menu, .ctx, #osMenuBtn")) hideMenus();
  if (!e.target.closest(".d-icon")) iconsEl.querySelectorAll(".d-icon").forEach((x) => x.classList.remove("selected"));
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideMenus(); });
document.getElementById("rebootBtn").addEventListener("click", () => location.reload());

// Wallpaper
const WALLS = ["aurora", "midnight", "sunset", "forest"];
function setWallpaper(w) { desktop.dataset.wallpaper = w; localStorage.setItem("os-wallpaper", w); }
function cycleWallpaper() { setWallpaper(WALLS[(WALLS.indexOf(desktop.dataset.wallpaper) + 1) % WALLS.length]); }
const savedWall = localStorage.getItem("os-wallpaper");
if (WALLS.includes(savedWall)) desktop.dataset.wallpaper = savedWall;

// Clock
const clock = document.getElementById("clock");
function tick() {
  clock.textContent = new Date().toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" });
}
tick(); setInterval(tick, 15000);

// Toast
const toastEl = document.getElementById("toast");
let toastT;
function toast(title, msg) {
  toastEl.innerHTML = `<b>${title}</b><span class="muted">${msg}</span>`;
  toastEl.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

// ---------------------------------------------------------------- TERMINAL
function Terminal(el) {
  const term = el.querySelector("[data-term]");
  const out = el.querySelector("[data-out]");
  const input = el.querySelector("[data-in]");
  const history = [];
  let hi = 0;
  const strip = (s) => s.replace(/<[^>]+>/g, "");
  const print = (html, cls = "") => {
    const d = document.createElement("div");
    d.className = "line " + cls;
    d.innerHTML = html;
    out.appendChild(d);
    term.scrollTop = term.scrollHeight;
  };
  const appNames = Object.keys(APPS).join(", ");

  const CMDS = {
    help: () => print(
`<span class="hl">Available commands</span>
  <span class="pa">whoami</span>          who is this?
  <span class="pa">journey</span> [1-6]   my story, chapter by chapter
  <span class="pa">experience</span>      roles & responsibilities
  <span class="pa">projects</span>        selected work
  <span class="pa">skills</span>          tech stack
  <span class="pa">contact</span>         how to reach me
  <span class="pa">open</span> &lt;app&gt;      open an app (${appNames})
  <span class="pa">ls</span> · <span class="pa">cat</span> &lt;file&gt;  browse the file system
  <span class="pa">wallpaper</span>       change wallpaper
  <span class="pa">clear</span>           clear the screen
<span class="dim">Tip: ↑/↓ for history, Tab to autocomplete.</span>`),
    whoami: () => print(`<span class="hl">${PROFILE.name}</span> — ${PROFILE.role}\nCurrently CTO @ ${PROFILE.company}. Started coding in [2020].`),
    journey: (n) => {
      if (n) {
        const i = +n - 1;
        if (!CHAPTERS[i]) return print(`journey: no chapter ${n}`, "err");
        const c = CHAPTERS[i];
        print(`<span class="pa">${c.year}</span> <span class="hl">${c.title}</span>\n${strip(c.text)}\n${c.points.map((p) => "  › " + p).join("\n")}`);
        return;
      }
      print(CHAPTERS.map((c, i) => `  <span class="dim">${i + 1}</span>  <span class="pa">${c.year.padEnd(10)}</span> ${c.title}`).join("\n") +
        `\n<span class="dim">Run 'journey 3' for details, or 'open journey'.</span>`);
    },
    experience: () => print(EXPERIENCE.map((e) => `<span class="hl">${e.role}</span> @ ${e.at}  <span class="dim">${e.date}</span>`).join("\n")),
    projects: () => print(Object.entries(PROJECTS).map(([id, p]) => `  <span class="pa">${id.padEnd(10)}</span> ${p.name} — ${p.subtitle}`).join("\n") +
      `\n<span class="dim">Run 'open projects:&lt;id&gt;' to view one.</span>`),
    skills: () => print(SKILLS.map((s) => `<span class="hl">${s.name}</span>\n  ${s.items.join(" · ")}`).join("\n") + `\n<span class="dim">Also: ${ALSO}</span>`),
    contact: () => print(`email   ${PROFILE.email}\n${PROFILE.socials.map(([n, u]) => `${n.padEnd(8)}${u}`).join("\n")}`),
    ls: () => print(`<span class="pa">about.txt</span>  <span class="pa">journey/</span>  <span class="pa">projects/</span>  <span class="pa">skills.json</span>  <span class="pa">contact.txt</span>  <span class="pa">README.md</span>`),
    cat: (f) => {
      const map = { "about.txt": "whoami", "skills.json": "skills", "contact.txt": "contact", "readme.md": "help" };
      const c = map[(f || "").toLowerCase()];
      if (!f) return print("cat: missing file operand", "err");
      if (c) return CMDS[c]();
      print(`cat: ${f}: No such file — try 'ls'`, "err");
    },
    open: (a) => {
      if (!a) return print("usage: open &lt;app&gt;", "err");
      if (!APPS[a.split(":")[0]]) return print(`open: unknown app '${a}'. Apps: ${appNames}`, "err");
      openApp(a); print(`Opening ${a}…`, "dim");
    },
    wallpaper: () => { cycleWallpaper(); print(`Wallpaper → ${desktop.dataset.wallpaper}`, "dim"); },
    clear: () => { out.innerHTML = ""; },
    date: () => print(new Date().toString()),
    echo: (...a) => print(a.join(" ")),
    sudo: (...a) => a.join(" ") === "hire-me"
      ? (print(`<span class="pr">✔ Permission granted.</span> Opening mail…`), openApp("contact"))
      : print("guest is not in the sudoers file. This incident will be reported. 😉", "err"),
    exit: () => closeWin("terminal"),
  };
  CMDS.cd = () => print("This is a portfolio, not a real shell 🙂 Try 'open journey'.", "dim");
  CMDS.rm = () => print("rm: permission denied — my history is read-only.", "err");

  const run = (raw) => {
    const line = raw.trim();
    print(`<span class="pr">guest</span>@<span class="pa">portfolio</span>:~$ ${line.replace(/</g, "&lt;")}`);
    if (!line) return;
    history.push(line); hi = history.length;
    const [cmd, ...args] = line.split(/\s+/);
    const fn = CMDS[cmd.toLowerCase()];
    if (fn) fn(...args);
    else print(`command not found: ${cmd.replace(/</g, "&lt;")} — type 'help'`, "err");
  };

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) input.value = history[--hi]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(history.length, hi + 1); input.value = history[hi] || ""; }
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(CMDS).filter((c) => c.startsWith(input.value));
      if (m.length === 1) input.value = m[0] + " ";
      else if (m.length > 1) print(m.join("  "), "dim");
    }
  });
  term.addEventListener("click", () => { if (!getSelection().toString()) input.focus(); });

  print(`<span class="hl">${PROFILE.name}OS</span> terminal <span class="dim">v1.0</span>`);
  print(`Type <span class="pa">help</span> to see what you can do. Try <span class="pa">sudo hire-me</span>.\n`);
}

// ---------------------------------------------------------------- BOOT
(function boot() {
  const bootEl = document.getElementById("boot");
  const log = document.getElementById("bootLog");
  const bar = document.getElementById("bootBar");
  const steps = [
    "Loading curiosity.sys",
    "Mounting /university/computer-engineering",
    "Compiling C++ & Python fundamentals",
    "Starting frontend.service",
    "Starting backend.service · databases · servers",
    "Initializing product-engineering module",
    "Granting CTO privileges",
  ];
  let i = 0, done = false;
  const finish = () => {
    if (done) return;
    done = true;
    bar.style.width = "100%";
    bootEl.classList.add("done");
    setTimeout(() => bootEl.remove(), 700);
    openApp("readme");
    if (!isMobile()) setTimeout(() => toast("👋 Welcome", "Double-click an icon, or open My Journey to start."), 900);
    document.removeEventListener("keydown", finish);
  };
  bootEl.addEventListener("click", finish);
  document.addEventListener("keydown", finish);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || sessionStorage.getItem("os-booted")) return finish();
  sessionStorage.setItem("os-booted", "1");
  (function step() {
    if (done) return;
    if (i >= steps.length) return setTimeout(finish, 400);
    log.innerHTML += `<span class="ok">[ OK ]</span> ${steps[i]}\n`;
    bar.style.width = ((i + 1) / steps.length) * 100 + "%";
    i++;
    setTimeout(step, 260);
  })();
})();
