require("dotenv").config();
const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const path = require("path");
const cors = require("cors");

const emails = require("./data/emails");
const tasks = require("./data/tasks");
const schedules = require("./data/schedules");

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory users (hashed passwords)
// To add users: run node -e "const b=require('bcryptjs');console.log(b.hashSync('yourpassword',10))"
const USERS = [
  {
    id: 1,
    username: "ms_jadhav",
    email: "ms_jadhav@infosecmail.com",
    displayName: "MJ",
    role: "Data Scientist",
    // password: "infosec2025"
    passwordHash: bcrypt.hashSync("infosec2025", 10)
  },
  {
    id: 2,
    username: "vk_pawar",
    email: "vk_pawar@infosecmail.com",
    displayName: "VP",
    role: "Data Scientist",
    // password: "infosec2025"
    passwordHash: bcrypt.hashSync("infosec2025", 10)
  },
  {
    id: 3,
    username: "s_founder",
    email: "s_founder@infosecmail.com",
    displayName: "SF",
    role: "Founder",
    // password: "infosec2025"
    passwordHash: bcrypt.hashSync("infosec2025", 10)
  }
];

// Trust Render's reverse proxy so secure cookies work over HTTPS
app.set("trust proxy", 1);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: process.env.SESSION_SECRET || "fallback_secret_change_me",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === "production", // Render serves HTTPS via proxy
    httpOnly: true,
    sameSite: "lax",
    maxAge: 8 * 60 * 60 * 1000 // 8 hours
  }
}));

// Auth middleware
function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  return res.status(401).json({ error: "Unauthorized" });
}

// ── Auth Routes ──────────────────────────────────────────────
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Username and password required" });

  const user = USERS.find(u => u.username === username || u.email === username);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: "Invalid credentials" });

  req.session.userId = user.id;
  req.session.username = user.username;
  res.json({ success: true, user: { id: user.id, username: user.username, displayName: user.displayName, email: user.email } });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

app.get("/api/me", requireAuth, (req, res) => {
  const user = USERS.find(u => u.id === req.session.userId);
  if (!user) return res.status(401).json({ error: "Not found" });
  res.json({ id: user.id, username: user.username, displayName: user.displayName, email: user.email, role: user.role || "Data Scientist" });
});

// ── Email Routes ─────────────────────────────────────────────
app.get("/api/emails", requireAuth, (req, res) => {
  const { label, search } = req.query;
  let result = [...emails];
  if (label) result = result.filter(e => e.labels && e.labels.includes(label));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(e =>
      e.subject.toLowerCase().includes(q) ||
      e.fromName.toLowerCase().includes(q) ||
      e.body.toLowerCase().includes(q)
    );
  }
  result.sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json(result);
});

app.get("/api/emails/:id", requireAuth, (req, res) => {
  const email = emails.find(e => e.id === parseInt(req.params.id));
  if (!email) return res.status(404).json({ error: "Not found" });
  res.json(email);
});

app.patch("/api/emails/:id/read", requireAuth, (req, res) => {
  const email = emails.find(e => e.id === parseInt(req.params.id));
  if (!email) return res.status(404).json({ error: "Not found" });
  email.read = true;
  res.json({ success: true });
});

app.patch("/api/emails/:id/star", requireAuth, (req, res) => {
  const email = emails.find(e => e.id === parseInt(req.params.id));
  if (!email) return res.status(404).json({ error: "Not found" });
  email.starred = !email.starred;
  res.json({ starred: email.starred });
});

// ── Tasks Routes ─────────────────────────────────────────────
app.get("/api/tasks", requireAuth, (req, res) => {
  const { week, status } = req.query;
  let result = [...tasks];
  if (week) result = result.filter(t => t.week === week);
  if (status) result = result.filter(t => t.status === status);
  res.json(result);
});

app.patch("/api/tasks/:id", requireAuth, (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Not found" });
  const { status, title, description } = req.body;
  if (status) task.status = status;
  if (title) task.title = title;
  if (description) task.description = description;
  res.json(task);
});

// ── Schedules Routes ─────────────────────────────────────────
app.get("/api/schedules", requireAuth, (req, res) => {
  const { month } = req.query;
  let result = [...schedules];
  if (month) result = result.filter(s => s.date.startsWith(month));
  res.json(result);
});

// ── Serve App ─────────────────────────────────────────────────
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.get("/app", (req, res) => res.sendFile(path.join(__dirname, "public", "app.html")));

app.listen(PORT, () => console.log(`InfoSecMail running on port ${PORT}`));
