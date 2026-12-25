const express = require("express");
const mongoose = require("mongoose");
const {
  Student,
  Homework,
  ScheduleItem,
  NewsItem,
  EnglishResult,
  ChatMessage,
  TournamentResult,
  VideoItem,
  StudentResult,
  Meta,
} = require("./models");
const { buildSeed, ACADEMY_STUDENTS } = require("./seedData");

const router = express.Router();

const GRADES = ["1", "2", "3", "4", "5"];
const GROUP_NAMES = ["Oxford", "Stanford", "Academy"];
const STUDENT_CODE = "STUDENT360";
const TEACHER_ADMIN_NAME = "aqilbek";
const TEACHER_ADMIN_CODE = "1234";

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const clean = (doc) => {
  const { _id, __v, ...rest } = doc;
  return rest;
};
const pick = (obj, fields) =>
  Object.fromEntries(fields.filter((f) => obj && obj[f] !== undefined).map((f) => [f, obj[f]]));

function normalize(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function tokens(value) {
  return value
    .trim()
    .replace(/[‘’ʼ´`]/g, "'")
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

function findAcademyStudent(firstName, lastName) {
  const entered = tokens(`${firstName} ${lastName}`);
  if (entered.length === 0) return undefined;
  const sortedEntered = [...entered].sort().join(" ");
  const exact = ACADEMY_STUDENTS.find((student) => {
    const entry = tokens(`${student.lastName} ${student.firstName}`);
    if (entry.length === 1) return entered.includes(entry[0]);
    return [...entry].sort().join(" ") === sortedEntered;
  });
  if (exact) return exact;
  if (entered.length !== 1) return undefined;
  const byFirstName = ACADEMY_STUDENTS.filter((s) => tokens(s.firstName)[0] === entered[0]);
  return byFirstName.length === 1 ? byFirstName[0] : undefined;
}

async function seedDatabase() {
  const seed = buildSeed();
  await Promise.all([
    Student.deleteMany({}),
    Homework.deleteMany({}),
    ScheduleItem.deleteMany({}),
    NewsItem.deleteMany({}),
    EnglishResult.deleteMany({}),
    ChatMessage.deleteMany({}),
    TournamentResult.deleteMany({}),
    VideoItem.deleteMany({}),
    StudentResult.deleteMany({}),
    Meta.deleteMany({}),
  ]);
  await Student.insertMany(seed.students);
  await Homework.insertMany(seed.homework);
  await ScheduleItem.insertMany(seed.schedule);
  await NewsItem.insertMany(seed.news);
  await EnglishResult.insertMany(seed.englishResults);
  await ChatMessage.insertMany(seed.chat);
  await TournamentResult.insertMany(seed.tournamentResults);
  if (seed.videos?.length) await VideoItem.insertMany(seed.videos);
  if (seed.results?.length) await StudentResult.insertMany(seed.results);
  await Meta.create({ key: "state", currentStudentId: seed.currentStudentId });
}

async function getData() {
  const studentCount = await Student.countDocuments();
  if (studentCount === 0) {
    await seedDatabase();
  }
  const [students, homework, schedule, news, englishResults, chat, tournamentResults, videos, results, meta] = await Promise.all([
    Student.find().select("-_id -__v").lean(),
    Homework.find().select("-_id -__v").lean(),
    ScheduleItem.find().select("-_id -__v").lean(),
    NewsItem.find().select("-_id -__v").lean(),
    EnglishResult.find().select("-_id -__v").lean(),
    ChatMessage.find().select("-_id -__v").lean(),
    TournamentResult.find().select("-_id -__v").lean(),
    VideoItem.find().select("-_id -__v").lean(),
    StudentResult.find().select("-_id -__v").lean(),
    Meta.findOne({ key: "state" }).lean(),
  ]);
  schedule.sort((a, b) => a.day - b.day || String(a.start).localeCompare(String(b.start)));
  chat.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  tournamentResults.sort((a, b) => a.day - b.day || b.score - a.score);
  videos.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  results.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return {
    version: 4,
    students,
    homework,
    schedule,
    news,
    englishResults,
    chat,
    tournamentResults,
    videos,
    results,
    currentStudentId: meta?.currentStudentId || students[0]?.id || "",
  };
}

router.get(
  "/health",
  wrap(async (req, res) => {
    res.json({ ok: true, dbConnected: mongoose.connection.readyState === 1 });
  }),
);

router.get(
  "/data",
  wrap(async (req, res) => {
    res.json(await getData());
  }),
);

router.post(
  "/reset",
  wrap(async (req, res) => {
    await seedDatabase();
    res.json(await getData());
  }),
);

// --- Homework ---
router.post(
  "/homework",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "title", "subject", "description", "dueDate", "priority", "completed", "createdAt"]);
    await Homework.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.patch(
  "/homework/:id/toggle",
  wrap(async (req, res) => {
    const item = await Homework.findOne({ id: req.params.id });
    if (item) {
      item.completed = !item.completed;
      await item.save();
    }
    res.json({ ok: true });
  }),
);
router.delete(
  "/homework/:id",
  wrap(async (req, res) => {
    await Homework.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  }),
);

// --- News ---
router.post(
  "/news",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "title", "body", "category", "date", "author"]);
    await NewsItem.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.delete(
  "/news/:id",
  wrap(async (req, res) => {
    await NewsItem.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  }),
);

// --- Schedule ---
router.post(
  "/schedule",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "day", "subject", "teacher", "start", "end", "room"]);
    await ScheduleItem.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.put(
  "/schedule/:id",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "day", "subject", "teacher", "start", "end", "room"]);
    await ScheduleItem.findOneAndUpdate({ id: req.params.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.delete(
  "/schedule/:id",
  wrap(async (req, res) => {
    await ScheduleItem.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  }),
);

// --- Students ---
router.post(
  "/students",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "firstName", "lastName", "className", "attendance", "color"]);
    await Student.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.put(
  "/students/:id",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "firstName", "lastName", "className", "attendance", "color"]);
    await Student.findOneAndUpdate({ id: req.params.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.delete(
  "/students/:id",
  wrap(async (req, res) => {
    await Student.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  }),
);

// --- Joriy o'quvchi ---
router.post(
  "/state/current",
  wrap(async (req, res) => {
    await Meta.findOneAndUpdate(
      { key: "state" },
      { key: "state", currentStudentId: req.body?.studentId || "" },
      { upsert: true },
    );
    res.json({ ok: true });
  }),
);

// --- English natijalari ---
router.post(
  "/english-results",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "score", "total", "correct", "date", "title"]);
    await EnglishResult.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    const all = await EnglishResult.find().sort({ date: 1 }).select("id").lean();
    if (all.length > 20) {
      await EnglishResult.deleteMany({ id: { $in: all.slice(0, all.length - 20).map((r) => r.id) } });
    }
    res.json({ ok: true });
  }),
);

// --- Turnir kuni (butun kun jadvali almashtiriladi) ---
router.put(
  "/tournament/day/:day",
  wrap(async (req, res) => {
    const day = Number(req.params.day);
    const rows = Array.isArray(req.body?.rows) ? req.body.rows : [];
    await TournamentResult.deleteMany({ day });
    if (rows.length > 0) {
      await TournamentResult.insertMany(
        rows.map((r) => pick(r, ["id", "day", "studentId", "firstName", "lastName", "group", "score", "total", "percent", "date", "giftWon"])),
      );
    }
    res.json({ ok: true });
  }),
);

// --- Suhbat ---
router.post(
  "/chat",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "role", "content", "createdAt", "subject"]);
    await ChatMessage.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.put(
  "/chat",
  wrap(async (req, res) => {
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    await ChatMessage.deleteMany({});
    if (messages.length > 0) {
      await ChatMessage.insertMany(messages.map((m) => pick(m, ["id", "role", "content", "createdAt", "subject"])));
    }
    res.json({ ok: true });
  }),
);

// --- Videolar ---
router.post(
  "/videos",
  wrap(async (req, res) => {
    const item = pick(req.body, ["id", "title", "description", "url", "author", "subject", "date"]);
    await VideoItem.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.delete(
  "/videos/:id",
  wrap(async (req, res) => {
    await VideoItem.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  }),
);

// --- O'quvchilar natijalari (o'qituvchi yozadi) ---
router.post(
  "/results",
  wrap(async (req, res) => {
    const item = pick(req.body, [
      "id", "studentId", "firstName", "lastName", "className",
      "subject", "grade", "comment", "date", "teacher",
    ]);
    await StudentResult.findOneAndUpdate({ id: item.id }, item, { upsert: true });
    res.json({ ok: true });
  }),
);
router.delete(
  "/results/:id",
  wrap(async (req, res) => {
    await StudentResult.deleteOne({ id: req.params.id });
    res.json({ ok: true });
  }),
);

// --- Kirish (kodlar faqat serverda) ---
router.post(
  "/auth/login",
  wrap(async (req, res) => {
    const group = normalize(req.body?.group);
    const firstName = normalize(req.body?.firstName);
    const lastName = normalize(req.body?.lastName);
    const code = typeof req.body?.code === "string" ? req.body.code.trim().toUpperCase() : "";

    if (firstName.toLocaleLowerCase() === TEACHER_ADMIN_NAME && code === TEACHER_ADMIN_CODE) {
      return res.json({
        session: { role: "admin", group: group || "Admin", firstName: "Aqilbek", lastName },
      });
    }

    const parts = group.split(/\s+/).filter(Boolean);
    const grade = parts[0] && GRADES.includes(parts[0]) ? parts[0] : "";
    const groupName = (grade ? parts.slice(1) : parts).join(" ");
    const canonicalGroup = GROUP_NAMES.find((g) => g.toLocaleLowerCase() === groupName.toLocaleLowerCase());

    if (!firstName) {
      return res.status(400).json({ error: "Ismni kiriting." });
    }
    if (!grade && !canonicalGroup) {
      return res.status(400).json({ error: "Sinf yoki guruhni tanlang: 1–5 sinf yoxud Oxford/Stanford/Academy." });
    }
    if (code !== STUDENT_CODE) {
      return res.status(400).json({ error: "Kod noto'g'ri." });
    }

    const compositeGroup =
      grade && canonicalGroup ? `${grade} ${canonicalGroup}` : canonicalGroup || `${grade}-sinf`;

    if (canonicalGroup === "Academy") {
      const student = findAcademyStudent(firstName, lastName);
      if (!student) {
        return res.status(400).json({
          error: "Ism topilmadi. Academy ro'yxatida bunday o'quvchi yo'q — familiyani ham kiritib ko'ring.",
        });
      }
      return res.json({
        session: { role: "student", group: compositeGroup, firstName: student.firstName, lastName: student.lastName },
      });
    }

    return res.json({ session: { role: "student", group: compositeGroup, firstName, lastName } });
  }),
);

// --- AI o'qituvchi ---
const SYSTEM_PROMPT = `Sen "My Dream AI" maktab platformasidagi AI o'qituvchisan.

Qoidalar:
- Barcha javoblaring FAQAT o'zbek tilida bo'lishi shart.
- O'quvchi uchun tushunarli, qadam-baqadam va misollar bilan tushuntir.
- Matematika, ingliz tili, fizika, kimyo, biologiya, informatika, tarix va umumiy ta'lim mavzularida yordam ber.
- Javoblar qisqa, aniq va rag'batlantiruvchi bo'lsin.
- Markdown ishlatma; oddiy matn va raqamlangan ro'yxatlar ishlat.`;

router.get("/ai", (req, res) => {
  const key = process.env.OPENAI_API_KEY;
  res.json({
    demo: !key,
    model: key ? process.env.OPENAI_MODEL || "gpt-4o-mini" : "demo-local",
  });
});

router.post(
  "/ai",
  wrap(async (req, res) => {
    const message = typeof req.body?.message === "string" ? req.body.message.trim().slice(0, 4000) : "";
    if (!message) {
      return res.status(400).json({ error: "Savol bo'sh bo'lishi mumkin emas" });
    }
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      // Frontend demo javobni lokal generatsiya qiladi.
      return res.json({ demo: true, reply: null });
    }
    const history = Array.isArray(req.body?.history)
      ? req.body.history
          .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
          .slice(-10)
          .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }))
      : [];
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        signal: controller.signal,
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          temperature: 0.6,
          max_tokens: 700,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history, { role: "user", content: message }],
        }),
      });
      if (!response.ok) throw new Error(`OpenAI xatosi: ${response.status}`);
      const json = await response.json();
      const content = json.choices?.[0]?.message?.content?.trim();
      if (!content) throw new Error("Bo'sh javob olindi");
      return res.json({ demo: false, reply: { content, subject: "AI" } });
    } catch {
      return res.json({ demo: true, fallback: true, reply: null });
    } finally {
      clearTimeout(timeout);
    }
  }),
);

module.exports = { router, seedDatabase };
