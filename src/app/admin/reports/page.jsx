"use client";
import { useState } from "react";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function Reports() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const { data: r, error } = useApi("/admin/reports/", { from, to });
  return (
    <>
      <h2>அறிக்கைகள் / Reports</h2>
      <div className="row">
        <label>From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label>To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <button className="btn ghost noprint" onClick={() => window.print()}>Print</button>
      </div>
      <Msg>{error}</Msg>
      {r && (
        <>
          <p className="muted">{fmtDate(r.from)} - {fmtDate(r.to)} (kaali na indha maasam)</p>
          <div className="grid">
            <div className="stat"><span>புதிய அடகு</span><b>{r.new_pledges}</b><span>{inr(r.new_pledge_amount)}</span></div>
            <div className="stat"><span>திருப்பியவை</span><b>{r.redemptions}</b><span>{inr(r.redemption_amount)}</span></div>
            <div className="stat"><span>மொத்த வசூல்</span><b>{inr(r.payments_total)}</b></div>
            <div className="stat"><span>வட்டி வருமானம்</span><b>{inr(r.interest_collected)}</b></div>
          </div>
          <h3>Method-wise</h3>
          <Table rows={r.payments_by_method.map((x, i) => ({ ...x, id: i }))} cols={[{ h: "Method", r: (x) => x.method }, { h: "Count", r: (x) => x.count }, { h: "Total", r: (x) => inr(x.total) }]} />
          <h3 style={{ marginTop: "1rem" }}>Type-wise</h3>
          <Table rows={r.payments_by_type.map((x, i) => ({ ...x, id: i }))} cols={[{ h: "Type", r: (x) => x.payment_type }, { h: "Count", r: (x) => x.count }, { h: "Total", r: (x) => inr(x.total) }]} />
        </>
      )}
    </>
  );
}
