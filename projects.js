// Project pop-ups. Edit the PROJECTS list to change what each one shows.
// `screen` is a home-screen concept drawn in HTML with sample data, not a real screenshot.
// To show a real one instead, replace `screen` with `image` (see the temple project).
(() => {
  const repeat = (count, html) => Array.from({ length: count }, (_, i) => html(i)).join("");

  const PROJECTS = [
    {
      id: "proposal",
      title: "Automated Proposal Generator",
      kicker: "AI × Productivity",
      summary: "Turns a meeting recording into a structured client proposal, cutting down the manual writing.",
      accent: "#c4f36a",
      app: "Proposal Generator",
      screen: `
        <div class="ui-split">
          <div class="ui-stack">
            <div class="ui-panel"><small>Meeting recording</small><b>client-call.mp3</b>
              <div class="ui-wave">${repeat(34, (i) => `<i style="height:${20 + ((i * 37) % 80)}%"></i>`)}</div></div>
            <div class="ui-panel"><small>Transcript</small>
              <p><b>Client</b> We need online booking before the next season.</p>
              <p><b>You</b> We can start with web, then add mobile.</p></div>
            <span class="ui-btn">Generate proposal</span>
          </div>
          <div class="ui-paper"><small>Draft proposal</small><b>Online Booking Platform</b>
            <em>1. Objective</em><u></u><u style="width:80%"></u>
            <em>2. Scope of work</em><u></u><u style="width:92%"></u><u style="width:64%"></u>
            <em>3. Timeline</em><u style="width:74%"></u></div>
        </div>`,
      steps: ["Add the meeting audio", "Sarvam AI turns speech into text", "An LLM reads the transcript", "A structured proposal comes out"],
      features: ["Works straight from a meeting recording", "Speech-to-text transcription", "Proposals with a clear structure", "Less manual effort after each meeting"],
      tools: [["Python", "Connects the steps"], ["Sarvam AI", "Speech-to-text"], ["LLM", "Writes the proposal"]],
      fact: "Sarvam AI is an Indian company that builds speech and language models for Indian languages.",
    },
    {
      id: "solar",
      title: "Solar Lead Assistant",
      kicker: "Conversational AI",
      summary: "An LLM assistant for solar businesses that talks to prospects, answers their questions and captures lead details for the sales team.",
      accent: "#ffc857",
      app: "Solar Lead Assistant",
      screen: `
        <div class="ui-split">
          <div class="ui-panel ui-chat"><small>Chat</small>
            <p class="me">How much roof space do I need for 3 kW?</p>
            <p>Roughly 300 sq ft of shade-free roof. Is this for a home or a business?</p>
            <p class="me">Home, in Kollam.</p>
            <p>Great! Can I take your name so our team can call you?</p>
            <span class="ui-input">Ask about solar…</span></div>
          <div class="ui-stack">
            <div class="ui-panel"><small>New lead</small><b>Sample Customer</b>
              <dl><dt>Type</dt><dd>Home</dd><dt>Location</dt><dd>Kollam</dd><dt>System</dt><dd>3 kW</dd></dl></div>
            <span class="ui-btn">Send to sales</span>
          </div>
        </div>`,
      steps: ["A prospect asks a question", "The LLM answers it", "The chat collects lead details", "The sales team follows up"],
      features: ["Answers solar questions in chat", "Engages prospects in conversation", "Captures lead details", "Hands leads to the sales team"],
      tools: [["LLM", "Runs the conversation"]],
      fact: "Solar panels make less power as they get hotter, so the hottest day isn’t always the best one.",
    },
    {
      id: "temple",
      title: "Temple LLM",
      kicker: "RAG Assistant",
      status: "In development",
      summary: "A mobile assistant for temples. Ask for an offering in everyday language and it prepares the booking; it’s also being built to answer questions from curated temple content.",
      accent: "#ff9f6b",
      app: "Temple Assistant",
      image: {
        src: "assets/temple-app.webp",
        width: 466,
        height: 1037,
        alt: "Temple app chat screen: a typed request for a Ganapathy Homam becomes a booking for ₹375, ready to confirm",
      },
      steps: ["Type the request, or hold the mic to speak", "The assistant picks out the name, star, offering and date", "It shows the amount to collect", "Check the details and confirm"],
      features: ["Chat and voice input", "Understands Malayalam typed in English letters", "Books vazhipadu (temple offerings)", "Receipts inside the app", "Answers on history, rituals, timings and FAQs"],
      tools: [["LLM", "Understands requests"], ["RAG", "Grounds answers in temple content"]],
      fact: "The name “RAG” comes from a 2020 research paper. It works like an open-book exam: look it up first, then answer.",
    },
    {
      id: "church",
      title: "Church Management System",
      kicker: "Client Platform · Druv 360",
      status: "Completed",
      summary: "One system for a church’s financial records, bills, receipts, family details and reports.",
      accent: "#8fb8ff",
      app: "Church Management",
      screen: `
        <div class="ui-side">
          <div class="ui-menu"><b>Dashboard</b><span>Families</span><span>Receipts</span><span>Bills</span></div>
          <div class="ui-stack">
            <div class="ui-tiles"><div class="ui-panel"><small>Families</small><b>248</b></div><div class="ui-panel"><small>Receipts</small><b>₹84,500</b></div><div class="ui-panel"><small>Bills</small><b>₹31,200</b></div></div>
            <div class="ui-panel"><small>Recent receipts</small>
              <div class="ui-row"><span>R-104 · Family A</span><b>₹2,000</b></div>
              <div class="ui-row"><span>R-103 · Family B</span><b>₹1,500</b></div>
              <div class="ui-row"><span>R-102 · Family C</span><b>₹500</b></div></div>
          </div>
        </div>`,
      steps: ["Staff use the React screens", "Django handles the logic", "PostgreSQL stores the records", "Reports bring it together"],
      features: ["Financial records and bills", "Receipts", "Family details", "Reports"],
      tools: [["React.js", "Frontend"], ["Python / Django", "Backend"], ["PostgreSQL", "Database"]],
      fact: "PostgreSQL grew out of a project started at UC Berkeley in 1986, so it’s older than the web.",
    },
    {
      id: "cineflix",
      title: "Cineflix",
      kicker: "Streaming Platform",
      summary: "A subscription movie streaming platform with online payments and OTP verification.",
      accent: "#ff7587",
      app: "Cineflix",
      screen: `
        <div class="ui-hero"><small>Featured</small><b class="ui-title">Midnight Monsoon</b><p>Sample film · Drama</p><span class="ui-btn">▶ Play</span></div>
        <small>Trending now</small>
        <div class="ui-posters">${["Red Tide", "Orbit", "The Ferry", "Paper Sky", "Night Bus"].map((name, i) => `<div style="--h:${i * 67 + 340}"><span>${name}</span></div>`).join("")}</div>`,
      steps: ["Sign up", "Verify with a Twilio OTP", "Subscribe through Razorpay", "Start watching"],
      features: ["Subscription-based streaming", "Razorpay payments", "OTP user verification", "Bootstrap interface"],
      tools: [["Python / Django", "Backend"], ["MySQL", "Database"], ["Razorpay", "Payments"], ["Twilio", "OTP verification"], ["Bootstrap", "Interface"], ["JavaScript", "Interactions"]],
      fact: "Razorpay counts money in paise, so ₹199 is sent as 19900. Forgetting that is a classic bug.",
    },
    {
      id: "food",
      title: "Food Delivery with Live Tracking",
      kicker: "Commerce × Maps",
      summary: "Browse restaurants, fill a cart, pay online and follow the order on a live map.",
      accent: "#79dce4",
      app: "Food Delivery",
      screen: `
        <div class="ui-split">
          <div class="ui-stack"><span class="ui-input">Search restaurants…</span>
            <div class="ui-panel ui-row"><span>🍛 Spice Kitchen</span><b>25 min</b></div>
            <div class="ui-panel ui-row"><span>🍕 Pizza Corner</span><b>30 min</b></div>
            <div class="ui-panel ui-row"><span>🥗 Green Bowl</span><b>20 min</b></div>
            <span class="ui-btn">View cart · 2 items</span></div>
          <div class="ui-map"><svg viewBox="0 0 200 180" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60H200M0 125H200M60 0V180M140 0V180" /><path class="route" d="M30 150L60 125H140V60L172 32" /></svg>
            <span style="left:6%;bottom:5%">Restaurant</span><span style="right:6%;top:5%">You</span><span class="rider" style="left:65%;top:45%">🛵</span></div>
        </div>`,
      steps: ["Pick a restaurant", "Add food to the cart", "Pay with Razorpay", "Track the order on the map"],
      features: ["Restaurant browsing", "Cart and online ordering", "Razorpay payments", "Live location tracking"],
      tools: [["Python / Django", "Backend"], ["MySQL", "Database"], ["Leaflet", "Live map"], ["Razorpay", "Payments"], ["Bootstrap", "Interface"], ["JavaScript", "Interactions"], ["Git", "Version control"]],
      fact: "Leaflet, the map library used here, is open source and was created by Ukrainian developer Volodymyr Agafonkin.",
    },
    {
      id: "tutor",
      title: "Online Private Tutor",
      kicker: "Learning Platform",
      summary: "Connects students with tutors for personalised learning, with scheduling and course tracking.",
      accent: "#b2a1ff",
      app: "Online Private Tutor",
      screen: `
        <div class="ui-center"><b class="ui-title">Find your tutor</b><span class="ui-input">Subject or tutor name…</span></div>
        <div class="ui-tiles">${["Maths", "Physics", "English"].map((subject) => `<div class="ui-panel ui-tutor"><i>${subject[0]}</i><b>${subject}</b><small>Sample tutor</small><span class="ui-btn">Book</span></div>`).join("")}</div>
        <div class="ui-panel ui-row"><span>Next class · Maths</span><b>Today, 5:00 PM</b></div>`,
      steps: ["A student signs in", "Finds a tutor", "Schedules a class", "Tracks the course"],
      features: ["Connects students and tutors", "Scheduling and course tracking", "Secure authentication", "Responsive interface"],
      tools: [["Python / Django", "Backend"], ["SQL", "Data models"], ["HTML / CSS", "Interface"], ["JavaScript", "Interactions"]],
      fact: "Django was built at a newspaper in Kansas and named after the jazz guitarist Django Reinhardt.",
    },
  ];

  const dialog = document.querySelector("#project-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const body = dialog.querySelector(".project-body");
  const PREFIX = "#project-";
  const fromHash = () => PROJECTS.find((project) => PREFIX + project.id === location.hash);

  // A real screenshot (`image`) if the project has one, otherwise the drawn concept (`screen`).
  function figure(project) {
    if (project.image) {
      const { src, width, height, alt } = project.image;
      return `<div class="project-shot"><img src="${src}" width="${width}" height="${height}" alt="${alt}"></div>
        <figcaption>App screenshot</figcaption>`;
    }
    return `<div class="ui" role="img" aria-label="Home screen concept for ${project.title}">
          <div class="ui-bar"><i></i><i></i><i></i><span>${project.app}</span></div>
          <div class="ui-body">${project.screen}</div>
        </div>
        <figcaption>Home screen concept with sample data</figcaption>`;
  }

  function render(project) {
    const index = PROJECTS.indexOf(project);
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    const list = (items) => items.map((item) => `<li>${item}</li>`).join("");
    dialog.style.setProperty("--accent", project.accent);
    dialog.querySelector(".project-kicker").textContent =
      `${String(index + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")} — ${project.kicker}`;
    body.innerHTML = `
      <h2 id="project-title">${project.title}${project.status ? ` <span class="project-status">${project.status}</span>` : ""}</h2>
      <p class="project-summary">${project.summary}</p>
      <figure class="project-figure">
        ${figure(project)}
      </figure>
      <div class="project-grid">
        <section><h3>How it works</h3><ol class="project-steps">${list(project.steps)}</ol></section>
        <section><h3>Key features</h3><ul class="project-features">${list(project.features)}</ul></section>
      </div>
      <section><h3>Tools &amp; technologies</h3><ul class="project-tools">${project.tools.map(([name, role]) => `<li><b>${name}</b><span>${role}</span></li>`).join("")}</ul></section>
      <aside class="project-fact"><h3>Interesting fact</h3><p>${project.fact}</p></aside>
      <div class="project-foot">
        <a class="text-link" href="mailto:abhiabhi6204@gmail.com?subject=${encodeURIComponent(`About ${project.title}`)}">Ask me about this <span aria-hidden="true">↗</span></a>
        <button class="button button-primary project-next" type="button" data-next="${next.id}">Next: ${next.title} <span aria-hidden="true">→</span></button>
      </div>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  // The address bar decides what is open, so the phone's Back button closes a project
  // and each project has its own shareable link.
  function sync() {
    const project = fromHash();
    if (project) render(project);
    else if (dialog.open) dialog.close();
  }

  function clearHash() {
    history.replaceState(null, "", location.pathname + location.search);
  }

  function closeProject() {
    if (history.state?.project) {
      history.back();
    } else {
      clearHash();
      sync();
    }
  }

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      history.pushState({ project: true }, "", PREFIX + button.dataset.project);
      sync();
    });
  });

  dialog.addEventListener("click", (event) => {
    const next = event.target.closest("[data-next]");
    if (next) {
      history.replaceState(history.state, "", PREFIX + next.dataset.next);
      sync();
      dialog.querySelector(".project-close").focus();
    } else if (event.target === dialog || event.target.closest(".project-close")) {
      closeProject();
    }
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeProject();
  });
  // Browsers may force a dialog shut; keep the address in step.
  dialog.addEventListener("close", () => {
    if (fromHash()) clearHash();
  });
  window.addEventListener("popstate", sync);
  if (fromHash()) {
    document.querySelector("#work").scrollIntoView({ behavior: "instant" });
    sync();
  }
})();
