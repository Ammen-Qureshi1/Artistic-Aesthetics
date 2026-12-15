"use client";
import { useState, useEffect, useRef } from "react";
import { Sparkles, Paintbrush, Flower2, Clapperboard, Star, Play, X, Menu, Plus, Minus, ChevronDown, Check, ShieldCheck, Droplets, Leaf, Instagram, Youtube, Music2, MessageCircle, MapPin, Phone, Mail, Clock, Wand2 } from "lucide-react";
import C from "../data/siteContent";
import Chatbot from "./Chatbot";
import Reviews from "./Reviews";

const money = (n) => "PKR " + n.toLocaleString("en-US");
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const ICONS = { sparkles: Sparkles, brush: Paintbrush, flower: Flower2, film: Clapperboard, shield: ShieldCheck, drop: Droplets, leaf: Leaf };
const BG = ["bg-blush", "bg-lav", "bg-sage", "bg-pearl"];

function Img({ src, alt, className = "", i = 0 }) {
  return <div className={`overflow-hidden ${BG[i % 4]} ${className}`}><img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" /></div>;
}
function Modal({ onClose, children, wide }) {
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className={`pop relative max-h-[92vh] w-full overflow-y-auto rounded-3xl bg-ivory p-6 md:p-8 ${wide ? "max-w-3xl" : "max-w-lg"}`} onClick={(e) => e.stopPropagation()}>
        <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white p-2 hover:bg-blush"><X size={16} /></button>
        {children}
      </div>
    </div>
  );
}
const Head = ({ eyebrow, title, sub }) => (
  <div className="mx-auto mb-12 max-w-2xl text-center"><p className="eyebrow mb-3">{eyebrow}</p><h2 className="h2">{title}</h2>{sub && <p className="mt-4 text-taupe">{sub}</p>}</div>
);

export default function Site() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [lightbox, setLightbox] = useState(null);
  const [quiz, setQuiz] = useState(false);
  const [course, setCourse] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [filter, setFilter] = useState("All");
  const [acFilter, setAcFilter] = useState("All Courses");
  const [open, setOpen] = useState(0);
  const [bookTab, setBookTab] = useState(0);
  const [q, setQ] = useState({ service: "bridal", guests: 0, addons: [] });
  const empty = { name: "", phone: "", date: "", slot: "Morning", service: "Signature Bridal", loc: "Studio", notes: "" };
  const [f, setF] = useState(empty);
  const [s, setS] = useState({ brand: "", person: "", phone: "", dates: "", talent: "", brief: "" });
  const [err, setErr] = useState({});
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState([]);
  const [pos, setPos] = useState(50);
  const baRef = useRef(null);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => { const h = () => setScrolled(window.scrollY > 24); h(); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(""), 3500); return () => clearTimeout(t); } }, [toast]);

  const cats = ["All", "Bridal", "Party", "Henna", "SFX"];
  const count = (c) => (c === "All" ? C.inspiration.length : C.inspiration.filter((p) => p.cat === c).length);
  const items = filter === "All" ? C.inspiration : C.inspiration.filter((p) => p.cat === filter);

  // Quote math
  const svc = C.services.find((x) => x.id === q.service);
  const addons = C.addons.filter((a) => q.addons.includes(a.id));
  const total = svc.price + q.guests * C.guestPrice + addons.reduce((a, b) => a + b.price, 0);
  const summary = `${svc.quoteName} — ${money(svc.price)}${q.guests ? `\n+ ${q.guests} extra guest(s) — ${money(q.guests * C.guestPrice)}` : ""}${addons.map((a) => `\n+ ${a.name} — ${money(a.price)}`).join("")}\nEstimated total: ${money(total)} (30% deposit: ${money(Math.round(total * 0.3))})`;

  const toBooking = (patch) => { setBookTab(0); setF((p) => ({ ...p, ...patch })); setTimeout(() => go("booking"), 50); };
  const pickService = (id) => { setQ({ ...q, service: id }); go("quote"); };

  // Before/After drag
  const drag = (e) => { const r = baRef.current.getBoundingClientRect(); const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; setPos(Math.max(0, Math.min(100, (x / r.width) * 100))); };
  const startDrag = (e) => { drag(e); const mv = (ev) => drag(ev); const up = () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseup", up); window.removeEventListener("touchmove", mv); window.removeEventListener("touchend", up); }; window.addEventListener("mousemove", mv); window.addEventListener("mouseup", up); window.addEventListener("touchmove", mv); window.addEventListener("touchend", up); };

  // Booking
  const refId = () => `AA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const submit = (e) => {
    e.preventDefault(); const er = {};
    if (bookTab === 0) { if (!f.name.trim()) er.name = 1; if (f.phone.replace(/\D/g, "").length < 10) er.phone = 1; if (!f.date || f.date < today) er.date = 1; }
    else { if (!s.brand.trim()) er.brand = 1; if (!s.person.trim()) er.person = 1; if (s.phone.replace(/\D/g, "").length < 10) er.phone = 1; if (!s.dates.trim()) er.dates = 1; if (!s.brief.trim()) er.brief = 1; }
    setErr(er); if (Object.keys(er).length) return;
    const rows = bookTab === 0
      ? [["Name", f.name], ["Phone", f.phone], ["Date", f.date], ["Time", f.slot], ["Service", f.service], ["Location", f.loc], ["Notes", f.notes || "—"]]
      : [["Production", s.brand], ["Contact", s.person], ["Phone", s.phone], ["Shoot dates", s.dates], ["Talent", s.talent || "—"], ["Brief", s.brief]];
    setConfirm({ ref: refId(), rows });
  };
  const waLink = (c) => `https://wa.me/${C.brand.whatsapp}?text=${encodeURIComponent(`Hi Artistic Aesthetics! Booking ref ${c.ref}\n` + c.rows.map((r) => r.join(": ")).join("\n"))}`;
  const E = (k) => (err[k] ? "!border-red-300" : "");

  // Quiz
  const QZ = [
    { t: "What's the occasion?", o: ["Wedding / Barat", "Walima / Reception", "Mehndi / Dholki", "Party / Shoot"] },
    { t: "Which vibe feels like you?", o: Object.keys(C.quizVibes) },
    { t: "Your outfit tone?", o: ["Reds & Maroons", "Pastels & Neutrals", "Jewel Tones", "Black / Metallics"] },
  ];
  const pickAns = (a) => { setAns([...ans, a]); setStep(step + 1); };
  const closeQuiz = () => { setQuiz(false); setStep(0); setAns([]); };
  const vibe = ans[1];
  const quizService = ans[0]?.startsWith("Party") || ans[0]?.startsWith("Mehndi") ? "Party Glam" : "Signature Bridal";

  const acItems = acFilter === "All Courses" ? C.academy : C.academy.filter((a) => (acFilter === "Free Tips" ? a.type === "Free Tip" : a.type === "Masterclass"));

  return (
    <main className="overflow-x-hidden">
      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled ? "border-b border-line bg-[#FAF7F5]/85 backdrop-blur-md" : ""}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2 font-serif text-2xl font-semibold"><Sparkles size={18} className="text-rose" />{C.brand.name}</a>
          <nav className="hidden items-center gap-7 text-sm text-taupe lg:flex">{C.nav.map(([l, id]) => <button key={id} onClick={() => go(id)} className="transition hover:text-ink">{l}</button>)}</nav>
          <button onClick={() => go("booking")} className="btn hidden lg:inline-flex">Book Appointment</button>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setMenu(true)}><Menu /></button>
        </div>
      </header>
      <div className={`fixed inset-0 z-[70] transition ${menu ? "visible" : "invisible"}`}>
        <div className={`absolute inset-0 bg-ink/40 transition-opacity ${menu ? "opacity-100" : "opacity-0"}`} onClick={() => setMenu(false)} />
        <aside className={`absolute right-0 top-0 h-full w-72 bg-ivory p-6 shadow-xl transition-transform duration-300 ${menu ? "translate-x-0" : "translate-x-full"}`}>
          <button className="mb-8" onClick={() => setMenu(false)}><X /></button>
          <div className="flex flex-col gap-5 font-serif text-2xl">{C.nav.map(([l, id]) => <button key={id} className="text-left" onClick={() => { setMenu(false); setTimeout(() => go(id), 200); }}>{l}</button>)}</div>
          <button className="btn mt-8 w-full" onClick={() => { setMenu(false); setTimeout(() => go("booking"), 200); }}>Book Appointment</button>
        </aside>
      </div>

      {/* HERO */}
      <section id="top" className="relative px-5 pb-20 pt-32 lg:pt-40">
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-blush opacity-70 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-lav opacity-50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="eyebrow inline-block rounded-full bg-blush px-4 py-2">Bridal • Party • Henna • SFX Artistry</span>
            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.05] md:text-7xl">Where Timeless Elegance Meets <em className="text-rose">Creative Artistry.</em></h1>
            <p className="mt-6 max-w-lg text-lg text-taupe">Luxury bridal makeup and intricate henna for your most important days, cinematic SFX for the screen — and online makeup education to learn the craft yourself.</p>
            <div className="mt-8 flex flex-wrap gap-3"><button className="btn" onClick={() => go("booking")}>Book Your Date</button><button className="btn-o" onClick={() => go("inspiration")}>Explore inspiration</button></div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe">{["100% Authentic Luxury Kit", "Home Service Available", "Online & Local"].map((t) => <span key={t} className="flex items-center gap-2"><Check size={14} className="text-rose" />{t}</span>)}</div>
          </div>
          <div className="relative mx-auto h-[520px] w-full max-w-lg lg:h-[600px]">
            <Img src={C.hero.a} alt="Bridal glam" className="absolute right-0 top-0 h-[460px] w-[78%] rounded-t-[200px] rounded-b-3xl shadow-xl lg:h-[540px]" />
            <Img src={C.hero.b} alt="Henna art" i={1} className="absolute bottom-0 left-0 h-56 w-48 rounded-3xl border-4 border-ivory shadow-xl" />
            <div className="absolute right-2 top-[60%] rounded-2xl border border-white/60 bg-white/60 px-5 py-3 text-sm font-semibold shadow-lg backdrop-blur-md"><Sparkles size={14} className="mr-2 inline text-rose" />Now Booking 2026–2027 Events</div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <Head eyebrow="Our Services" title="Four pillars of artistry" sub="From heirloom bridal looks to prosthetic transformations." />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {C.services.map((sv, i) => { const I = ICONS[sv.icon]; return (
              <div key={sv.id} className="card relative flex flex-col p-7 transition hover:-translate-y-1 hover:shadow-lg">
                {sv.badge && <span className="pill absolute right-5 top-5 bg-blush">{sv.badge}</span>}
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full text-rose ${BG[i]}`}><I size={22} /></div>
                <h3 className="font-serif text-2xl font-medium">{sv.title}</h3>
                <p className="mt-2 text-sm font-semibold text-roseD">Starting from {money(sv.price)}</p>
                <p className="mb-4 flex items-center gap-1 text-xs text-taupe"><Clock size={12} />{sv.duration}</p>
                <ul className="mb-6 flex-1 space-y-2 text-sm text-taupe">{sv.points.map((p) => <li key={p} className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-rose" />{p}</li>)}</ul>
                <button onClick={() => pickService(sv.id)} className="text-left text-sm font-semibold text-roseD hover:underline">Select in Quote Builder →</button>
              </div>); })}
          </div>
        </div>
      </section>

      {/* INSPIRATION */}
      <section id="inspiration" className="bg-pearl px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <Head eyebrow="Inspiration" title="Looks we've loved creating" />
          <div className="mb-6 flex flex-wrap justify-center gap-2">{cats.map((c) => <button key={c} onClick={() => setFilter(c)} className={`tab ${filter === c ? "tab-on" : ""}`}>{c} ({count(c)})</button>)}</div>
          {filter === "SFX" && <div className="pop mx-auto mb-6 max-w-2xl rounded-2xl bg-lav px-6 py-4 text-center text-sm"><b className="font-semibold">Cinematic & Prosthetic Artistry</b> — Designed for film, theatre, and creative shoots.</div>}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, i) => (
              <button key={p.id} onClick={() => setLightbox(p)} className="group relative aspect-[4/5] overflow-hidden rounded-2xl text-left">
                <div className={`h-full w-full ${BG[i % 4]}`}><img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                {p.reel && <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold backdrop-blur"><Play size={11} className="fill-rose text-rose" />Video Reel</span>}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5 text-white"><p className="text-xs uppercase tracking-widest opacity-80">{p.cat}</p><p className="font-serif text-2xl">{p.title}</p></div>
              </button>))}
          </div>

          <div className="mx-auto mt-20 max-w-3xl">
            <h3 className="mb-6 text-center font-serif text-3xl">The transformation</h3>
            <div ref={baRef} onMouseDown={startDrag} onTouchStart={startDrag} className="relative aspect-[4/3] cursor-ew-resize select-none overflow-hidden rounded-3xl bg-blush shadow-xl touch-pan-y">
              <img src={C.beforeAfter.after} alt="After" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><img src={C.beforeAfter.before} alt="Before" draggable={false} className="h-full w-full object-cover grayscale-[40%]" /></div>
              <span className="pill absolute left-4 top-4 bg-white/85">Before</span><span className="pill absolute right-4 top-4 bg-white/85">After</span>
              <div className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}><div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-rose text-white shadow-lg">⇄</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE BUILDER */}
      <section id="quote" className="relative px-5 py-24">
        <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-sage opacity-60 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <Head eyebrow="Quote Builder" title="Design your package, see the price instantly" />
          <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-8">
              <div><p className="mb-3 text-sm font-semibold">1. Select primary service</p>
                <div className="grid gap-3 sm:grid-cols-2">{C.services.map((sv) => (
                  <button key={sv.id} onClick={() => setQ({ ...q, service: sv.id })} className={`card p-4 text-left transition ${q.service === sv.id ? "!border-rose bg-blush" : "hover:border-rose"}`}>
                    <span className="flex items-center justify-between font-medium">{sv.quoteName}<span className={`h-4 w-4 rounded-full border-2 ${q.service === sv.id ? "border-rose bg-rose" : "border-line"}`} /></span>
                    <span className="text-sm text-taupe">{money(sv.price)}</span></button>))}</div></div>
              <div><p className="mb-3 text-sm font-semibold">2. Extra party guests <span className="font-normal text-taupe">({money(C.guestPrice)} each)</span></p>
                <div className="card inline-flex items-center gap-5 p-2">
                  <button aria-label="Fewer" onClick={() => setQ({ ...q, guests: Math.max(0, q.guests - 1) })} className="rounded-full bg-pearl p-3 hover:bg-blush"><Minus size={16} /></button>
                  <span className="w-8 text-center font-serif text-2xl">{q.guests}</span>
                  <button aria-label="More" onClick={() => setQ({ ...q, guests: Math.min(20, q.guests + 1) })} className="rounded-full bg-pearl p-3 hover:bg-blush"><Plus size={16} /></button></div></div>
              <div><p className="mb-3 text-sm font-semibold">3. Add-ons</p>
                <div className="space-y-3">{C.addons.map((a) => { const on = q.addons.includes(a.id); return (
                  <label key={a.id} className={`card flex cursor-pointer items-center justify-between p-4 transition ${on ? "!border-rose bg-blush" : "hover:border-rose"}`}>
                    <span className="flex items-center gap-3"><input type="checkbox" checked={on} onChange={() => setQ({ ...q, addons: on ? q.addons.filter((x) => x !== a.id) : [...q.addons, a.id] })} className="h-4 w-4 accent-[#C4928E]" />{a.name}</span>
                    <span className="text-sm text-taupe">+ {money(a.price)}</span></label>); })}</div></div>
            </div>
            <aside className="card sticky top-24 p-7 shadow-lg">
              <p className="eyebrow mb-4">Your Estimate</p>
              <div className="space-y-3 border-b border-line pb-5 text-sm">
                <div className="flex justify-between"><span>{svc.quoteName}</span><span>{money(svc.price)}</span></div>
                {q.guests > 0 && <div className="flex justify-between text-taupe"><span>{q.guests} extra guest{q.guests > 1 ? "s" : ""}</span><span>{money(q.guests * C.guestPrice)}</span></div>}
                {addons.map((a) => <div key={a.id} className="flex justify-between text-taupe"><span>{a.name}</span><span>{money(a.price)}</span></div>)}
              </div>
              <div className="flex items-end justify-between py-5"><span className="text-sm text-taupe">Estimated Total</span><span className="font-serif text-4xl">{money(total)}</span></div>
              <div className="mb-6 rounded-xl bg-sage px-4 py-3 text-sm"><b>30% Advance Deposit to Lock Date:</b> {money(Math.round(total * 0.3))}</div>
              <button className="btn w-full" onClick={() => toBooking({ service: svc.quoteName, notes: summary })}>Proceed with This Package</button>
              <button className="mt-3 w-full text-sm text-taupe hover:text-ink" onClick={() => setQ({ service: "bridal", guests: 0, addons: [] })}>Reset</button>
            </aside>
          </div>
        </div>
      </section>

      {/* QUIZ BANNER */}
      <section className="px-5 pb-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-blush to-lav p-8 md:flex-row md:p-10">
          <div className="flex items-center gap-4"><Wand2 className="shrink-0 text-roseD" size={32} /><p className="font-serif text-2xl md:text-3xl">Not sure which look suits your event? Take our 30-second Style Finder.</p></div>
          <button className="btn shrink-0" onClick={() => setQuiz(true)}>Find My Look</button>
        </div>
      </section>

      {/* ACADEMY */}
      <section id="academy" className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <Head eyebrow="Online Academy" title="Learn the craft from home" sub="Free tips and in-depth masterclasses taught step by step." />
          <div className="mb-8 flex justify-center gap-2">{["All Courses", "Free Tips", "Masterclasses"].map((t) => <button key={t} onClick={() => setAcFilter(t)} className={`tab ${acFilter === t ? "tab-on" : ""}`}>{t}</button>)}</div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {acItems.map((a, i) => (
              <button key={a.id} onClick={() => setCourse(a)} className="card group overflow-hidden text-left transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`relative aspect-video ${BG[i % 4]}`}><img src={a.img} alt={a.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 flex items-center justify-center"><span className="rounded-full bg-white/85 p-3"><Play size={18} className="fill-rose text-rose" /></span></span>
                  <span className="pill absolute bottom-3 right-3 bg-white/90">{a.dur}</span></div>
                <div className="p-5"><span className={`pill ${a.type === "Free Tip" ? "bg-sage" : "bg-lav"}`}>{a.type}</span>
                  <h3 className="mt-3 font-serif text-xl leading-snug">{a.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-roseD">{a.price ? money(a.price) : "Free"}</p></div>
              </button>))}
          </div>
        </div>
      </section>

      {/* KIT, HYGIENE, TESTIMONIALS */}
      <section id="kit" className="bg-pearl px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <Head eyebrow="About & Kit" title="Only authentic, professional-grade products" />
          <div className="relative mb-16 overflow-hidden border-y border-line py-6">
            <div className="marq flex w-max gap-14 font-serif text-3xl text-taupe">{[...C.kitBrands, ...C.kitBrands, ...C.kitBrands, ...C.kitBrands].map((b, i) => <span key={i} className="whitespace-nowrap">{b} <span className="ml-14 text-rose">✦</span></span>)}</div>
          </div>
          <div className="mb-20 grid gap-5 md:grid-cols-3">
            {C.hygiene.map((h) => { const I = ICONS[h.icon]; return (
              <div key={h.t} className="card p-7"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-roseD"><I size={22} /></div><h3 className="font-serif text-xl">{h.t}</h3><p className="mt-2 text-sm text-taupe">{h.d}</p></div>); })}
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {C.testimonials.map((t, i) => (
              <figure key={t.name} className="card p-7">
                <div className="mb-4 flex gap-1 text-rose">{[0, 1, 2, 3, 4].map((n) => <Star key={n} size={16} className="fill-rose" />)}</div>
                <blockquote className="font-serif text-xl leading-snug">“{t.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3"><span className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold ${BG[i]}`}>{t.name[0]}</span><span className="text-sm"><b className="block font-semibold">{t.name}</b><span className="text-taupe">{t.service}</span></span></figcaption>
              </figure>))}
          </div>
        </div>
      </section>

      <Reviews />

      {/* BOOKING */}
      <section id="booking" className="px-5 py-24">
        <div className="mx-auto max-w-3xl">
          <Head eyebrow="Appointments" title="Reserve your date" sub="Tell us about your event — we'll confirm availability within 24 hours." />
          <div className="mb-6 flex justify-center gap-2">{["Personal / Bridal Booking", "SFX / Production Inquiry"].map((t, i) => <button key={t} onClick={() => { setBookTab(i); setErr({}); }} className={`tab ${bookTab === i ? "tab-on" : ""}`}>{t}</button>)}</div>
          <form onSubmit={submit} noValidate className="card space-y-4 p-6 md:p-9">
            {bookTab === 0 ? (<>
              <div className="grid gap-4 sm:grid-cols-2">
                <input className={`inp ${E("name")}`} placeholder="Full Name *" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                <input className={`inp ${E("phone")}`} placeholder="Phone / WhatsApp *" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                <input type="date" min={today} className={`inp ${E("date")}`} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} />
                <select className="inp" value={f.slot} onChange={(e) => setF({ ...f, slot: e.target.value })}>{["Morning", "Afternoon", "Evening"].map((x) => <option key={x}>{x}</option>)}</select>
                <select className="inp" value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>{[...C.services.map((x) => x.quoteName), "Other / Custom"].map((x) => <option key={x}>{x}</option>)}</select>
                <select className="inp" value={f.loc} onChange={(e) => setF({ ...f, loc: e.target.value })}><option>Studio</option><option>Home Service</option></select>
              </div>
              <textarea rows={5} className="inp" placeholder="Package / Notes" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
            </>) : (<>
              <div className="grid gap-4 sm:grid-cols-2">
                <input className={`inp ${E("brand")}`} placeholder="Production / Brand Name *" value={s.brand} onChange={(e) => setS({ ...s, brand: e.target.value })} />
                <input className={`inp ${E("person")}`} placeholder="Contact Person *" value={s.person} onChange={(e) => setS({ ...s, person: e.target.value })} />
                <input className={`inp ${E("phone")}`} placeholder="Phone / WhatsApp *" value={s.phone} onChange={(e) => setS({ ...s, phone: e.target.value })} />
                <input className={`inp ${E("dates")}`} placeholder="Shoot Dates *" value={s.dates} onChange={(e) => setS({ ...s, dates: e.target.value })} />
                <input type="number" min="1" className="inp" placeholder="Number of Talent" value={s.talent} onChange={(e) => setS({ ...s, talent: e.target.value })} />
              </div>
              <textarea rows={5} className={`inp ${E("brief")}`} placeholder="Project brief & prosthetic requirements *" value={s.brief} onChange={(e) => setS({ ...s, brief: e.target.value })} />
            </>)}
            {Object.keys(err).length > 0 && <p className="text-sm text-red-500">Please complete the highlighted required fields (valid phone number and a future date).</p>}
            <button className="btn w-full">Request Booking</button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-pearl px-5 py-24">
        <div className="mx-auto max-w-3xl">
          <Head eyebrow="FAQ" title="Good to know" />
          <div className="space-y-3">{C.faqs.map((x, i) => (
            <div key={x.q} className="card overflow-hidden">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between p-5 text-left font-medium">{x.q}<ChevronDown size={18} className={`shrink-0 text-rose transition ${open === i ? "rotate-180" : ""}`} /></button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="px-5 pb-5 text-sm text-taupe">{x.a}</p></div></div>
            </div>))}</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-5 pt-20">
        <div className="mx-auto grid max-w-7xl gap-10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div><p className="flex items-center gap-2 font-serif text-2xl font-semibold"><Sparkles size={18} className="text-rose" />{C.brand.name}</p><p className="mt-4 text-sm text-taupe">{C.brand.tagline}</p>
            <div className="mt-5 flex gap-3">{[Instagram, Music2, Youtube].map((I, i) => <a key={i} href="#" aria-label="Social" className="rounded-full bg-blush p-3 text-roseD hover:bg-rose hover:text-white"><I size={16} /></a>)}</div></div>
          <div><p className="eyebrow mb-4">Quick Links</p><ul className="space-y-2 text-sm text-taupe">{C.nav.map(([l, id]) => <li key={id}><button onClick={() => go(id)} className="hover:text-ink">{l}</button></li>)}</ul></div>
          <div><p className="eyebrow mb-4">Services</p><ul className="space-y-2 text-sm text-taupe">{C.services.map((x) => <li key={x.id}>{x.title}</li>)}</ul></div>
          <div><p className="eyebrow mb-4">Contact</p><ul className="space-y-3 text-sm text-taupe">
            <li className="flex gap-2"><MapPin size={16} className="shrink-0 text-rose" />{C.brand.city}</li><li className="flex gap-2"><Clock size={16} className="shrink-0 text-rose" />{C.brand.hours}</li>
            <li className="flex gap-2"><Phone size={16} className="shrink-0 text-rose" />+{C.brand.whatsapp}</li><li className="flex gap-2"><Mail size={16} className="shrink-0 text-rose" />{C.brand.email}</li></ul></div>
        </div>
        <div className="border-t border-line py-6 text-center text-xs text-taupe">© 2026 Artistic Aesthetics. All rights reserved.</div>
      </footer>

      <a href={`https://wa.me/${C.brand.whatsapp}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-rose px-5 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-roseD"><MessageCircle size={18} />Chat on WhatsApp</a>
      {toast && <div className="pop fixed bottom-24 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-6 py-3 text-sm text-white shadow-xl">{toast}</div>}

      <Chatbot />

      {/* MODALS */}
      {lightbox && (
        <Modal wide onClose={() => setLightbox(null)}>
          <div className="grid gap-6 md:grid-cols-2"><Img src={lightbox.img} alt={lightbox.title} className="aspect-[4/5] rounded-2xl" />
            <div className="flex flex-col justify-center"><span className="eyebrow">{lightbox.cat}</span><h3 className="mt-2 font-serif text-4xl">{lightbox.title}</h3>
              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-taupe">Products used</p><p className="mt-1 text-sm text-taupe">{lightbox.products}</p>
              <button className="btn mt-8" onClick={() => { toBooking({ notes: `I'd like to book this look: ${lightbox.title}` }); setLightbox(null); }}>Book This Look</button></div></div>
        </Modal>)}

      {quiz && (
        <Modal onClose={closeQuiz}>
          {step < 3 ? (<>
            <p className="eyebrow">Step {step + 1} of 3</p><div className="my-3 h-1 rounded-full bg-line"><div className="h-1 rounded-full bg-rose transition-all" style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
            <h3 className="mb-6 mt-6 font-serif text-3xl">{QZ[step].t}</h3>
            <div className="grid gap-3">{QZ[step].o.map((o) => <button key={o} onClick={() => pickAns(o)} className="card p-4 text-left transition hover:border-rose hover:bg-blush">{o}</button>)}</div>
          </>) : (<div className="text-center">
            <Wand2 className="mx-auto text-rose" /><p className="eyebrow mt-3">Your Style Match</p><h3 className="mt-2 font-serif text-4xl">{vibe} Glam</h3>
            <p className="mx-auto mt-4 max-w-sm text-taupe">{C.quizVibes[vibe]} Styled for your {ans[0].toLowerCase()} with {ans[2].toLowerCase()}.</p>
            <p className="mt-3 text-sm">Recommended: <b>{quizService}</b></p>
            <button className="btn mt-7" onClick={() => { toBooking({ service: quizService, notes: `Style Finder result: ${vibe} look for ${ans[0]}, outfit tone: ${ans[2]}.` }); closeQuiz(); }}>Book This Style</button></div>)}
        </Modal>)}

      {course && (
        <Modal wide onClose={() => setCourse(null)}>
          <div className="relative mb-6 flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-ink">
            <img src={course.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" /><span className="relative rounded-full bg-white/90 p-5"><Play className="fill-rose text-rose" /></span></div>
          <span className={`pill ${course.type === "Free Tip" ? "bg-sage" : "bg-lav"}`}>{course.type} • {course.dur}</span>
          <h3 className="mt-3 font-serif text-3xl">{course.title}</h3>
          <p className="mb-2 mt-5 text-sm font-semibold">What you'll learn</p>
          <ul className="space-y-2 text-sm text-taupe">{course.syllabus.map((x) => <li key={x} className="flex gap-2"><Check size={14} className="mt-0.5 text-rose" />{x}</li>)}</ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input type="email" className="inp" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn shrink-0" onClick={() => { if (!/^\S+@\S+\.\S+$/.test(email)) return setToast("Please enter a valid email."); setToast(course.price ? "You're on the waitlist! We'll email you soon." : "Enrolled! Check your inbox for access."); setEmail(""); setCourse(null); }}>{course.price ? "Join Waitlist" : "Enroll Free"}</button></div>
        </Modal>)}

      {confirm && (
        <Modal onClose={() => setConfirm(null)}>
          <div className="text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sage text-roseD"><Check /></div>
            <h3 className="font-serif text-3xl">Request received</h3><p className="mt-2 text-sm text-taupe">Booking Reference</p><p className="font-serif text-3xl text-roseD">{confirm.ref}</p></div>
          <dl className="card mt-6 divide-y divide-line text-sm">{confirm.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 p-3"><dt className="text-taupe">{k}</dt><dd className="max-w-[60%] whitespace-pre-line text-right">{v}</dd></div>)}</dl>
          <a href={waLink(confirm)} target="_blank" rel="noreferrer" className="btn mt-6 w-full"><MessageCircle size={16} />Confirm via WhatsApp</a>
        </Modal>)}
    </main>
  );
}
