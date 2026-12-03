"use client";
import { useState, useEffect } from "react";
import { Star, Check } from "lucide-react";
import C from "../data/siteContent";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const live = !!(URL && KEY);
const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
const SERVICES = [...C.services.map((s) => s.title), "Online Academy"];
const Stars = ({ n, size = 16 }) => <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={size} className={i <= n ? "fill-rose text-rose" : "text-line"} />)}</div>;

export default function Reviews() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [f, setF] = useState({ name: "", service: SERVICES[0], rating: 5, text: "", site: "" });
  const [hover, setHover] = useState(0);
  const [st, setSt] = useState("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        if (live) { const r = await fetch(`${URL}/rest/v1/reviews?select=id,name,service,rating,text,created_at&approved=eq.true&order=created_at.desc&limit=30`, { headers: H }); if (r.ok) setList(await r.json()); }
        else setList(JSON.parse(localStorage.getItem("aa_reviews") || "[]"));
      } catch {}
      setLoading(false);
    })();
  }, []);

  const submit = async (e) => {
    e.preventDefault(); setMsg("");
    if (f.site) return; // honeypot: bots fill this hidden field
    const name = f.name.trim(), text = f.text.trim();
    if (name.length < 2) return setMsg("Please enter your name.");
    if (text.length < 20) return setMsg("Please write at least 20 characters.");
    try {
      if (Date.now() - (+localStorage.getItem("aa_last") || 0) < 60000) return setMsg("Please wait a minute before sending another review.");
      setSt("sending");
      if (live) {
        const r = await fetch(`${URL}/rest/v1/reviews`, { method: "POST", headers: { ...H, Prefer: "return=minimal" }, body: JSON.stringify({ name, service: f.service, rating: f.rating, text }) });
        if (!r.ok) throw new Error("fail");
      } else {
        const n = [{ id: Date.now(), name, service: f.service, rating: f.rating, text, created_at: new Date().toISOString() }, ...list];
        localStorage.setItem("aa_reviews", JSON.stringify(n)); setList(n);
      }
      localStorage.setItem("aa_last", String(Date.now()));
      setSt("done"); setF({ ...f, name: "", text: "", rating: 5 });
    } catch { setSt("idle"); setMsg("Couldn't send your review. Please try again."); }
  };

  const avg = list.length ? (list.reduce((a, b) => a + b.rating, 0) / list.length).toFixed(1) : null;
  return (
    <section id="reviews" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-3">Client Reviews</p><h2 className="h2">Share your experience</h2>
          {avg && <div className="mt-4 flex items-center justify-center gap-3"><Stars n={Math.round(avg)} /><span className="text-sm text-taupe">{avg} from {list.length} review{list.length > 1 ? "s" : ""}</span></div>}
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-h-[560px] space-y-4 overflow-y-auto pr-1">
            {loading ? <p className="text-taupe">Loading reviews…</p> : list.length === 0 ? <div className="card p-8 text-center text-taupe">No reviews yet. Be the first to share your experience!</div> :
              list.map((r) => (
                <figure key={r.id} className="card p-6">
                  <div className="flex items-center justify-between"><Stars n={r.rating} /><span className="text-xs text-taupe">{new Date(r.created_at).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</span></div>
                  <blockquote className="mt-3 whitespace-pre-line text-sm leading-relaxed">“{r.text}”</blockquote>
                  <figcaption className="mt-4 text-sm"><b className="font-semibold">{r.name}</b> <span className="text-taupe">· {r.service}</span></figcaption>
                </figure>))}
          </div>
          <div className="card sticky top-24 p-7">
            {st === "done" ? (
              <div className="py-6 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage text-roseD"><Check /></div>
                <h3 className="font-serif text-2xl">Thank you!</h3>
                <p className="mt-2 text-sm text-taupe">{live ? "Your review will appear once it has been approved." : "Your review was added (demo mode)."}</p>
                <button className="btn-o mt-6" onClick={() => setSt("idle")}>Write another</button></div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <h3 className="font-serif text-2xl">Leave a review</h3>
                <div className="flex gap-1" onMouseLeave={() => setHover(0)}>{[1, 2, 3, 4, 5].map((i) => (
                  <button type="button" key={i} aria-label={`${i} star`} onMouseEnter={() => setHover(i)} onClick={() => setF({ ...f, rating: i })}><Star size={28} className={i <= (hover || f.rating) ? "fill-rose text-rose" : "text-line"} /></button>))}</div>
                <input className="inp" placeholder="Your name" maxLength={60} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                <select className="inp" value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select>
                <textarea rows={5} className="inp" placeholder="Tell us about your experience…" maxLength={600} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} />
                <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.site} onChange={(e) => setF({ ...f, site: e.target.value })} />
                {msg && <p className="text-sm text-red-500">{msg}</p>}
                <button className="btn w-full" disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Submit Review"}</button>
                <p className="text-center text-xs text-taupe">{live ? "Reviews are checked before they appear." : "Demo mode: reviews are saved on this device only."}</p>
              </form>)}
          </div>
        </div>
      </div>
    </section>
  );
}
