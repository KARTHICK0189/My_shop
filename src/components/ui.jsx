"use client";
import { useState } from "react";
import { errMsg, fmtDate } from "@/lib/api";

export const Msg = ({ type = "err", children }) => (children ? <div className={`msg ${type}`}>{children}</div> : null);

export const Badge = ({ status }) => <span className={`badge ${status}`}>{status}</span>;

export function Table({ cols, rows, empty = "Data illa" }) {
  if (!rows) return <p className="muted">Loading...</p>;
  if (!rows.length) return <p className="muted">{empty}</p>;
  return (
    <div className="tablewrap">
      <table>
        <thead><tr>{cols.map((c) => <th key={c.h}>{c.h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={r.id ?? i}>{cols.map((c) => <td key={c.h}>{c.r(r)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

export function FormModal({ title, fields, initial = {}, onSave, onClose }) {
  const [v, setV] = useState(initial);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k, val) => setV((p) => ({ ...p, [k]: val }));
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try { await onSave(v); } catch (x) { setErr(errMsg(x)); }
    setBusy(false);
  }
  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit}>
        {fields.map((f) => (
          <label key={f.k} className="fld">
            <span>{f.label}</span>
            {f.type === "select" ? (
              <select value={v[f.k] ?? ""} required={f.required} onChange={(e) => set(f.k, e.target.value)}>
                <option value="">-- select --</option>
                {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea rows={2} value={v[f.k] ?? ""} onChange={(e) => set(f.k, e.target.value)} />
            ) : f.type === "checkbox" ? (
              <input type="checkbox" checked={!!v[f.k]} onChange={(e) => set(f.k, e.target.checked)} />
            ) : (
              <input type={f.type || "text"} step={f.type === "number" ? "any" : undefined} required={f.required}
                value={v[f.k] ?? ""} placeholder={f.placeholder} onChange={(e) => set(f.k, e.target.value)} />
            )}
          </label>
        ))}
        <Msg>{err}</Msg>
        <div className="row">
          <button className="btn" disabled={busy}>Save / சேமி</button>
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
}

export function AlertList({ alerts }) {
  if (!alerts?.length) return null;
  return (
    <div className="alerts">
      {alerts.map((a, i) => <div key={i} className={`alert ${a.level}`}>{a.message}</div>)}
    </div>
  );
}

export function ReceiptView({ data }) {
  if (!data) return <p className="muted">Loading...</p>;
  const s = data.shop || {};
  return (
    <div>
      <div className="receipt">
        <h2>{s.name}</h2>
        <p className="muted">{s.address} {s.phone && `| ${s.phone}`} {s.license_number && `| Lic: ${s.license_number}`}</p>
        <hr />
        <h3>ரசீது / Receipt</h3>
        <dl>
          <dt>Receipt No</dt><dd>{data.receipt_number}</dd>
          <dt>Date</dt><dd>{fmtDate(data.issued_on)}</dd>
          <dt>Customer</dt><dd>{data.customer_name} ({data.customer_id})</dd>
          <dt>Pledge No</dt><dd>{data.pledge_number}</dd>
          <dt>Type</dt><dd>{data.receipt_type}</dd>
          <dt>Method</dt><dd>{data.payment_method || "-"}</dd>
          <dt>Amount</dt><dd><b>₹{Number(data.amount).toLocaleString("en-IN")}</b></dd>
        </dl>
        <p className="muted">Nandri! இந்த ரசீதை பத்திரமாக வைத்துக்கொள்ளவும்.</p>
      </div>
      <button className="btn noprint" onClick={() => window.print()}>Print / Download PDF</button>
    </div>
  );
}
