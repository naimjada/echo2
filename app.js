const appState = {
  user: null,
  recording: false,
  history: [],
  activity: [
    "Prompt published: Share one learning win this week.",
    "Safety check complete for period 3 uploads.",
    "Teacher feedback posted in Circle: Advisory A."
  ],
  circles: [
    { name: "Advisory A", pending: 4, deadline: "Today 3:30 PM" },
    { name: "Mentor Group", pending: 2, deadline: "Tomorrow 9:00 AM" },
    { name: "Math Support", pending: 1, deadline: "Fri 1:00 PM" }
  ],
  feed: [
    { author: "Maya R.", title: "Checkpoint reflection", verified: true },
    { author: "Mr. Cole", title: "Weekly encouragement", verified: true },
    { author: "Jordan P.", title: "Question on assignment", verified: false },
    { author: "Ari S.", title: "Reading response", verified: true }
  ],
  messages: []
};

const tabs = document.querySelectorAll(".tab");
const panes = document.querySelectorAll(".tab-content");
const circleGrid = document.getElementById("circleGrid");
const feedGrid = document.getElementById("feedGrid");
const activityList = document.getElementById("activityList");
const historyList = document.getElementById("historyList");
const messageList = document.getElementById("messageList");

function logHistory(type, detail) {
  const item = {
    type,
    detail,
    at: new Date().toLocaleString()
  };
  appState.history.unshift(item);
  if (appState.user && appState.user.role === "student" && appState.user.age < 18 && appState.user.guardian) {
    appState.activity.unshift(
      `Guardian digest queued to ${appState.user.guardian} for: ${detail}`
    );
  }
  renderHistory();
  renderActivity();
}

function renderCircles() {
  circleGrid.innerHTML = appState.circles
    .map(
      (c) => `
      <article class="card">
        <strong>${c.name}</strong>
        <p class="muted">${c.pending} prompt response(s) pending</p>
        <span class="badge">Due ${c.deadline}</span>
      </article>`
    )
    .join("");
}

function renderFeed() {
  feedGrid.innerHTML = appState.feed
    .map(
      (f) => `
      <article class="card video-card">
        <div class="video-thumb">vertical video • compact</div>
        <strong>${f.title}</strong>
        <p class="muted">${f.author}</p>
        <span class="badge">${f.verified ? "Safety verified" : "Pending review"}</span>
      </article>`
    )
    .join("");
}

function renderActivity() {
  activityList.innerHTML = appState.activity
    .map((a) => `<li class="card">${a}</li>`)
    .join("");
}

function renderMessages() {
  messageList.innerHTML = appState.messages
    .map(
      (m) => `<li class="card"><strong>${m.sender}</strong><p>${m.text}</p><p class="muted">${m.files}</p></li>`
    )
    .join("");
}

function renderHistory() {
  historyList.innerHTML = appState.history
    .map(
      (h) => `<li class="card"><strong>${h.type}</strong><p>${h.detail}</p><p class="muted">${h.at}</p></li>`
    )
    .join("");
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    panes.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

document.getElementById("authForm").addEventListener("submit", (event) => {
  event.preventDefault();
  appState.user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    role: document.getElementById("role").value,
    enrollment: document.getElementById("enrollment").value,
    age: Number(document.getElementById("age").value || 18),
    guardian: document.getElementById("guardian").value.trim()
  };
  logHistory("auth", `Account created/login for ${appState.user.name} (${appState.user.role}, ${appState.user.enrollment})`);
  appState.activity.unshift(`Welcome ${appState.user.name}! Secure access activated.`);
  renderActivity();
});

document.getElementById("demoUser").addEventListener("click", () => {
  document.getElementById("name").value = "Kai Student";
  document.getElementById("email").value = "kai@student.edu";
  document.getElementById("role").value = "student";
  document.getElementById("age").value = "15";
  document.getElementById("guardian").value = "parent@example.com";
});

document.getElementById("recordBtn").addEventListener("click", () => {
  appState.recording = !appState.recording;
  document.getElementById("recordState").textContent = appState.recording ? "Recording..." : "Saved";
  logHistory("video", appState.recording ? "Recording started" : "Recording ended and uploaded");
});

document.getElementById("messageForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = document.getElementById("messageText").value.trim();
  const files = [...document.getElementById("fileInput").files].map((f) => f.name);
  if (!text && files.length === 0) return;
  const sender = appState.user?.name || "Guest";
  const fileText = files.length ? `Files: ${files.join(", ")}` : "No files attached";
  appState.messages.unshift({ sender, text: text || "(file-only message)", files: fileText });
  logHistory("text", `${sender} sent message: "${text || "(file only)"}". ${fileText}`);
  document.getElementById("messageForm").reset();
  renderMessages();
});

document.getElementById("aiSummaryBtn").addEventListener("click", () => {
  const summary =
    appState.history.length === 0
      ? "No interactions yet. AI mode will summarize once communication begins."
      : `In ${appState.history.length} interactions, the latest activity includes ${appState.history
          .slice(0, 3)
          .map((h) => h.type)
          .join(", ")} entries. The platform remains safety-monitored with immutable logging.`;
  document.getElementById("aiSummaryText").textContent = summary;
  document.getElementById("aiDialog").showModal();
  logHistory("ai-summary", "AI summary generated for recent interactions");
});

document.getElementById("closeAi").addEventListener("click", () => {
  document.getElementById("aiDialog").close();
});

renderCircles();
renderFeed();
renderActivity();
renderMessages();
renderHistory();
