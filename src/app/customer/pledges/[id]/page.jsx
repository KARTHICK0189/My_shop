"use client";
import { useParams } from "next/navigation";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { AlertList, Badge, Msg, Table } from "@/components/ui";

export default function MyPledgeDetail() {
  const { id } = useParams();
  const { data: p, error } = useApi(`/me/pledges/${id}/`);
  if (!p) return <Msg>{error}</Msg>;
  const i = p.interest;
  return (
    <>
      <h2>{p.pledge_number} <Badge status={p.status} /></h2>
      <AlertList alerts={p.alert ? [p.alert] : []} />
      <div className="grid">
        <div className="stat"><span>அடகு தொகை / Pledge Amount</span><b>{inr(p.amount)}</b></div>
        <div className="stat"><span>வட்டி % / month</span><b>{p.interest_rate}%</b></div>
        <div className="stat"><span>அடகு தேதி</span><b style={{ fontSize: "1.05rem" }}>{fmtDate(p.pledge_date)}</b></div>
        <div className="stat"><span>முதிர்வு தேதி</span><b style={{ fontSize: "1.05rem" }}>{fmtDate(p.due_date)}</b></div>
      </div>
      <h3>அடகு வைத்த தங்கம் / Gold Details</h3>
      <Table rows={p.items} cols={[
        { h: "Item", r: (x) => x.item_name }, { h: "Type", r: (x) => x.gold_type }, { h: "Purity", r: (x) => x.purity },
        { h: "Gross(g)", r: (x) => x.gross_weight }, { h: "Net(g)", r: (x) => x.net_weight }, { h: "Qty", r: (x) => x.quantity },
      ]} />
      <h3 style={{ marginTop: "1rem" }}>வட்டி விவரங்கள் / Interest</h3>
      <div className="card">
        <p>{i.days} நாட்கள் → வட்டி: <b>{inr(i.interest_accrued)}</b> | கட்டியது: {inr(i.interest_paid)} | பாக்கி: <b>{inr(i.interest_due)}</b></p>
        <p><b>{p.status === "REDEEMED" ? "திருப்பிய தொகை" : "திருப்ப வேண்டிய தொகை"}: {inr(p.redemption?.total_amount ?? i.total_to_redeem)}</b></p>
        {p.status !== "REDEEMED" && <p className="muted">இன்றைய நிலவரம் ({fmtDate(i.as_on)}). தினமும் வட்டி கூடும்.</p>}
      </div>
      <h3>பணம் செலுத்திய வரலாறு / Payment History</h3>
      <Table rows={p.payments} empty="Payment illa" cols={[
        { h: "Date", r: (x) => fmtDate(x.payment_date) }, { h: "Type", r: (x) => x.payment_type },
        { h: "Method", r: (x) => x.method }, { h: "Amount", r: (x) => inr(x.amount) },
      ]} />
    </>
  );
}
