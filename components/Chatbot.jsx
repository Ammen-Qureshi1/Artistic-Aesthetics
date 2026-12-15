"use client";
import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, MessageCircle } from "lucide-react";
import { TIPS, CHIPS, GREET, FALLBACK } from "../data/beautyTips";
import C from "../data/siteContent";

function reply(text) {
  const t = text.toLowerCase().trim();
  if (/^(hi|hello|hey|salam|assalam)/.test(t) && t.length < 25) return GREET;
  let best = null, top = 0;
  TIPS.forEach((x) => { const s = x.k.reduce((n, k) => n + (t.includes(k) ? k.length : 0), 0); if (s > top) { top = s; best = x; } });
  return best ? best.a : FALLBACK;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ r: "bot", t: GREET }]);
  const [v, setV] = useState("");
  const [typing, setTyping] = useState(false);
  const box = useRef(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [msgs, typing, open]);

  const send = (text) => {
    const q = text.trim();
    if (!q || typing) return;
    setMsgs((m) => [...m, { r: "me", t: q }]); setV(""); setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, { r: "bot", t: reply(q) }]); setTyping(false); }, 600);
  };

  if (!open) return (
    <button
  onClick={() => setOpen(true)}
  aria-label="Open Beauty Tips chatbot"
  className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center gap-0 rounded-full border border-line bg-white p-0 text-sm font-semibold text-ink shadow-xl transition hover:border-rose sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
>
  <Sparkles size={20} className="text-rose" />
  <span className="hidden sm:inline">Beauty Tips</span>
</button>
  );
  return (
    <div className="pop fixed bottom-5 left-5 z-[55] flex h-[min(580px,82vh)] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-line bg-ivory shadow-2xl">
      <div className="flex items-center justify-between bg-blush px-5 py-4">
        <div><p className="font-serif text-xl font-semibold">Beauty Guide</p><p className="text-xs text-taupe">Makeup & skincare tips</p></div>
        <button aria-label="Close chat" onClick={() => setOpen(false)} className="rounded-full bg-white p-2 hover:bg-pearl"><X size={16} /></button>
      </div>
      <div ref={box} className="flex-1 space-y-3 overflow-y-auto p-4">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.r === "me" ? "ml-auto bg-rose text-white" : "border border-line bg-white"}`}>{m.t}</div>
        ))}
        {typing && <div className="w-16 rounded-2xl border border-line bg-white px-4 py-3 text-taupe">• • •</div>}
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 pb-2">{CHIPS.map((c) => <button key={c} onClick={() => send(c)} className="tab shrink-0 !py-1.5 text-xs">{c}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); send(v); }} className="flex gap-2 border-t border-line p-3">
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Ask e.g. how to apply eyeshadow" className="inp !py-2.5" />
        <button aria-label="Send" className="rounded-full bg-rose p-3 text-white hover:bg-roseD"><Send size={16} /></button>
      </form>
      <a href={`https://wa.me/${C.brand.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-pearl py-2 text-xs text-taupe hover:text-ink"><MessageCircle size={12} />General guidance only. Ask our artist on WhatsApp</a>
    </div>
  );
}
