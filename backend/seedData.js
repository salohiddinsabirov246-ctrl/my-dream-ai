function dateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const COLORS = [
  "from-blue-500 to-indigo-600",
  "from-violet-500 to-fuchsia-600",
  "from-cyan-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
];

// Academy guruhi ro'yxati (frontend lib/roster.ts bilan bir xil).
const ACADEMY_STUDENTS = [
  { firstName: "Shoxista", lastName: "Xojamuradova" },
  { firstName: "Diora", lastName: "Yuldasheva" },
  { firstName: "Sabrina", lastName: "Sharipova" },
  { firstName: "Mohina", lastName: "" },
  { firstName: "Diana", lastName: "" },
  { firstName: "Asadbek", lastName: "" },
  { firstName: "Odilbek", lastName: "" },
  { firstName: "Rasul", lastName: "" },
  { firstName: "Osio", lastName: "Berdumuradova" },
  { firstName: "Zuhriddin", lastName: "Ozodov" },
  { firstName: "Salohiddin", lastName: "" },
  { firstName: "Dilshod", lastName: "" },
  { firstName: "Nurlibek", lastName: "Yusupov" },
  { firstName: "Tolqin", lastName: "" },
  { firstName: "Abdujalil", lastName: "" },
  { firstName: "Bobur", lastName: "" },
  { firstName: "Quvonch", lastName: "" },
  { firstName: "Kamron", lastName: "" },
  { firstName: "Suhrob", lastName: "Ibadullayev" },
  { firstName: "Suhrob", lastName: "Xajiboyev" },
  { firstName: "Muhammadali", lastName: "" },
  { firstName: "Bekzod", lastName: "" },
  { firstName: "Navroz", lastName: "" },
];

const BOTS = [
  ["Bekzod", "Aliyev", "8-A"],
  ["Malika", "Toshmatova", "8-B"],
  ["Diyor", "Rahmatov", "7-A"],
  ["Sabina", "Yusupova", "9-B"],
  ["Jasur", "Qoraev", "8-A"],
  ["Nilufar", "Saidova", "7-B"],
  ["Ozod", "Ergashev", "9-A"],
  ["Dildora", "Nazarova", "8-B"],
  ["Firdavs", "Umarov", "7-A"],
  ["Shaxnoza", "Ibrohimova", "9-B"],
];

function buildSeed() {
  const mondayOffset = -((new Date().getDay() + 6) % 7);

  const tournamentResults = Array.from({ length: 7 }, (_, dayIdx) => {
    const day = dayIdx + 1;
    const rows = BOTS.map(([firstName, lastName, group], i) => {
      const score = 40 + ((day * 7 + i * 5) % 19);
      return {
        id: `bot-${day}-${i}`,
        day,
        studentId: `bot-${i}`,
        firstName,
        lastName,
        group,
        score,
        total: 60,
        percent: Math.round((score / 60) * 100),
        date: dateOffset(mondayOffset + dayIdx),
        giftWon: false,
      };
    });
    const best = rows.reduce((a, b) => (b.score > a.score ? b : a));
    return rows.map((r) => ({ ...r, giftWon: r.id === best.id }));
  }).flat();

  return {
    currentStudentId: "st-1",
    students: [
      { id: "st-1", firstName: "Aziza", lastName: "Karimova", className: "8-A", attendance: 96, color: "from-blue-500 to-indigo-600" },
      { id: "st-2", firstName: "Bekzod", lastName: "Aliyev", className: "8-A", attendance: 91, color: "from-violet-500 to-fuchsia-600" },
      { id: "st-3", firstName: "Malika", lastName: "Toshmatova", className: "8-B", attendance: 98, color: "from-cyan-500 to-blue-600" },
      { id: "st-4", firstName: "Diyor", lastName: "Rahmatov", className: "7-A", attendance: 88, color: "from-emerald-500 to-teal-600" },
      { id: "st-5", firstName: "Sabina", lastName: "Yusupova", className: "9-B", attendance: 94, color: "from-amber-500 to-orange-600" },
      ...ACADEMY_STUDENTS.map((s, i) => ({
        id: `academy-${i + 1}`,
        firstName: s.firstName,
        lastName: s.lastName,
        className: "Academy",
        attendance: 95,
        color: COLORS[i % COLORS.length],
      })),
    ],
    homework: [],
    schedule: [
      { id: "sch-1", day: 0, subject: "Matematika", teacher: "M. Abdullayeva", start: "08:30", end: "09:45", room: "204" },
      { id: "sch-2", day: 0, subject: "Ingliz tili", teacher: "D. Sodiqova", start: "10:00", end: "11:15", room: "112" },
      { id: "sch-3", day: 0, subject: "Fizika", teacher: "A. Rahimov", start: "11:30", end: "12:45", room: "305" },
      { id: "sch-4", day: 1, subject: "O'zbek tili", teacher: "N. Ergasheva", start: "08:30", end: "09:45", room: "201" },
      { id: "sch-5", day: 1, subject: "Biologiya", teacher: "S. Qodirova", start: "10:00", end: "11:15", room: "310" },
      { id: "sch-6", day: 1, subject: "Informatika", teacher: "B. Jalilov", start: "11:30", end: "12:45", room: "Kompyuter xonasi" },
      { id: "sch-7", day: 2, subject: "Ingliz tili", teacher: "D. Sodiqova", start: "10:00", end: "11:15", room: "112" },
      { id: "sch-8", day: 2, subject: "Matematika", teacher: "M. Abdullayeva", start: "08:30", end: "09:45", room: "204" },
      { id: "sch-9", day: 2, subject: "Tarix", teacher: "O. Xasanov", start: "11:30", end: "12:45", room: "108" },
      { id: "sch-10", day: 3, subject: "Kimyo", teacher: "G. Nilufar", start: "08:30", end: "09:45", room: "306" },
      { id: "sch-11", day: 3, subject: "Matematika", teacher: "M. Abdullayeva", start: "10:00", end: "11:15", room: "204" },
      { id: "sch-12", day: 3, subject: "Geografiya", teacher: "R. Ahmedov", start: "11:30", end: "12:45", room: "207" },
      { id: "sch-13", day: 4, subject: "Ingliz tili", teacher: "D. Sodiqova", start: "08:30", end: "09:45", room: "112" },
      { id: "sch-14", day: 4, subject: "Jismoniy tarbiya", teacher: "T. Yusupov", start: "10:00", end: "11:15", room: "Stadion" },
      { id: "sch-15", day: 4, subject: "Informatika", teacher: "B. Jalilov", start: "11:30", end: "12:45", room: "Kompyuter xonasi" },
      { id: "sch-16", day: 5, subject: "Tarix", teacher: "O. Xasanov", start: "08:30", end: "09:45", room: "108" },
      { id: "sch-17", day: 5, subject: "Matematika", teacher: "M. Abdullayeva", start: "10:00", end: "11:15", room: "204" },
    ],
    news: [
      { id: "news-1", title: "AI texnologiyalar bo'yicha mahorat darsi", body: "12-sentabr kuni 10:00 da maktab kutubxonasida sun'iy intellekt va ta'lim mavzusida ochiq dars bo'lib o'tadi. Barcha o'quvchilar taklif etiladi.", category: "tadbir", date: dateOffset(1), author: "Ma'muriyat" },
      { id: "news-2", title: "Yangi o'quv yili boshlandi", body: "Aziz o'quvchilar! Yangi o'quv yilida platformamizning barcha imkoniyatlaridan foydalanishingiz mumkin. Darslar jadvalga muvofiq boshlanadi.", category: "e'lon", date: dateOffset(0), author: "Direktor" },
      { id: "news-3", title: "Olimpiadaga tayyorgarlik", body: "Matematika va informatika bo'yicha olimpiadaga tayyorgarlik mashg'ulotlari har chorshanba soat 15:00 da o'tkaziladi.", category: "muhim", date: dateOffset(-1), author: "O'qituvchilar kengashi" },
      { id: "news-4", title: "Kutubxona yangilandi", body: "Kutubxonaga 500 dan ortiq yangi kitob, jumladan, ingliz tili bo'yicha o'quv qo'llanmalar qo'shildi.", category: "e'lon", date: dateOffset(-3), author: "Kutubxona" },
    ],
    englishResults: [
      { id: "er-1", score: 8, total: 10, correct: 8, date: dateOffset(-5), title: "Vocabulary Test" },
      { id: "er-2", score: 7, total: 10, correct: 7, date: dateOffset(-2), title: "Grammar Test" },
    ],
    chat: [
      {
        id: "welcome",
        role: "assistant",
        content: "Assalomu alaykum! Men My Dream AI o'qituvchisiman. Matematika, ingliz tili, fizika va boshqa fanlar bo'yicha savollaringizga javob beraman. Nima haqida bilmoqchisiz?",
        createdAt: new Date().toISOString(),
        subject: "umumiy",
      },
    ],
    tournamentResults,
    videos: [],
    results: [],
  };
}

module.exports = { buildSeed, dateOffset, ACADEMY_STUDENTS };
