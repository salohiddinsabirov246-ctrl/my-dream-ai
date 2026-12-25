import { spawn, spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const FRONTEND_PORT = 5173;
const BACKEND_PORT = 5000;
const FRONTEND_URL = `http://localhost:${FRONTEND_PORT}`;
const isWin = process.platform === "win32";
const children = [];
let shuttingDown = false;

console.log("My Dream AI ishga tushirilmoqda...");

function freePort(port) {
  try {
    if (isWin) {
      const result = spawnSync("powershell.exe", [
        "-NoProfile",
        "-Command",
        `Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique`,
      ], { encoding: "utf8" });
      const pids = (result.stdout || "")
        .split(/\s+/)
        .map((v) => v.trim())
        .filter((v) => /^\d+$/.test(v) && v !== String(process.pid));
      for (const pid of pids) {
        spawnSync("taskkill", ["/PID", pid, "/T", "/F"], { stdio: "ignore" });
        console.log(`[dev] ${port}-port bo'shatildi (PID ${pid})`);
      }
      return;
    }
    const result = spawnSync("sh", ["-lc", `lsof -ti tcp:${port}`], { encoding: "utf8" });
    const pids = (result.stdout || "").split(/\s+/).filter((v) => /^\d+$/.test(v));
    for (const pid of pids) {
      spawnSync("kill", ["-9", pid], { stdio: "ignore" });
      console.log(`[dev] ${port}-port bo'shatildi (PID ${pid})`);
    }
  } catch {
    // port tekshiruvi muvaffaqiyatsiz bo'lsa, ishga tushirishni davom ettiramiz
  }
}

function start(name, cwd) {
  const command = isWin ? "cmd.exe" : "npm";
  const args = isWin ? ["/d", "/s", "/c", "npm run dev"] : ["run", "dev"];
  const child = spawn(command, args, {
    cwd,
    stdio: "inherit",
    shell: false,
  });
  child.on("exit", (code) => {
    if (!shuttingDown && code !== 0) {
      console.error(`[${name}] to'xtadi (kod: ${code})`);
    }
  });
  children.push(child);
}

function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (isWin) spawn("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    else child.kill("SIGTERM");
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

freePort(BACKEND_PORT);
freePort(FRONTEND_PORT);

start("backend", join(root, "backend"));
start("frontend", join(root, "frontend"));

async function waitAndOpen() {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(FRONTEND_URL);
      if (res.ok) {
        ready = true;
        break;
      }
    } catch {
      // hali tayyor emas
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  if (!ready) {
    console.log(`\nFrontend avtomatik ochilmadi. Qo'lda oching: ${FRONTEND_URL}`);
    return;
  }
  console.log(`\nBrauzer ochilmoqda: ${FRONTEND_URL}`);
  const cmd = isWin ? "cmd.exe" : process.platform === "darwin" ? "open" : "xdg-open";
  const args = isWin
    ? ["/d", "/s", "/c", `start "" ${FRONTEND_URL}`]
    : [FRONTEND_URL];
  spawn(cmd, args, { stdio: "ignore", shell: false }).on("error", () => {});
}

void waitAndOpen();
