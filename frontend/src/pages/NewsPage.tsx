
import { useState, type CSSProperties, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Megaphone, Newspaper, Plus, Search, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { EmptyState, Modal, PageHeader } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { NewsCategory } from "@/lib/types";
import { cn, dateOffset, formatDate } from "@/lib/utils";

const CATEGORY_STYLE: Record<NewsCategory, string> = {
  "e'lon": "bg-blue-50 text-blue-700 ring-blue-100",
  tadbir: "bg-violet-50 text-violet-700 ring-violet-100",
  muhim: "bg-rose-50 text-rose-700 ring-rose-100",
};

const FILTERS: Array<NewsCategory | "Barcha"> = ["Barcha", "e'lon", "tadbir", "muhim"];

export default function NewsPage() {
  const { data, hydrated, adminUnlocked, addNews, removeNews } = useStore();
  const [filter, setFilter] = useState<NewsCategory | "Barcha">("Barcha");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", category: "e'lon" as NewsCategory, author: "Ma'muriyat" });

  const items = data.news
    .filter((n) => filter === "Barcha" || n.category === filter)
    .filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase().trim()))
    .sort((a, b) => b.date.localeCompare(a.date));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.body.trim()) return;
    addNews({
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
      author: form.author.trim() || "Ma'muriyat",
      date: dateOffset(0),
    });
    setForm({ title: "", body: "", category: "e'lon", author: "Ma'muriyat" });
    setModalOpen(false);
  }

  return (
    <div>
      <PageHeader
        title="Maktab yangiliklari"
        description="Maktabdagi e'lonlar, tadbirlar va muhim xabarlar bilan doimo xabardor bo'ling."
        icon={Newspaper}
        actions={
          adminUnlocked
            ? <button onClick={() => setModalOpen(true)} className="btn-primary"><Plus className="h-4 w-4" /> Yangilik qo'shish</button>
            : <Link to="/admin" className="btn-soft"><ShieldCheck className="h-4 w-4" /> Admin kirish</Link>
        }
      />

      <div className="hero-gradient relative mb-6 animate-fade-up overflow-hidden rounded-3xl p-6 text-white sm:p-8">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 animate-float items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
              <Megaphone className="h-7 w-7 text-cyan-300" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Axborot markazi</p>
              <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">Maktab hayoti yangiliklari</h3>
              <p className="mt-1 text-xs text-blue-100/70">Jami {data.news.length} ta xabar e'lon qilingan</p>
            </div>
          </div>
          <div className="relative flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur">
            <Search className="h-4 w-4 text-blue-200" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Yangilik qidirish..."
              className="w-44 bg-transparent text-sm text-white outline-none placeholder:text-blue-200/60 sm:w-56"
            />
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-bold transition",
              filter === f ? "bg-navy-600 text-white shadow-soft" : "bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-navy-50 hover:text-navy-700",
            )}
          >
            {f === "Barcha" ? "Barcha xabarlar" : f}
            <span className="ml-2 opacity-60">{f === "Barcha" ? data.news.length : data.news.filter((n) => n.category === f).length}</span>
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="card">
          <EmptyState icon={Newspaper} title="Xabarlar topilmadi" description="Qidiruv yoki filtr o'zgartirishga harakat qiling." />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, i) => (
            <article key={item.id} className="card card-hover animate-fade-up flex flex-col overflow-hidden" style={{ animationDelay: `${i * 55}ms` } as CSSProperties}>
              <div className={cn("h-1.5", item.category === "muhim" ? "bg-gradient-to-r from-rose-400 to-rose-600" : item.category === "tadbir" ? "bg-gradient-to-r from-violet-400 to-violet-600" : "bg-gradient-to-r from-blue-400 to-navy-600")} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <span className={cn("chip ring-1 ring-inset", CATEGORY_STYLE[item.category])}>{item.category}</span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400"><CalendarDays className="h-3.5 w-3.5" />{hydrated ? formatDate(item.date) : ""}</span>
                </div>
                <h3 className="mt-4 text-base font-extrabold leading-snug text-ink">{item.title}</h3>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-slate-500">{item.body}</p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-navy-50 text-navy-600"><UserRound className="h-3.5 w-3.5" /></span>
                    {item.author}
                  </span>
                  {adminUnlocked && (
                    <button
                      onClick={() => { if (window.confirm("Bu yangilikni o'chirishni xohlaysizmi?")) removeNews(item.id); }}
                      className="rounded-lg p-1.5 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                      aria-label="Yangilikni o'chirish"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Yangi yangilik qo'shish" description="Xabarni to'ldiring va e'lon qiling.">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">Sarlavha</label>
            <input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Masalan: Olimpiada natijalari" />
          </div>
          <div>
            <label className="label">To'liq matn</label>
            <textarea className="input min-h-32 resize-none" required value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Xabar matni..." />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Kategoriya</label>
              <select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as NewsCategory })}>
                <option value="e'lon">E'lon</option>
                <option value="tadbir">Tadbir</option>
                <option value="muhim">Muhim xabar</option>
              </select>
            </div>
            <div>
              <label className="label">Muallif</label>
              <input className="input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-ghost">Bekor qilish</button>
            <button type="submit" className="btn-primary"><Plus className="h-4 w-4" /> E'lon qilish</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
