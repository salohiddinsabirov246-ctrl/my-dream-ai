import { WORDS } from "./english-data";

export interface DemoReply {
  content: string;
  subject: string;
}

type Token = { kind: "num"; value: number } | { kind: "op"; value: string };

const PRECEDENCE: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };

function tokenize(raw: string): Token[] | null {
  const s = raw
    .replace(/\s+/g, "")
    .replace(/,/g, ".")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/[—–]/g, "-");
  if (!s || !/^[0-9+\-*/^().%]+$/.test(s)) return null;

  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      let num = "";
      while (i < s.length && /[0-9.]/.test(s[i])) num += s[i++];
      const value = Number(num);
      if (!Number.isFinite(value)) return null;
      if (s[i] === "%") {
        tokens.push({ kind: "num", value: value / 100 });
        i++;
      } else {
        tokens.push({ kind: "num", value });
      }
      continue;
    }
    if ("+-*/^()".includes(ch)) {
      const prev = tokens[tokens.length - 1];
      const unary =
        ch === "-" &&
        (!prev || (prev.kind === "op" && (prev.value === "(" || PRECEDENCE[prev.value] !== undefined)));
      if (unary) tokens.push({ kind: "num", value: 0 });
      tokens.push({ kind: "op", value: ch });
      i++;
      continue;
    }
    return null;
  }
  return tokens;
}

function evaluate(raw: string): number | null {
  const tokens = tokenize(raw);
  if (!tokens || tokens.length === 0) return null;

  const output: Token[] = [];
  const ops: Token[] = [];
  for (const token of tokens) {
    if (token.kind === "num") {
      output.push(token);
    } else if (token.value === "(") {
      ops.push(token);
    } else if (token.value === ")") {
      let found = false;
      while (ops.length) {
        const top = ops.pop()!;
        if (top.value === "(") {
          found = true;
          break;
        }
        output.push(top);
      }
      if (!found) return null;
    } else {
      while (ops.length) {
        const top = ops[ops.length - 1];
        if (top.value === "(") break;
        if ((PRECEDENCE[top.value] ?? 0) >= PRECEDENCE[token.value]) output.push(ops.pop()!);
        else break;
      }
      ops.push(token);
    }
  }
  while (ops.length) {
    const top = ops.pop()!;
    if (top.value === "(") return null;
    output.push(top);
  }

  const stack: number[] = [];
  for (const token of output) {
    if (token.kind === "num") {
      stack.push(token.value);
      continue;
    }
    const b = stack.pop();
    const a = stack.pop();
    if (a === undefined || b === undefined) return null;
    let result: number;
    switch (token.value) {
      case "+": result = a + b; break;
      case "-": result = a - b; break;
      case "*": result = a * b; break;
      case "/": if (b === 0) return null; result = a / b; break;
      case "^": result = Math.pow(a, b); break;
      default: return null;
    }
    if (!Number.isFinite(result)) return null;
    stack.push(result);
  }
  return stack.length === 1 ? stack[0] : null;
}

function extractMath(text: string): { expression: string; value: number } | null {
  const candidates = text.match(/[0-9][0-9.,\s+\-*/×÷^()%]*[0-9)]/g) ?? [];
  let best: { expression: string; value: number } | null = null;
  for (const candidate of candidates) {
    const expression = candidate.trim();
    if (!/[+\-*/×÷^]/.test(expression)) continue;
    if (!/\d/.test(expression)) continue;
    const value = evaluate(expression);
    if (value === null) continue;
    if (!best || expression.length > best.expression.length) best = { expression, value };
  }
  return best;
}

function prettyNumber(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return String(Math.round(n * 1e6) / 1e6);
}

interface Topic {
  keys: string[];
  subject: string;
  answer: string;
}

const TOPICS: Topic[] = [
  {
    keys: ["kvadrat", "diskriminant", "ildiz", "ax2", "ax^2", "tenlama"],
    subject: "Matematika",
    answer:
      "KVADRAT TENGLAMA — ax² + bx + c = 0 ko'rinishidagi tenglama (a ≠ 0).\n\n1) Diskriminant hisoblanadi: D = b² − 4ac.\n2) Agar D > 0 bo'lsa — 2 ta haqiqiy ildiz: x = (−b ± √D) / 2a.\n3) Agar D = 0 bo'lsa — 1 ta ildiz: x = −b / 2a.\n4) Agar D < 0 bo'lsa — haqiqiy ildiz yo'q.\n\nMisol: x² − 5x + 6 = 0 → D = 25 − 24 = 1 → x₁ = 3, x₂ = 2.",
  },
  {
    keys: ["foiz", "percent", "% qanday"],
    subject: "Matematika",
    answer:
      "FOIZ — butunning yuzdan bir qismi. 1% = 0,01.\n\n• Sonning foizini topish: 200 × 15% = 200 × 0,15 = 30.\n• Foizni hisoblash: (qism / butun) × 100%. Masalan, 18/20 = 90%.\n• O'sish foizi: (yangi − eski) / eski × 100%.",
  },
  {
    keys: ["pifagor", "to'g'ri burchak", "gipotenuza"],
    subject: "Matematika",
    answer:
      "PIFAGOR TEOREMASI: to'g'ri burchakli uchburchakda gipotenuzaning kvadrati ikki katet kvadratlarining yig'indisiga teng: c² = a² + b².\n\nMisol: katetlar 3 va 4 bo'lsa, c = √(9 + 16) = √25 = 5.",
  },
  {
    keys: ["o'rtacha", "arifmetik o'rtacha"],
    subject: "Matematika",
    answer:
      "O'RTACHA QIYMAT (arifmetik o'rtacha) = barcha sonlar yig'indisi / sonlar soni.\n\nMisol: 4, 5, 6 uchun (4 + 5 + 6) / 3 = 5. Baholaringiz o'rtachasini shunday hisoblaysiz.",
  },
  {
    keys: ["present perfect", "have finished", "already", "yet"],
    subject: "Ingliz tili",
    answer:
      "PRESENT PERFECT = have/has + V3 (o'tgan zamon sifati).\n\n• I have finished my homework. — Men vazifani tugatdim (natija hozir bor).\n• She has never been to London. — U hech qachon Londonga bormagan.\n\nalready → 'allaqachon' (tasdiqlovchi gapda), yet → 'hali' (so'roq/inkor gapda):\nHave you finished yet? — Hali tugatdingizmi?",
  },
  {
    keys: ["past simple", "went", "yesterday", "o'tgan zamon"],
    subject: "Ingliz tili",
    answer:
      "PAST SIMPLE = V2 (fe'lning ikkinchi shakli). Aniq o'tgan vaqt bilan ishlatiladi: yesterday, last week, in 2020.\n\n• I played football yesterday. (oddiy fe'l → -ed)\n• She went to school. (tartibsiz fe'l → went)\n\nEslatma: did bilan so'roq gapda asosiy fe'l bosh shaklda bo'ladi: Did you go?",
  },
  {
    keys: ["article", "a an", "the"],
    subject: "Ingliz tili",
    answer:
      "ARTIKLLAR: a / an / the.\n\n• a — bir, yangi, hisoblanadigan ot oldida: a book.\n• an — unli tovush oldida: an apple, an hour.\n• the — oldin esma o'tilgan yoki noyob narsa: the sun, the book I bought.",
  },
  {
    keys: ["nyuton", "tezlashuv", "fizika", "energiya", "kuch"],
    subject: "Fizika",
    answer:
      "NYUTON QONUNLARI (qisqa):\n\n1) Inersiya qonuni: tashqi kuch ta'sir qilmasa, jism tinch yoki tekis harakatda qoladi.\n2) F = m × a: kuch = massa × tezlashuv (birligi — nyuton, N).\n3) Ta'sir va qarshi ta'sir kuchlari teng va qarama-qarshi yo'nalishda.\n\nKinetic energiya: Eₖ = ½mv².",
  },
  {
    keys: ["algoritm", "python", "informatika", "sikl"],
    subject: "Informatika",
    answer:
      "ALGORITM — masalani yechishning aniq qadamlari ketma-ketligi.\n\nPython'da sikllar:\n• for i in range(5): — 0 dan 4 gacha takrorlaydi.\n• while shart: — shart rost bo'lguncha takrorlaydi.\n\nMasalan, 1 dan 10 gacha yig'indini hisoblash uchun sum = 0; for i in range(1, 11): sum += i.",
  },
  {
    keys: ["biologiya", "hujayra", "anatomiya"],
    subject: "Biologiya",
    answer:
      "HUJAYRA — tirik organizmning eng kichik tuzilma birligi. Asosiy qismlari: hujayra pardasi, sitoplazma, yadro va organellalar.\n\n• O'simlik hujayrasida xloroplast va hujayra devori bor.\n• Hayvon hujayrasida ular yo'q.\n• Hujayra bo'linishining asosiy turlari: mitoz va meyoz.",
  },
  {
    keys: ["tarix", "temur", "bobur", "olimpiada"],
    subject: "Tarix",
    answer:
      "AMIR TEMUR (1336–1405) — buyuk sarkarda va davlat arbobi, Temuriylar imperiyasining asoschisi. Poytaxti Samarqand bo'lgan.\n\nBOBUR (1483–1530) — temuriy shoh va mashhur shoir, „Boburnoma“ asarining muallifi, Hindistonda Boburiylar sulolasiga asos solgan.",
  },
  {
    keys: ["kimyo", "element", "atom"],
    subject: "Kimyo",
    answer:
      "ATOM — kimyoviy elementning eng kichik zarrasi. Proton, neytron va electrondan tashkil topgan.\n\n• Atom raqami = protonlar soni.\n• Kimyoviy bog'lanishlar: ionli, kovalent va metallik.\n• Suv formulasi H₂O — 2 vodorod va 1 kislorod atomi.",
  },
];

function lookupWord(text: string): string | null {
  const lower = text.toLowerCase();
  const asksTranslation = /so'zi|sozi|tarjima|ma'nosi|manosi|what is|inglizcha|ma'no/.test(lower);
  if (!asksTranslation) return null;
  const found = WORDS.find((w) => lower.includes(w.word.toLowerCase()));
  if (!found) return null;
  return `${found.word} /${found.transcription.replace(/^\/|\/$/g, "")}/ — ${found.translation}.\n\nMisol: ${found.example}\nTarjimasi: ${found.exampleUz}`;
}

export function generateDemoReply(input: string): DemoReply {
  const text = input.trim();
  const lower = text.toLowerCase();

  if (/^(assalomu|salom|hi|hello|xayrli)/.test(lower) && text.length < 40) {
    return {
      subject: "umumiy",
      content:
        "Assalomu alaykum! 👋 Men sizning AI o'qituvchingizman. Savol bering — masalan:\n\n• „2x + 5 = 15 tenglamani yechib ber“\n• „Present Perfect qanday ishlatiladi?“\n• „Nyuton qonunlarini tushuntir“\n\nEslatma: hozir DEMO rejim ishlayapti. To'liq AI imkoniyatlari uchun serverga OPENAI_API_KEY ulanishi kerak.",
    };
  }

  if (/rahmat|thanks|thank you|yaxshi|tushundim/.test(lower) && text.length < 40) {
    return { subject: "umumiy", content: "Iltimos! 😊 Yana savol bo'lsa, bemalol yozing. Men har doim yordam berishga tayyorman." };
  }

  const math = extractMath(text);
  if (math) {
    const simple = text.match(/^\s*(-?\d+(?:[.,]\d+)?)\s*([+\-*/×÷^])\s*(\d+(?:[.,]\d+)?)\s*=?\s*$/);
    const operationNames: Record<string, string> = {
      "+": "qo'shish",
      "-": "ayirish",
      "*": "ko'paytirish",
      "×": "ko'paytirish",
      "/": "bo'lish",
      "÷": "bo'lish",
      "^": "darajaga ko'tarish",
    };
    let steps = "";
    if (simple) {
      const [, a, op, b] = simple;
      steps = `\n\nTushuntirish: ${a} ni ${b} ga ${operationNames[op] ?? "amal qilamiz"} — natija ${prettyNumber(math.value)} bo'ladi.`;
    } else {
      steps = "\n\nAmallar bajarish tartibi: avval qavs ichi, so'ngra ko'paytirish/bo'lish, oxirida qo'shish/ayirish.";
    }
    return {
      subject: "Matematika",
      content: `Hisoblaymiz: ${math.expression.replace(/\*/g, "×").replace(/\//g, "÷")} = ${prettyNumber(math.value)}.${steps}\n\n(Bu DEMO rejimidagi mahalliy hisoblagich. Murakkab masalalar uchun AI API ulanishini yoqing.)`,
    };
  }

  const translated = lookupWord(text);
  if (translated) return { subject: "Ingliz tili", content: translated };

  const topic = TOPICS.find((t) => t.keys.some((key) => lower.includes(key)));
  if (topic) return { subject: topic.subject, content: topic.answer };

  if (/qanday|nima|tushuntir|yech|misol|savol/.test(lower)) {
    return {
      subject: "umumiy",
      content:
        "Savolingizni aniqroq yozib bersangiz, yaxshiroq tushuntirib beraman. Masalan:\n\n• „Kvadrat tenglamaning ildizini qanday topaman?“\n• „3/4 + 1/2 ni hisobla“\n• „Irregular verbs so'zining ma'nosi nima?“\n\nHozir DEMO rejim: javoblar mahalliy bilim bazasi asosida yaratiladi. AI API ulansa, istalgan mavzuni chuqur tushuntira olaman.",
    };
  }

  return {
    subject: "umumiy",
    content:
      "Men matematika, ingliz tili, fizika, kimyo, biologiya, informatika va tarix bo'yicha yordam bera olaman.\n\nQuyidagilarni sinab ko'ring:\n• „25 × 4 + 10 = ?“\n• „Present Perfect qoidasi\"\n• „Pifagor teoremasi nima?\"\n\nDEMO rejim: javoblar qurilma ichidagi bilim bazasidan olinadi.",
  };
}
