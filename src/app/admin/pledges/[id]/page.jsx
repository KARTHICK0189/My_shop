"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import api, { errMsg, fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { AlertList, Badge, FormModal, Msg, Table } from "@/components/ui";

export default function PledgeDetail() {
  const { id } = useParams();
  const { data: p, error, reload } = useApi(`/admin/pledges/${id}/`);
  const { data: receipts, reload: reloadR } = useApi("/admin/receipts/", { pledge: id });
  const [asOn, setAsOn] = useState("");
  const [calc, setCalc] = useState(null);
  const [pay, setPay] = useState(false);
  const [msg, setMsg] = useState("");

  async function calculate() {
    try { const { data } = await api.post(`/admin/pledges/${id}/interest/`, asOn ? { date: asOn } : {}); setCalc(data); setMsg(""); }
    catch (e) { setMsg(errMsg(e)); }
  }
  async function redeem() {
    const t = (calc || p.interest).total_to_redeem;
    if (!confirm(`Thirumba ${inr(t)} vaangi gold-ah kudukkalaamaa?`)) return;
    try { await api.post(`/admin/pledges/${id}/redeem/`, { method: "CASH" }); reload(); reloadR(); setCalc(null); }
    catch (e) { setMsg(errMsg(e)); }
  }
  async function addPayment(v) {
    await api.post("/admin/payments/", { ...v, pledge: id });
    setPay(false); reload(); reloadR();
  }

  if (!p) return <Msg>{error}</Msg>;
  const i = calc || p.interest;
  const done = p.status === "REDEEMED";
  return (
    <>
      <h2>{p.pledge_number} <Badge status={p.status} /></h2>
      <AlertList alerts={p.alert ? [p.alert] : []} />
      <Msg>{msg}</Msg>
      <div className="card">
        <div className="grid">
          <div className="stat"><span>Customer</span><b style={{ fontSize: "1.05rem" }}>{p.customer_name} ({p.customer_code})</b></div>
          <div className="stat"><span>அடகு தொகை</span><b>{inr(p.amount)}</b></div>
          <div className="stat"><span>வட்டி % / month</span><b>{p.interest_rate}%</b></div>
          <div className="stat"><span>அடகு தேதி</span><b style={{ fontSize: "1.05rem" }}>{fmtDate(p.pledge_date)}</b></div>
          <div className="stat"><span>முதிர்வு தேதி</span><b style={{ fontSize: "1.05rem" }}>{fmtDate(p.due_date)}</b></div>
        </div>
        {p.remarks && <p className="muted">{p.remarks}</p>}
      </div>

      <h3>தங்கம் / பொருள்</h3>
      <Table rows={p.items} cols={[
        { h: "Item", r: (x) => x.item_name }, { h: "Type", r: (x) => x.gold_type }, { h: "Purity", r: (x) => x.purity },
        { h: "Gross(g)", r: (x) => x.gross_weight }, { h: "Net(g)", r: (x) => x.net_weight }, { h: "கல்", r: (x) => x.stone_details }, { h: "Qty", r: (x) => x.quantity },
      ]} />

      <h3 style={{ marginTop: "1rem" }}>வட்டி கணக்கு / Interest</h3>
      <div className="card">
        {!done && (
          <div className="row">
            <input type="date" value={asOn} onChange={(e) => setAsOn(e.target.value)} />
            <button className="btn ghost" onClick={calculate}>Calculate & Save</button>
          </div>
        )}
        <p>{i.days} நாட்கள் × {i.rate}% / month → Interest: <b>{inr(i.interest_accrued)}</b> | Paid: {inr(i.interest_paid)} | Due: <b>{inr(i.interest_due)}</b></p>
        <p>Outstanding principal: {inr(i.outstanding_principal)} → <b>திருப்ப வேண்டிய தொகை: {inr(i.total_to_redeem)}</b> (as on {fmtDate(i.as_on)})</p>
        {!done && <div className="row">
          <button className="btn" onClick={() => setPay(true)}>+ Add Payment</button>
          <button className="btn gold" onClick={redeem}>Gold Redemption / அடகு திருப்பு</button>
        </div>}
      </div>

      <h3>பணம் செலுத்திய விவரங்கள் / Payments</h3>
      <Table rows={p.payments} empty="Payment illa" cols={[
        { h: "Date", r: (x) => fmtDate(x.payment_date) }, { h: "Type", r: (x) => x.payment_type },
        { h: "Method", r: (x) => x.method }, { h: "Amount", r: (x) => inr(x.amount) }, { h: "Remarks", r: (x) => x.remarks },
      ]} />

      <h3 style={{ marginTop: "1rem" }}>ரசீதுகள் / Receipts</h3>
      <Table rows={receipts} empty="Receipt illa" cols={[
        { h: "Receipt No", r: (x) => <Link href={`/admin/receipts/${x.id}`}>{x.receipt_number}</Link> },
        { h: "Type", r: (x) => x.receipt_type }, { h: "Amount", r: (x) => inr(x.amount) }, { h: "Date", r: (x) => fmtDate(x.issued_on) },
      ]} />

      {pay && (
        <FormModal title="Add Payment" initial={{ payment_type: "INTEREST", method: "CASH" }} onSave={addPayment} onClose={() => setPay(false)}
          fields={[
            { k: "amount", label: "Amount (₹)", type: "number", required: true },
            { k: "payment_type", label: "Type", type: "select", required: true, options: [{ value: "INTEREST", label: "Interest / வட்டி" }, { value: "PRINCIPAL", label: "Principal / அசல்" }] },
            { k: "method", label: "Method", type: "select", required: true, options: ["CASH", "UPI", "CARD", "BANK"].map((m) => ({ value: m, label: m })) },
            { k: "payment_date", label: "Date (kaali na innaiku)", type: "date" },
            { k: "remarks", label: "Remarks" },
          ]} />
      )}
    </>
  );
}
