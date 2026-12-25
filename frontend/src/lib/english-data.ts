export interface WordItem {
  id: string;
  word: string;
  transcription: string;
  translation: string;
  example: string;
  exampleUz: string;
  category: string;
}

export const WORDS: WordItem[] = [
  { id: "w1", word: "achieve", transcription: "/əˈtʃiːv/", translation: "erishmoq, qo'lga kiritmoq", example: "She wants to achieve her goals.", exampleUz: "U o'z maqsadlariga erishmoqchi.", category: "Fe'l" },
  { id: "w2", word: "curious", transcription: "/ˈkjʊəriəs/", translation: "qiziquvchan", example: "A curious student asks many questions.", exampleUz: "Qiziquvchan o'quvchi ko'p savol beradi.", category: "Sifat" },
  { id: "w3", word: "develop", transcription: "/dɪˈveləp/", translation: "rivojlanmoq, ishlab chiqmoq", example: "We develop new skills every day.", exampleUz: "Biz har kuni yangi ko'nikmalarni rivojlantiramiz.", category: "Fe'l" },
  { id: "w4", word: "efficient", transcription: "/ɪˈfɪʃnt/", translation: "samarali", example: "This is an efficient way to study.", exampleUz: "Bu o'qishning samarali usuli.", category: "Sifat" },
  { id: "w5", word: "improve", transcription: "/ɪmˈpruːv/", translation: "yaxshilamoq", example: "I improve my English every week.", exampleUz: "Men ingliz tilimni har hafta yaxshilayman.", category: "Fe'l" },
  { id: "w6", word: "knowledge", transcription: "/ˈnɒlɪdʒ/", translation: "bilim, ma'lumot", example: "Knowledge opens new doors.", exampleUz: "Bilim yangi eshiklarni ochadi.", category: "Ot" },
  { id: "w7", word: "opportunity", transcription: "/ˌɒpəˈtjuːnəti/", translation: "imkoniyat", example: "Education gives us a great opportunity.", exampleUz: "Ta'lim bizga katta imkoniyat beradi.", category: "Ot" },
  { id: "w8", word: "practice", transcription: "/ˈpræktɪs/", translation: "mashq qilmoq, amaliyot", example: "Practice makes perfect.", exampleUz: "Mashq mukammallikka olib boradi.", category: "Ot/Fe'l" },
  { id: "w9", word: "schedule", transcription: "/ˈʃedjuːl/", translation: "jadval, reja", example: "Our class schedule is on the website.", exampleUz: "Dars jadvalimiz veb-saytda.", category: "Ot" },
  { id: "w10", word: "successful", transcription: "/səkˈsesfl/", translation: "muvaffaqiyatli", example: "She is a successful young engineer.", exampleUz: "U muvaffaqiyatli yosh muhandis.", category: "Sifat" },
  { id: "w11", word: "understand", transcription: "/ˌʌndəˈstænd/", translation: "tushunmoq", example: "I understand the grammar rule now.", exampleUz: "Men endi grammatika qoidasini tushunaman.", category: "Fe'l" },
  { id: "w12", word: "widely", transcription: "/ˈwaɪdli/", translation: "keng tarqalgan holda", example: "English is widely spoken in the world.", exampleUz: "Ingliz tili butun dunyoda keng qo'llaniladi.", category: "Ravish" },
  { id: "w13", word: "adventure", transcription: "/ədˈventʃə/", translation: "sarguzasht", example: "Every new day is an adventure.", exampleUz: "Har yangi kun bir sarguzashtdir.", category: "Ot" },
  { id: "w14", word: "brave", transcription: "/breɪv/", translation: "jasur", example: "The brave boy helped his friend.", exampleUz: "Jasur bola do'stiga yordam berdi.", category: "Sifat" },
  { id: "w15", word: "borrow", transcription: "/ˈbɒrəʊ/", translation: "qarz olmoq", example: "Can I borrow your pen?", exampleUz: "Ruchkangizni qarz olsam bo'ladimi?", category: "Fe'l" },
  { id: "w16", word: "celebrate", transcription: "/ˈselɪbreɪt/", translation: "nishonlamoq", example: "We celebrate the holiday together.", exampleUz: "Biz bayramni birgalikda nishonlaymiz.", category: "Fe'l" },
  { id: "w17", word: "challenge", transcription: "/ˈtʃælɪndʒ/", translation: "qiyinchilik, sinov", example: "This task is a real challenge.", exampleUz: "Bu vazifa haqiqiy sinov.", category: "Ot" },
  { id: "w18", word: "collect", transcription: "/kəˈlekt/", translation: "to'plamoq", example: "She collects interesting stamps.", exampleUz: "U qiziqarli markalarni to'playdi.", category: "Fe'l" },
  { id: "w19", word: "compare", transcription: "/kəmˈpeə/", translation: "solishtirmoq", example: "Compare these two answers.", exampleUz: "Bu ikki javobni solishtiring.", category: "Fe'l" },
  { id: "w20", word: "confident", transcription: "/ˈkɒnfɪdənt/", translation: "ishonchli", example: "He is confident about the test.", exampleUz: "U testda o'ziga ishonchli.", category: "Sifat" },
  { id: "w21", word: "discover", transcription: "/dɪˈskʌvə/", translation: "kashf etmoq", example: "Scientists discover new facts every year.", exampleUz: "Olimlar har yili yangi faktlarni kashf etishadi.", category: "Fe'l" },
  { id: "w22", word: "encourage", transcription: "/ɪnˈkʌrɪdʒ/", translation: "rag'batlantirmoq", example: "Teachers encourage their students.", exampleUz: "O'qituvchilar o'quvchilarini rag'batlantiradi.", category: "Fe'l" },
  { id: "w23", word: "explore", transcription: "/ɪkˈsplɔː/", translation: "tadqiq qilmoq, o'rganmoq", example: "Let's explore the new library.", exampleUz: "Yangi kutubxonani o'rganib chiqaylik.", category: "Fe'l" },
  { id: "w24", word: "familiar", transcription: "/fəˈmɪliə/", translation: "tanish", example: "This word is familiar to me.", exampleUz: "Bu so'z menga tanish.", category: "Sifat" },
  { id: "w25", word: "gather", transcription: "/ˈɡæðə/", translation: "yig'moq, to'plamoq", example: "We gather in the school hall.", exampleUz: "Biz maktab zalida yig'ilamiz.", category: "Fe'l" },
  { id: "w26", word: "gentle", transcription: "/ˈdʒentl/", translation: "muloyim", example: "Her voice was gentle.", exampleUz: "Uning ovozi muloyim edi.", category: "Sifat" },
  { id: "w27", word: "honest", transcription: "/ˈɒnɪst/", translation: "halol, rostgo'y", example: "An honest student never cheats.", exampleUz: "Rostgo'y o'quvchi hech qachon aldashmaydi.", category: "Sifat" },
  { id: "w28", word: "imagine", transcription: "/ɪˈmædʒɪn/", translation: "tasavvur qilmoq", example: "Imagine you are a famous scientist.", exampleUz: "O'zingizni mashhur olim deb tasavvur qiling.", category: "Fe'l" },
  { id: "w29", word: "journey", transcription: "/ˈdʒɜːni/", translation: "sayohat, safar", example: "The journey was long but fun.", exampleUz: "Safar uzun, ammo qiziqarli bo'ldi.", category: "Ot" },
  { id: "w30", word: "patient", transcription: "/ˈpeɪʃnt/", translation: "sabrli; bemor", example: "Be patient and try again.", exampleUz: "Sabrli bo'lib, yana harakat qiling.", category: "Sifat" },
];

export interface GrammarItem {
  id: string;
  title: string;
  rule: string;
  example: string;
  translation: string;
  tip: string;
}

export const GRAMMAR: GrammarItem[] = [
  {
    id: "g1",
    title: "Present Perfect",
    rule: "have/has + o'tgan zamon sifati (V3). Tajriba yoki natijani ifodalaydi.",
    example: "I have finished my homework.",
    translation: "Men uy vazifamni tugatdim (natija bor).",
    tip: "already, yet, just, ever, never so'zlari bilan keng qo'llaniladi.",
  },
  {
    id: "g2",
    title: "Past Simple",
    rule: "Oddiy o'tgan zamon: V2. Aniq vaqt bilan ishlatiladi (yesterday, last year).",
    example: "She visited London last summer.",
    translation: "U o'tgan yozda Londonga tashrif buyurdi.",
    tip: "Oddiy fe'llarga -ed qo'shiladi, tartibsiz fe'llar alohida yodlanadi.",
  },
  {
    id: "g3",
    title: "Article: a / an / the",
    rule: "a/an — yangi yoki hisoblanadigan ot oldida; the — ma'lum, oldin esma o'tilgan ot oldida.",
    example: "I bought a book. The book is very interesting.",
    translation: "Men bir kitob sotib oldim. U kitob juda qiziqarli.",
    tip: "Unli tovush bilan boshlangan so'z oldida an ishlatiladi: an apple.",
  },
  {
    id: "g4",
    title: "Comparatives",
    rule: "Qiyoslash: short → shorter, long → more difficult than.",
    example: "English is easier than Physics for me.",
    translation: "Meni uchun ingliz tili fizikadan osonroq.",
    tip: "Qisqa so'zlarga -er, uzun so'zlarga more qo'shiladi.",
  },
  {
    id: "g5",
    title: "Present Continuous",
    rule: "am/is/are + V-ing. Hozir o'tayotgan harakatni bildiradi.",
    example: "They are playing football now.",
    translation: "Ular hozir futbol o'ynayapti.",
    tip: "now, at the moment, look!, listen! bilan ishlatiladi.",
  },
  {
    id: "g6",
    title: "Future Simple (will)",
    rule: "will + asosiy fe'l. Bashorat, qaror yoki va'da uchun.",
    example: "I will call you tomorrow.",
    translation: "Men ertaga sizga qo'ng'iroq qilaman.",
    tip: "I think, I hope, probably bilan ko'p uchraydi.",
  },
  {
    id: "g7",
    title: "Past Continuous",
    rule: "was/were + V-ing. O'tganda davom etgan harakat.",
    example: "We were reading when the bell rang.",
    translation: "Qo'ng'iroq chalinganda biz o'qiyotgandik.",
    tip: "Ko'pincha Past Simple bilan birga keladi: was reading when he came.",
  },
  {
    id: "g8",
    title: "Present Perfect Continuous",
    rule: "have/has been + V-ing. O'tganda boshlanib hozirgacha davom etgan harakat.",
    example: "She has been studying for two hours.",
    translation: "U ikki soatdan beri o'qib kelmoqda.",
    tip: "for (davomiylik) va since (boshlang'ich vaqt) bilan ishlatiladi.",
  },
  {
    id: "g9",
    title: "Modal fe'llar",
    rule: "can — qobiliyat, must — majburiyat, should — tavsiya, may — ruxsat.",
    example: "You should read more books.",
    translation: "Siz ko'proq kitob o'qishingiz kerak.",
    tip: "Modaldan keyin to va oldindan keladigan asosiy fe'l ishlatiladi: can swim.",
  },
  {
    id: "g10",
    title: "First Conditional",
    rule: "If + Present Simple, will + V. Haqiqiy kelajak sharti.",
    example: "If it rains, we will stay at home.",
    translation: "Agar yomg'ir yog'sa, biz uyda qolamiz.",
    tip: "if qismida will ishlatilmaydi: If he comes, not If he will come.",
  },
  {
    id: "g11",
    title: "Passive Voice",
    rule: "be + V3. Harakat qiluvchi emas, harakat obyekti muhim bo'lganda.",
    example: "The room was cleaned yesterday.",
    translation: "Xona kecha tozalandi.",
    tip: "Qiluvchini by bilan qo'shamiz: The book was written by him.",
  },
  {
    id: "g12",
    title: "Reported Speech",
    rule: "So'zma-so'z gapni yetkazganda zamon bir bosqich orqaga suriladi.",
    example: "He said that he was busy.",
    translation: "U band ekanligini aytdi.",
    tip: "am → was, is → was, have → had, will → would bo'lib o'zgaradi.",
  },
  {
    id: "g13",
    title: "Relative clauses",
    rule: "who — odam, which — narsa, that — ikkisi uchun, where — joy.",
    example: "The girl who won the prize is my sister.",
    translation: "Sovringa ega bo'lgan qiz mening singlim.",
    tip: "Odam uchun whom/whose ham ishlatiladi: the boy whose bag is red.",
  },
  {
    id: "g14",
    title: "Vaqt predloglari: in / on / at",
    rule: "in — oy/yil/kun qismlari, on — sana va hafta kuni, at — aniq vaqt.",
    example: "We meet at 8 o'clock on Monday in September.",
    translation: "Sentabrda dushanba kuni soat 8 da uchrashamiz.",
    tip: "in the morning, at night, on my birthday — esda tuting.",
  },
  {
    id: "g15",
    title: "Joy predloglari",
    rule: "in — ichida, on — ustida, under — ostida, near — yonida, between — ikki orasida.",
    example: "The cat is under the table.",
    translation: "Mushuk stol ostida.",
    tip: "in the box, on the shelf, near the door misollarini yodlang.",
  },
  {
    id: "g16",
    title: "Countable & uncountable",
    rule: "Hisoblanadigan otlarga many/a few, hisoblanmaydiganlarga much/a little ishlatiladi.",
    example: "There is much water but few books.",
    translation: "Suv ko'p, ammo kitoblar oz.",
    tip: "a lot of — ikkisi uchun ham yaroqli: a lot of water / books.",
  },
  {
    id: "g17",
    title: "Ko'plik shakli",
    rule: "Ko'p otlarga -s/-es qo'shiladi; ba'zilari tartibsiz: child → children.",
    example: "There are three children in the room.",
    translation: "Xonada uchta bola bor.",
    tip: "man→men, woman→women, foot→feet, mouse→mice.",
  },
  {
    id: "g18",
    title: "Egallik shakli",
    rule: "Odam va hayvonlarga 's, narsalarga of + ot ishlatiladi.",
    example: "This is my brother's book. The cover of the book is blue.",
    translation: "Bu akamning kitobi. Kitobning muqovasi ko'k.",
    tip: "Ko'plikka faqat apostrof qo'shiladi: the students' books.",
  },
  {
    id: "g19",
    title: "Question tags",
    rule: "Gap oxiriga qisqa savol qo'shiladi: tasdiq gapga inkor tag.",
    example: "You are happy, aren't you?",
    translation: "Siz baxtlisiz, shunday emasmi?",
    tip: "I am ... → aren't I?; he works → doesn't he?",
  },
  {
    id: "g20",
    title: "used to",
    rule: "O'tgandagi takrorlangan odat yoki holat uchun: used to + V.",
    example: "I used to walk to school.",
    translation: "Men ilgari maktabga piyoda borardim.",
    tip: "Hozir bunday odat yo'qligini bildiradi. would ham shunga yaqin ma'no beradi.",
  },
  {
    id: "g21",
    title: "Present Simple",
    rule: "Odatiy holat, takrorlanuvchi harakat va umumiy haqiqat uchun: V (he/she/it → V-s).",
    example: "She studies English every evening.",
    translation: "U har kech ingliz tilini o'rganadi.",
    tip: "always, usually, often, sometimes, never, every day belgilari bilan ishlatiladi.",
  },
  {
    id: "g22",
    title: "Past Perfect",
    rule: "had + V3. O'tgandagi boshqa hodisadan oldin tugagan harakatni bildiradi.",
    example: "When we arrived, the film had already started.",
    translation: "Biz yetib kelganimizda film allaqachon boshlanib bo'lgan edi.",
    tip: "before, after, already, by the time so'zlari ko'p uchraydi.",
  },
  {
    id: "g23",
    title: "Second Conditional",
    rule: "If + Past Simple, would + V. Haqiqatga to'g'ri kelmaydigan yoki ehtimoli kam shart.",
    example: "If I had a million dollars, I would travel the world.",
    translation: "Agar million dollarim bo'lsa, dunyoni kezardim.",
    tip: "Bu shart 'hozir bunday emas' degan ma'noni yashiradi. if qismida would ishlatilmaydi.",
  },
  {
    id: "g24",
    title: "Gerund va Infinitive",
    rule: "Ba'zi fe'llardan keyin V-ing (enjoy, finish, mind), ba'zilaridan keyin to + V (want, decide, hope) keladi.",
    example: "I enjoy reading, but I want to travel.",
    translation: "Men o'qishdan zavqlanaman, lekin sayohat qilishni xohlayman.",
    tip: "like/love/begin ikkalasini ham qabul qiladi: I like reading = I like to read.",
  },
  {
    id: "g25",
    title: "some / any / no",
    rule: "some — tasdiq gaplar va takliflarda, any — inkor va savollarda, no — inkor ma'no uchun.",
    example: "I have some apples. Do you have any apples? I have no apples.",
    translation: "Menda bir nechta olma bor. Sizda olma bormi? Menda olma yo'q.",
    tip: "someone/anyone/nothing kabi qo'shimcha so'zlar ham shu qoidaga bo'ysunadi.",
  },
  {
    id: "g26",
    title: "too / enough",
    rule: "too + sifat (juda ko'p, keragidan ortiq), sifat + enough (yetarli).",
    example: "This box is too heavy. It isn't light enough to carry.",
    translation: "Bu quti juda og'ir. Uni ko'tarish uchun yetarlicha yengil emas.",
    tip: "too ko'pincha salbiy ma'noda: too hot, too late, too expensive.",
  },
  {
    id: "g27",
    title: "so / such",
    rule: "so + sifat/ravish, such + (a/an) + sifat + ot.",
    example: "The day was so beautiful. It was such a beautiful day.",
    translation: "Kun juda go'zal edi. Bu juda go'zal kun edi.",
    tip: "so many / so much, such a lot of ham esda tuting.",
  },
  {
    id: "g28",
    title: "both / either / neither",
    rule: "both — ikkisi ham, either — ikkisidan biri, neither — ikkisi ham emas.",
    example: "Both answers are correct. Either answer is fine. Neither answer is wrong.",
    translation: "Ikkala javob ham to'g'ri. Ikkisidan biri ham yaroqli. Hech bir javob noto'g'ri emas.",
    tip: "neither...nor, either...or juft shakllari bilan ham ishlatiladi.",
  },
  {
    id: "g29",
    title: "wish + Past Simple",
    rule: "Hozirgi holat haqidagi afsus uchun: I wish + Past Simple (were).",
    example: "I wish I were taller.",
    translation: "Qani edi bo'yi balandroq bo'lsam.",
    tip: "O'tgan zamon uchun wish + Past Perfect: I wish I had studied more.",
  },
  {
    id: "g30",
    title: "Imperative (buyruq mayli)",
    rule: "Buyruq va iltimos uchun fe'lning asosiy shakli: V. Inkor: Don't + V.",
    example: "Open your books and don't talk.",
    translation: "Kitoblaringizni oching va gapirmang.",
    tip: "Muloyim iltimos uchun please qo'shing: Please sit down.",
  },
  {
    id: "g31",
    title: "Adverbs of frequency",
    rule: "always → usually → often → sometimes → rarely → never. Oddiy fe'ldan oldin, to be'dan keyin turadi.",
    example: "She always comes early. He is never late.",
    translation: "U doim erta keladi. U hech qachon kechikmaydi.",
    tip: "Davomiylik belgilari (every day) gap oxirida keladi.",
  },
  {
    id: "g32",
    title: "Phrasal verbs",
    rule: "Fe'l + predlog/ravish yangi ma'no beradi: look after, give up, turn on, find out.",
    example: "Please turn on the light and find out the answer.",
    translation: "Iltimos, chiroqni yoqing va javobni aniqlang.",
    tip: "Ba'zilari ajraladi (turn the light on), ba'zilari ajralmaydi (look after the baby).",
  },
];

export interface QuizQuestion {
  id: string;
  type: "vocabulary" | "grammar";
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const QUIZ: QuizQuestion[] = [
  { id: "q1", type: "vocabulary", question: "\"Achieve\" so'zining o'zbekcha ma'nosi nima?", options: ["Erishmoq", "Unutmoq", "Sotmoq", "Kutmoq"], answer: 0, explanation: "Achieve — maqsadga erishmoq, qo'lga kiritmoq degan ma'noni anglatadi." },
  { id: "q2", type: "vocabulary", question: "\"Curious\" qanday tarjima qilinadi?", options: ["Xavotirli", "Qiziquvchan", "Charchagan", "Baxtli"], answer: 1, explanation: "Curious — bilishga qiziquvchan, qiziquvchan deganidir." },
  { id: "q3", type: "vocabulary", question: "\"Knowledge\" so'zi qaysi turkumga kiradi?", options: ["Fe'l", "Sifat", "Ot", "Ravish"], answer: 2, explanation: "Knowledge — ot (bilim, ma'lumot)." },
  { id: "q4", type: "vocabulary", question: "\"Opportunity\" ning ma'nosi?", options: ["Qiyinchilik", "Imkoniyat", "Xatolik", "Vaqt"], answer: 1, explanation: "Opportunity — qulay imkoniyat, fursat degan ma'noni beradi." },
  { id: "q5", type: "vocabulary", question: "I ______ my English every day. (to'g'ri so'zni tanlang)", options: ["improve", "improving", "improved", "improvement"], answer: 0, explanation: "I shaxsi bilan hozirgi zamonda asosiy fe'l shakli improve ishlatiladi." },
  { id: "q6", type: "grammar", question: "I ______ my homework already.", options: ["finish", "finished", "have finished", "will finish"], answer: 2, explanation: "already bilan Present Perfect ishlatiladi: have finished." },
  { id: "q7", type: "grammar", question: "She ______ to London last summer.", options: ["goes", "went", "has gone", "will go"], answer: 1, explanation: "last summer aniq vaqtni bildiradi, shuning uchun Past Simple — went." },
  { id: "q8", type: "grammar", question: "I bought ______ book. ______ book is interesting.", options: ["a / The", "the / A", "an / The", "a / A"], answer: 0, explanation: "Avval yangi ot uchun a, keyin esma o'tilgan ot uchun The ishlatiladi." },
  { id: "q9", type: "grammar", question: "This exercise is ______ than the previous one.", options: ["difficult", "more difficult", "most difficult", "difficulter"], answer: 1, explanation: "Uzun sifatlar bilan qiyoslash more + sifat shaklida yasaladi." },
  { id: "q10", type: "grammar", question: "He has ______ finished the test.", options: ["just", "yet", "ago", "yesterday"], answer: 0, explanation: "just Present Perfect bilan ishlatilib, 'shundoq' degan ma'noni beradi." },
  { id: "q11", type: "grammar", question: "They ______ in this school since 2020.", options: ["study", "studied", "have studied", "are studying"], answer: 2, explanation: "since bilan boshlangan holat uchun Present Perfect — have studied ishlatiladi." },
  { id: "q12", type: "vocabulary", question: "\"Schedule\" so'zi qanday ma'no beradi?", options: ["Darslik", "Jadval, reja", "Maktab", "O'qituvchi"], answer: 1, explanation: "Schedule — jadval, reja, tashkil etish degan ma'nolarga ega." },
  { id: "q13", type: "vocabulary", question: "\"Brave\" so'zi qanday tarjima qilinadi?", options: ["Qo'rqoq", "Jasur", "Sekin", "Qimmat"], answer: 1, explanation: "Brave — jasur, qo'rqmagan degan ma'noda." },
  { id: "q14", type: "vocabulary", question: "\"Discover\" ning ma'nosi nima?", options: ["Yashirmoq", "Kashf etmoq", "Sotmoq", "Unutmoq"], answer: 1, explanation: "Discover — ilgari noma'lum bo'lgan narsani kashf etmoq." },
  { id: "q15", type: "vocabulary", question: "\"Journey\" so'zi nimani anglatadi?", options: ["Sayohat, safar", "Jadval", "Imkoniyat", "Xato"], answer: 0, explanation: "Journey — sayohat, safar degan ma'noni beradi." },
  { id: "q16", type: "vocabulary", question: "\"Honest\" qanday sifat?", options: ["Halol", "Qiziquvchan", "Tez", "Xavotirli"], answer: 0, explanation: "Honest — rostgo'y, halol, aldovsiz deganidir." },
  { id: "q17", type: "vocabulary", question: "\"Encourage\" so'zining ma'nosi?", options: ["To'xtatmoq", "Rag'batlantirmoq", "Qarz olmoq", "Yig'moq"], answer: 1, explanation: "Encourage — kuch berish, rag'batlantirish degan ma'noda." },
  { id: "q18", type: "vocabulary", question: "\"Be patient!\" iborasida patient qanday ma'no beradi?", options: ["Bemor", "Sabrli", "Kuchli", "Shoshilinch"], answer: 1, explanation: "Bu yerda patient sifat — sabrli. Ot sifatida esa 'bemor' degan ma'no bor." },
  { id: "q19", type: "vocabulary", question: "\"Compare\" nimani bildiradi?", options: ["Solishtirmoq", "To'plamoq", "Nishonlamoq", "Moslashmoq"], answer: 0, explanation: "Compare — ikki narsani o'xshashligi va farqi bo'yicha solishtirmoq." },
  { id: "q20", type: "vocabulary", question: "\"Celebrate\" so'zini tarjima qiling.", options: ["Nishonlamoq", "Qarz olmoq", "Tashlamoq", "Sotib olmoq"], answer: 0, explanation: "Celebrate — bayram qilish, nishonlash degan ma'noda." },
  { id: "q21", type: "grammar", question: "Look! The baby ______.", options: ["sleeps", "is sleeping", "slept", "will sleep"], answer: 1, explanation: "Look! hozir sodir bo'layotgan harakatni bildiradi: Present Continuous." },
  { id: "q22", type: "grammar", question: "I think it ______ rain tomorrow.", options: ["will", "is", "was", "did"], answer: 0, explanation: "I think bilan kelajak bashorati uchun will + V ishlatiladi." },
  { id: "q23", type: "grammar", question: "They ______ TV when I called.", options: ["watch", "were watching", "watched", "have watched"], answer: 1, explanation: "O'tganda davom etgan harakat uchun Past Continuous — were watching." },
  { id: "q24", type: "grammar", question: "She has ______ English for three years.", options: ["learn", "learned", "been learning", "is learning"], answer: 2, explanation: "for bilan davom etgan harakat: has been learning (Present Perfect Continuous)." },
  { id: "q25", type: "grammar", question: "You ______ finish your homework before you go out.", options: ["can", "must", "might", "would"], answer: 1, explanation: "Majburiyatni must bildiradi: must finish." },
  { id: "q26", type: "grammar", question: "If it rains, we ______ at home.", options: ["stay", "will stay", "stayed", "are staying"], answer: 1, explanation: "First Conditional: If + Present Simple, will + V." },
  { id: "q27", type: "grammar", question: "The window ______ by Tom yesterday.", options: ["breaks", "broke", "was broken", "is broken"], answer: 2, explanation: "Passive Voice, o'tgan zamon: was + V3 (was broken)." },
  { id: "q28", type: "grammar", question: "He said that he ______ busy.", options: ["is", "was", "has been", "will be"], answer: 1, explanation: "Reported speech'da hozirgi zamon o'tgan zamon ga o'zgaradi: is → was." },
  { id: "q29", type: "grammar", question: "The girl ______ won the prize is my sister.", options: ["which", "who", "whom", "whose"], answer: 1, explanation: "Odam haqida gap ketganda relative pronoun who ishlatiladi." },
  { id: "q30", type: "grammar", question: "We will meet ______ 5 o'clock.", options: ["in", "on", "at", "for"], answer: 2, explanation: "Aniq vaqt oldida at ishlatiladi: at 5 o'clock." },
  { id: "q31", type: "grammar", question: "She was born ______ 2010.", options: ["in", "on", "at", "to"], answer: 0, explanation: "Yil oldida in ishlatiladi: in 2010." },
  { id: "q32", type: "grammar", question: "There isn't ______ milk in the fridge.", options: ["many", "much", "a few", "several"], answer: 1, explanation: "Milk — hisoblanmaydigan ot, shuning uchun much ishlatiladi." },
  { id: "q33", type: "grammar", question: "How ______ books do you have?", options: ["much", "many", "long", "often"], answer: 1, explanation: "Books — hisoblanadigan ot, shuning uchun many ishlatiladi." },
  { id: "q34", type: "grammar", question: "Child so'zining ko'plik shakli qaysi?", options: ["childs", "children", "childes", "childrens"], answer: 1, explanation: "Child — tartibsiz ot: child → children." },
  { id: "q35", type: "grammar", question: "This is my ______ book.", options: ["brother", "brother's", "brothers", "brothers'"], answer: 1, explanation: "Egallik shakli: brother's book — akamning kitobi." },
  { id: "q36", type: "grammar", question: "You're happy, ______?", options: ["aren't you", "are you", "isn't it", "don't you"], answer: 0, explanation: "Question tag: tasdiq gapga inkor qo'shiladi — aren't you?" },
  { id: "q37", type: "grammar", question: "I ______ live in Tashkent, but now I live in Samarkand.", options: ["am used to", "used to", "use to", "was used"], answer: 1, explanation: "O'tgandagi odat uchun used to + V ishlatiladi." },
  { id: "q38", type: "grammar", question: "He is ______ than his brother.", options: ["tall", "taller", "tallest", "more tall"], answer: 1, explanation: "Qisqa sifatning qiyosiy shakli: taller than." },
  { id: "q39", type: "grammar", question: "This is ______ movie I have ever seen.", options: ["good", "better", "the best", "the better"], answer: 2, explanation: "Eng yuqori daraja: the best ... I have ever seen." },
  { id: "q40", type: "grammar", question: "I have ______ finished my lunch.", options: ["already", "yet", "ago", "yesterday"], answer: 0, explanation: "already — 'allaqachon', Present Perfect bilan ishlatiladi." },
  { id: "q41", type: "grammar", question: "She ______ English every evening.", options: ["study", "studies", "studying", "studied"], answer: 1, explanation: "Present Simple: she shaxsi bilan fe'lga -s qo'shiladi → studies." },
  { id: "q42", type: "grammar", question: "When we arrived, the film ______ already started.", options: ["has", "had", "was", "did"], answer: 1, explanation: "O'tgandagi hodisadan oldin tugagan harakat: Past Perfect → had started." },
  { id: "q43", type: "grammar", question: "If I ______ rich, I would travel the world.", options: ["am", "was", "were", "will be"], answer: 2, explanation: "Second Conditional: If + Past Simple. I bilan were ishlatiladi (I were)." },
  { id: "q44", type: "grammar", question: "I enjoy ______ books in the evening.", options: ["read", "to read", "reading", "reads"], answer: 2, explanation: "enjoy fe'lidan keyin V-ing keladi: enjoy reading." },
  { id: "q45", type: "grammar", question: "Do you have ______ questions?", options: ["some", "any", "no", "much"], answer: 1, explanation: "Savol gapda any ishlatiladi: Do you have any questions?" },
  { id: "q46", type: "grammar", question: "This bag is ______ heavy for me to carry.", options: ["too", "enough", "such", "so many"], answer: 0, explanation: "too + sifat: juda og'ir (ko'tarish uchun ortiqcha)." },
  { id: "q47", type: "grammar", question: "It was ______ beautiful day that we went out.", options: ["so", "such a", "too", "enough"], answer: 1, explanation: "such a + sifat + ot: such a beautiful day." },
  { id: "q48", type: "grammar", question: "______ of the two answers is correct.", options: ["Both", "Either", "Neither", "Any"], answer: 1, explanation: "Ikkisidan biri haqida gap ketganda Either ishlatiladi (birlik fe'l bilan)." },
  { id: "q49", type: "grammar", question: "I wish I ______ more free time.", options: ["have", "had", "will have", "am having"], answer: 1, explanation: "Hozirgi holat haqidagi afsus: wish + Past Simple → I wish I had." },
  { id: "q50", type: "grammar", question: "______ open the window, please.", options: ["Don't", "Not", "No", "Doesn't"], answer: 0, explanation: "Inkor buyruq: Don't + fe'l → Don't open." },
  { id: "q51", type: "grammar", question: "He ______ late for class.", options: ["never is", "is never", "never be", "be never"], answer: 1, explanation: "to be'dan keyin chastota ravishi keladi: is never late." },
  { id: "q52", type: "grammar", question: "Can you ______ the light? It's dark.", options: ["turn on", "turn off", "give up", "look after"], answer: 0, explanation: "turn on — yoqmoq (chiroqni). Qorong'i bo'lsa chiroqni yoqish kerak." },
];

// Turnir uchun katta savol banki: 52 ta tayyor savol + har bir so'z uchun
// avtomatik yaratilgan tarjima savoli = 82 ta noyob savol.
export const QUESTION_POOL: QuizQuestion[] = [
  ...QUIZ,
  ...WORDS.map((word, i) => {
    const answerIndex = i % 4;
    const others = [1, 2, 3].map((step) => WORDS[(i + step * 7 + 3) % WORDS.length].translation);
    const options: string[] = [];
    let cursor = 0;
    for (let pos = 0; pos < 4; pos++) {
      if (pos === answerIndex) options.push(word.translation);
      else options.push(others[cursor++]);
    }
    return {
      id: `word-${word.id}`,
      type: "vocabulary" as const,
      question: `"${word.word}" so'zining o'zbekcha ma'nosi nima?`,
      options,
      answer: answerIndex,
      explanation: `${word.word} — ${word.translation}. Misol: ${word.example}`,
    };
  }),
];
