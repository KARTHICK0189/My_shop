"use client";
import { useEffect, useRef, useState } from "react";
import api, { errMsg } from "@/lib/api";

function inline(t) {
  return t.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**") && p.length > 4 ? <strong key={i}>{p.slice(2, -2)}</strong> : p);
}

// Gemini markdown (**bold**, lists, #headings) -> simple readable text
function Md({ text }) {
  const out = [];
  let list = [];
  const flush = () => { if (list.length) { out.push(<ul key={out.length}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>); list = []; } };
  text.split("\n").forEach((l) => {
    const li = l.match(/^\s*(?:[*-]|\d+\.)\s+(.*)/);
    const h = l.match(/^#{1,6}\s+(.*)/);
    if (li) list.push(li[1]);
    else { flush(); if (h) out.push(<p key={out.length}><strong>{h[1]}</strong></p>); else if (l.trim()) out.push(<p key={out.length}>{inline(l)}</p>); }
  });
  flush();
  return <>{out}</>;
}

export default function ChatBox({ url, hints = [], welcome, tall }) {
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);

  async function send(q) {
    const message = (q ?? text).trim();
    if (!message || busy) return;
    const history = msgs.filter((m) => !m.error).slice(-6).map((m) => ({ role: m.role, text: m.text }));
    setMsgs((p) => [...p, { role: "user", text: message }]);
    setText(""); setBusy(true);
    try {
      const { data } = await api.post(url, { message, history });
      setMsgs((p) => [...p, { role: "assistant", text: data.reply }]);
    } catch (e) {
      setMsgs((p) => [...p, { role: "assistant", text: errMsg(e), error: true }]);
    }
    setBusy(false);
  }

  return (
    <div className={`chat ${tall ? "tall" : ""}`}>
      <div className="chatlog">
        {!msgs.length && <div className="bubble bot"><Md text={welcome} /></div>}
        {msgs.map((m, i) => (
          <div key={i} className={`bubble ${m.role === "user" ? "me" : "bot"} ${m.error ? "err" : ""}`}>
            {m.role === "user" ? m.text : <Md text={m.text} />}
          </div>
        ))}
        {busy && <div className="bubble bot muted">யோசிக்கிறேன்<span className="dots">...</span></div>}
        <div ref={end} />
      </div>
      {!msgs.length && hints.length > 0 && (
        <div className="row">{hints.map((h) => <button key={h} className="chip" onClick={() => send(h)}>{h}</button>)}</div>
      )}
      <form className="chatin" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="எதை வேண்டுமானாலும் கேளுங்கள்..." maxLength={1000} autoFocus />
        {msgs.length > 0 && <button type="button" className="btn ghost" onClick={() => setMsgs([])}>Clear</button>}
        <button className="btn gold" disabled={busy}>அனுப்பு ➤</button>
      </form>
    </div>
  );
}
