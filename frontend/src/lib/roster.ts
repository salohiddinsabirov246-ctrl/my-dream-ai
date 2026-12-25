export const GRADES = ["1", "2", "3", "4", "5"] as const;
export const GROUP_NAMES = ["Oxford", "Stanford", "Academy"] as const;

export interface RosterStudent {
  firstName: string;
  lastName: string;
}

// Academy guruhi ro'yxati. Familiyasi berilmagan o'quvchilarda lastName bo'sh.
export const ACADEMY_STUDENTS: RosterStudent[] = [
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

function tokens(value: string): string[] {
  return value
    .trim()
    .replace(/[‘’ʼ´`]/g, "'")
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

export function findAcademyStudent(firstName: string, lastName: string): RosterStudent | undefined {
  const entered = tokens(`${firstName} ${lastName}`);
  if (entered.length === 0) return undefined;
  const sortedEntered = [...entered].sort().join(" ");

  const exact = ACADEMY_STUDENTS.find((student) => {
    const entry = tokens(`${student.lastName} ${student.firstName}`);
    if (entry.length === 1) return entered.includes(entry[0]);
    return [...entry].sort().join(" ") === sortedEntered;
  });
  if (exact) return exact;

  // Familiyasiz faqat ism kiritilsa: ism ro'yxatda yagona bo'lsa, o'sha o'quvchi topiladi.
  if (entered.length !== 1) return undefined;
  const byFirstName = ACADEMY_STUDENTS.filter((student) => tokens(student.firstName)[0] === entered[0]);
  return byFirstName.length === 1 ? byFirstName[0] : undefined;
}
