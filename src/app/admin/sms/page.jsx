"use client";
import { useState } from "react";
import api, { errMsg } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function Sms() {
  const { data, error, reload } = useApi("/admin/sms-log/");
  const { data: pledges } = useApi("/admin/pledges/");
  const [msg, setMsg] = useState({ t: "ok", m: "" });
  const [busy, setBusy] = useState(false);
  const [d, setD] = useState({ pledge: "", kind: "OVERDUE", note: "", text: "" });

  async function run() {
    setBusy(true);
    try {
      const { data: s } = await api.post("/admin/send-due-sms/");
      setMsg({ t: "ok", m: `Checked ${s.checked} pledges | sent ${s.sent} | simulated ${s.simulated} | failed ${s.failed}` });
      reload();
    } catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
    setBusy(false);
  }
  async function draft() {
    setBusy(true);
    try {
      const { data: r } = await api.post("/admin/ai/sms-draft/", { pledge: d.pledge, kind: d.kind, note: d.note });
      setD({ ...d, text: r.draft }); setMsg({ t: "ok", m: "Draft ready. Thevai na maathi anuppunga." });
    } catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
    setBusy(false);
  }
  async function sendCustom() {
    if (!confirm("Indha SMS-ah customer-ku anuppalaamaa?")) return;
    try {
      const { data: r } = await api.post("/admin/send-sms/", { pledge: d.pledge, message: d.text });
      setMsg({ t: r.status === "FAILED" ? "err" : "ok", m: `SMS status: ${r.status}` }); reload();
    } catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
  }
  return (
    <>
      <h2>SMS அறிவிப்பு விவரம்</h2>
      <p className="muted">Backend odikitte irundha dhinamum kaalai (default 9 mani) auto-ah check aagi, முதிர்வு தேதிக்கு முன் / அன்று / முடிந்த பின் customer mobile-ku SMS pogum. Oru message rendu thadava pogaadhu.</p>
      <div className="row">
        <button className="btn gold" disabled={busy} onClick={run}>இப்போதே Check & SMS அனுப்பு</button>
      </div>
      <Msg type={msg.t}>{msg.m || error}</Msg>

      <div className="deskbox">
        <b>AI SMS Draft (Gemini)</b>
        <div className="row">
          <select value={d.pledge} onChange={(e) => setD({ ...d, pledge: e.target.value })}>
            <option value="">-- ரசீது தேர்வு --</option>
            {pledges?.filter((p) => p.status !== "REDEEMED").map((p) => <option key={p.id} value={p.id}>{p.pledge_number} - {p.customer_name}</option>)}
          </select>
          <select value={d.kind} onChange={(e) => setD({ ...d, kind: e.target.value })}>
            <option value="BEFORE">முன் நினைவூட்டல்</option><option value="DUE">இன்று முடிகிறது</option>
            <option value="OVERDUE">முடிந்துவிட்டது</option><option value="CUSTOM">Custom (note)</option>
          </select>
          <input placeholder="Note (optional)" value={d.note} onChange={(e) => setD({ ...d, note: e.target.value })} />
          <button className="btn" disabled={busy || !d.pledge} onClick={draft}>AI-la ezhudhu</button>
        </div>
        {d.text && (
          <>
            <textarea rows={3} value={d.text} onChange={(e) => setD({ ...d, text: e.target.value })} />
            <div className="row"><span className="muted">{d.text.length} characters</span>
              <button className="btn gold" onClick={sendCustom}>இந்த SMS அனுப்பு</button></div>
          </>
        )}
      </div>

      <Table rows={data} empty="Innum SMS anuppala" cols={[
        { h: "Time", r: (x) => new Date(x.created_at).toLocaleString("en-GB") },
        { h: "Pledge", r: (x) => x.pledge_number }, { h: "Customer", r: (x) => x.customer_name },
        { h: "Mobile", r: (x) => x.phone }, { h: "Type", r: (x) => x.kind },
        { h: "Status", r: (x) => <span className={`badge ${x.status === "FAILED" ? "OVERDUE" : "ACTIVE"}`}>{x.status}</span> },
        { h: "Message", r: (x) => <span style={{ whiteSpace: "normal", display: "block", minWidth: 280 }}>{x.message}{x.status === "FAILED" && <i className="muted"> — {x.response}</i>}</span> },
      ]} />
    </>
  );
}
