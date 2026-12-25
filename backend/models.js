const mongoose = require("mongoose");

const options = { versionKey: false };

function makeModel(name, fields) {
  return mongoose.models[name] || mongoose.model(name, new mongoose.Schema(fields, options));
}

const idField = { type: String, required: true, unique: true, index: true };

const Student = makeModel("Student", {
  id: idField,
  firstName: String,
  lastName: String,
  className: String,
  attendance: Number,
  color: String,
});

const Homework = makeModel("Homework", {
  id: idField,
  title: String,
  subject: String,
  description: String,
  dueDate: String,
  priority: String,
  completed: Boolean,
  createdAt: String,
});

const ScheduleItem = makeModel("ScheduleItem", {
  id: idField,
  day: Number,
  subject: String,
  teacher: String,
  start: String,
  end: String,
  room: String,
});

const NewsItem = makeModel("NewsItem", {
  id: idField,
  title: String,
  body: String,
  category: String,
  date: String,
  author: String,
});

const EnglishResult = makeModel("EnglishResult", {
  id: idField,
  score: Number,
  total: Number,
  correct: Number,
  date: String,
  title: String,
});

const ChatMessage = makeModel("ChatMessage", {
  id: idField,
  role: String,
  content: String,
  createdAt: String,
  subject: String,
});

const TournamentResult = makeModel("TournamentResult", {
  id: idField,
  day: Number,
  studentId: String,
  firstName: String,
  lastName: String,
  group: String,
  score: Number,
  total: Number,
  percent: Number,
  date: String,
  giftWon: Boolean,
});

const StudentResult = makeModel("StudentResult", {
  id: idField,
  studentId: String,
  firstName: String,
  lastName: String,
  className: String,
  subject: String,
  grade: Number,
  comment: String,
  date: String,
  teacher: String,
});

const VideoItem = makeModel("VideoItem", {
  id: idField,
  title: String,
  description: String,
  url: String,
  author: String,
  subject: String,
  date: String,
});

const Meta = makeModel("Meta", {
  key: { type: String, required: true, unique: true },
  currentStudentId: String,
});

module.exports = {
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
};
