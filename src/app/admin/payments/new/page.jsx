"use client";
import Link from "next/link";
import { useState } from "react";
import api, { errMsg, fmtDate, inr } from "@/lib/api";
import { AlertList, Badge, Msg } from "@/components/ui";

const ymd = (d) => ({ y: Math.floor(d / 365), m: Math.floor((d % 365) / 30), d: (d % 365) % 30 });

export default function PayForm() {
  const [no, setNo] = useState("");
  const [p, setP] = useState(null);
  const [asOn, setAsOn] = useState("");
  const [pay, setPay] = useState({ amount: "", payment_type: "INTEREST", method: "CASH" });
  const [rc, setRc] = useState(null);
  const [msg, setMsg] = useState({ t: "ok", m: "" });

  async function find(e, keep) {
    e?.preventDefault();
    try {
      const { data } = await api.get("/admin/pledges/", { params: { number: no.trim().padStart(6, "0") } });
      if (!data.length) { setP(null); setMsg({ t: "err", m: "அந்த ரசீது எண் கிடைக்கவில்லை" }); return; }
      let cur = data[0];
      if (asOn) cur = { ...cur, interest: (await api.get(`/admin/pledges/${cur.id}/interest/`, { params: { date: asOn } })).data };
      setP(cur);
      const r = await api.get("/admin/receipts/", { params: { pledge: cur.id } });
      setRc(r.data[0] || null);
      if (!keep) setMsg({ t: "ok", m: "" });
    } catch (x) { setMsg({ t: "err", m: errMsg(x) }); }
  }
  async function addPay(e) {
    e.preventDefault();
    try {
      await api.post("/admin/payments/", { ...pay, pledge: p.id });
      setPay({ ...pay, amount: "" }); setMsg({ t: "ok", m: "பணம் பதிவு ஆனது, ரசீது உருவானது ✔" }); find(null, true);
    } catch (x) { setMsg({ t: "err", m: errMsg(x) }); }
  }
  async function redeem() {
    if (!confirm(`${inr(p.interest.total_to_redeem)} வாங்கி நகையை திருப்பலாமா?`)) return;
    try { await api.post(`/admin/pledges/${p.id}/redeem/`, { method: pay.method }); setMsg({ t: "ok", m: "அடகு திருப்பப்பட்டது ✔" }); find(null, true); }
    catch (x) { setMsg({ t: "err", m: errMsg(x) }); }
  }

  const i = p?.interest;
  const t = i && ymd(i.days);
  const done = p?.status === "REDEEMED";
  return (
    <>
      <form className="deskform" onSubmit={find}>
        <h2 className="desktitle">பணம் செலுத்தும் விவரம் / Payment & Redemption</h2>
        <div className="row" style={{ justifyContent: "center" }}>
          <label>அடகு ரசீது எண் <input autoFocus value={no} onChange={(e) => setNo(e.target.value)} placeholder="001834" /></label>
          <label>கணக்கிடும் தேதி <input type="date" value={asOn} onChange={(e) => setAsOn(e.target.value)} /></label>
          <button className="btn">தேடு</button>
        </div>
      </form>
      <Msg type={msg.t}>{msg.m}</Msg>
      {p && (
        <>
          <AlertList alerts={p.alert ? [p.alert] : []} />
          <div className="deskform">
            <div className="deskgrid">
              <div className="deskfields">
                <div className="dfld"><span>பெயர்</span><b>{p.customer_name} ({p.customer_code})</b></div>
                <div className="dfld"><span>நிலை</span><Badge status={p.status} /></div>
                <div className="dfld"><span>அடகு தேதி</span><b>{fmtDate(p.pledge_date)}</b></div>
                <div className="dfld"><span>முதிர்வு தேதி</span><b>{fmtDate(p.due_date)}</b></div>
                <div className="dfld"><span>கடன் தொகை</span><b>{inr(p.amount)}</b></div>
                <div className="dfld"><span>வட்டி %</span><b>{p.interest_rate}</b></div>
                <div className="dfld"><span>மொத்த எடை</span><b>{p.total_net_weight} g</b></div>
                <div className="dfld"><span>பொருள்</span><b>{p.items.map((x) => `${x.item_name}${x.quantity > 1 ? ` x${x.quantity}` : ""}`).join(", ")}</b></div>
                <div className="dfld"><span>வருடம் / மாதம் / நாள்</span><b>{t.y} / {t.m} / {t.d} ({i.days} நாட்கள்)</b></div>
                <div className="dfld"><span>மொத்த வட்டி</span><b>{inr(i.interest_accrued)}</b></div>
                <div className="dfld"><span>கட்டிய வட்டி</span><b>{inr(i.interest_paid)}</b></div>
                <div className="dfld"><span>பாக்கி வட்டி</span><b>{inr(i.interest_due)}</b></div>
              </div>
              <div className="deskaside"><div className="muted">திருப்ப வேண்டிய தொகை</div><div className="bigamt">{inr(i.total_to_redeem)}</div></div>
            </div>
          </div>
          {!done && (
            <form className="deskbox" onSubmit={addPay}>
              <div className="row">
                <input type="number" step="any" required placeholder="தொகை ₹" value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} />
                <select value={pay.payment_type} onChange={(e) => setPay({ ...pay, payment_type: e.target.value })}><option value="INTEREST">வட்டி</option><option value="PRINCIPAL">அசல்</option></select>
                <select value={pay.method} onChange={(e) => setPay({ ...pay, method: e.target.value })}>{["CASH", "UPI", "CARD", "BANK"].map((m) => <option key={m}>{m}</option>)}</select>
                <button className="btn">பதிவு</button>
                <button type="button" className="btn gold" onClick={redeem}>அடகு திருப்பு (Redeem)</button>
                {rc && <Link className="btn ghost" href={`/admin/receipts/${rc.id}`}>கடைசி ரசீது</Link>}
                <Link className="btn ghost" href={`/admin/pledges/${p.id}`}>முழு விவரம்</Link>
              </div>
            </form>
          )}
          {done && rc && <Link className="btn" href={`/admin/receipts/${rc.id}`}>ரசீது பார்க்க</Link>}
        </>
      )}
    </>
  );
}
