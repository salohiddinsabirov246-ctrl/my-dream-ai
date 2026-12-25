import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import {
  CalendarDays,
  ExternalLink,
  Film,
  Play,
  Plus,
  Search,
  Trash2,
  UserRound,
  Video,
} from "lucide-react";
import { EmptyState, Modal, PageHeader } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { SUBJECTS, type VideoItem } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

const FILTERS = ["Barcha", ...SUBJECTS, "Umumiy"];

function youtubeId(raw: string): string | null {
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return url.pathname.slice(1).split("/")[0] || null;
    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      const match = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
      return match?.[1] ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

function videoKind(url: string): { type: "youtube"; id: string } | { type: "file" } | { type: "link" } {
  const id = youtubeId(url);
  if (id) return { type: "youtube", id };
  if (/\.(mp4|webm|ogg|mov)(\?|$)/i.test(url.trim())) return { type: "file" };
  return { type: "link" };
}

const EMPTY_FORM = { title: "", url: "", description: "", subject: "Umumiy" };

export default function VideosPage() {
  const { data, hydrated, adminUnlocked, currentStudent, addVideo, removeVideo } = useStore();
  const { session } = useAuth();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Barcha");
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [watching, setWatching] = useState<VideoItem | null>(null);

  const author = [session?.firstName ?? currentStudent?.firstName, session?.lastName ?? currentStudent?.lastName]
    .filter(Boolean)
    .join(" ") || "O'quvchi";

  const videos = useMemo(
    () =>
      (data.videos ?? [])
        .filter((v) => filter === "Barcha" || v.subject === filter)
        .filter((v) => `${v.title} ${v.description} ${v.author}`.toLowerCase().includes(query.toLowerCase().trim())),
    [data.videos, filter, query],
  );

  function submit(e: FormEvent) {
    e.preventDefault();
    const url = form.url.trim();
    if (!form.title.trim() || !url) return;
    addVideo({
      title: form.title.trim(),
      url,
      description: form.description.trim() || "Tavsif qo'shilmagan",
      subject: form.subject,
      author,
    });
    setForm(EMPTY_FORM);
    setFormOpen(false);
  }

  return (
    <div>
      <PageHeader
        title="Videolar"
        description="O'quvchilar va maktab videolari shu yerda saqlanadi. YouTube havolasi yoki to'g'ridan-to'g'ri video faylini qo'shing."
        icon={Video}
        actions={
          <button onClick={() => setFormOpen(true)} className="btn-primary">
            <Plus className="h-4 w-4" /> Video qo'shish
          </button>
        }
      />

      <div className="hero-gradient relative mb-6 animate-fade-up overflow-hidden rounded-3xl p-6 text-white sm:p-8">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 animate-float items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
              <Film className="h-7 w-7 text-cyan-300" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Video markaz</p>
              <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">O'quvchilar videolari</h3>
              <p className="mt-1 text-xs text-blue-100/70">Jami {(data.videos ?? []).length} ta video saqlangan</p>
            </div>
          </div>
          <div className="relative flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur">
            <Search className="h-4 w-4 text-blue-200" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Video qidirish..."
              className="w-44 bg-transparent text-sm text-white outline-none placeholder:text-blue-200/60 sm:w-56"
            />
          </div>
        </div>
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "shrink-0 rounded-xl px-4 py-2 text-xs font-bold transition",
              filter === f
                ? "bg-navy-600 text-white shadow-soft"
                : "bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-navy-50 hover:text-navy-700",
            )}
          >
            {f}
            <span className="ml-2 opacity-60">
              {f === "Barcha" ? (data.videos ?? []).length : (data.videos ?? []).filter((v) => v.subject === f).length}
            </span>
          </button>
        ))}
      </div>

      {videos.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Video}
            title={query || filter !== "Barcha" ? "Video topilmadi" : "Hozircha video yo'q"}
            description={
              query || filter !== "Barcha"
                ? "Qidiruv yoki filtrni o'zgartirib ko'ring."
                : "Birinchi videoni qo'shing — u barcha o'quvchilarga ko'rinadi."
            }
            action={
              !(query || filter !== "Barcha") && (
                <button onClick={() => setFormOpen(true)} className="btn-primary">
                  <Plus className="h-4 w-4" /> Video qo'shish
                </button>
              )
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {videos.map((item, i) => {
            const kind = videoKind(item.url);
            const thumb = kind.type === "youtube" ? `https://img.youtube.com/vi/${kind.id}/hqdefault.jpg` : null;
            const canDelete = adminUnlocked || item.author === author;
            return (
              <article
                key={item.id}
                className="card card-hover animate-fade-up overflow-hidden"
                style={{ animationDelay: `${i * 55}ms` } as CSSProperties}
              >
                <button
                  onClick={() => setWatching(item)}
                  className="group relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-navy-700 to-blue-600"
                  aria-label={`${item.title} videoni ko'rish`}
                >
                  {thumb ? (
                    <img src={thumb} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="grid-pattern flex h-full w-full items-center justify-center">
                      <Film className="h-12 w-12 text-white/50" />
                    </div>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-navy-950/25 transition group-hover:bg-navy-950/40">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-navy-700 shadow-float transition group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>
                  <span className="chip absolute left-3 top-3 bg-white/95 text-[10px] text-navy-700">{item.subject}</span>
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-base font-extrabold leading-snug text-ink">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-[13px] leading-relaxed text-slate-500">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-navy-50 text-navy-600">
                        <UserRound className="h-3.5 w-3.5" />
                      </span>
                      <span className="max-w-[110px] truncate font-semibold">{item.author}</span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {hydrated && formatDate(item.date)}
                      </span>
                    </div>
                    {canDelete && (
                      <button
                        onClick={() => {
                          if (window.confirm("Bu videoni o'chirishni xohlaysizmi?")) removeVideo(item.id);
                        }}
                        className="rounded-lg p-1.5 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                        aria-label="Videoni o'chirish"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Video qo'shish" description="YouTube havolasi yoki .mp4/.webm fayl havolasini kiriting.">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">Sarlavha</label>
            <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Masalan: Matematika bo'yicha video dars" />
          </div>
          <div>
            <label className="label">Video havolasi</label>
            <input
              className="input"
              required
              type="url"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              placeholder="https://www.youtube.com/watch?v=... yoki https://.../video.mp4"
            />
          </div>
          <div>
            <label className="label">Fan / bo'lim</label>
            <select className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
              <option value="Umumiy">Umumiy</option>
              {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Qisqa tavsif</label>
            <textarea className="input min-h-24 resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Video haqida qisqacha..." />
          </div>
          <p className="text-xs text-slate-400">Muallif: <span className="font-semibold text-slate-600">{author}</span></p>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="btn-ghost">Bekor qilish</button>
            <button type="submit" className="btn-primary"><Plus className="h-4 w-4" /> Saqlash</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(watching)}
        onClose={() => setWatching(null)}
        title={watching?.title ?? ""}
        description={watching ? `${watching.author} · ${watching.subject}` : undefined}
        wide
      >
        {watching && (() => {
          const kind = videoKind(watching.url);
          if (kind.type === "youtube") {
            return (
              <div className="aspect-video overflow-hidden rounded-2xl bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${kind.id}`}
                  title={watching.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            );
          }
          if (kind.type === "file") {
            return (
              <video controls src={watching.url} className="aspect-video w-full rounded-2xl bg-black" />
            );
          }
          return (
            <a href={watching.url} target="_blank" rel="noreferrer" className="btn-primary">
              <ExternalLink className="h-4 w-4" /> Videoni ochish
            </a>
          );
        })()}
        {watching?.description && <p className="mt-4 text-sm leading-relaxed text-slate-500">{watching.description}</p>}
      </Modal>
    </div>
  );
}
