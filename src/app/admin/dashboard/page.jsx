"use client";
import Link from "next/link";
import { useApi } from "@/lib/hooks";
import { inr, fmtDate } from "@/lib/api";
import { Msg, Table } from "@/components/ui";

export default function Dashboard() {
  const { data: d, error } = useApi("/admin/dashboard/");
  const { data: alerts } = useApi("/admin/due-alerts/");
  return (
    <>
      <h2>முகப்பு / Dashboard</h2>
      <Msg>{error}</Msg>
      {d && (
        <div className="grid">
          <div className="stat"><span>வாடிக்கையாளர்கள்</span><b>{d.customers}</b></div>
          <div className="stat"><span>Active Pledges</span><b>{d.active_pledges}</b></div>
          <div className="stat red"><span>Overdue Pledges</span><b>{d.overdue_pledges}</b></div>
          <div className="stat"><span>Redeemed</span><b>{d.redeemed_pledges}</b></div>
          <div className="stat"><span>வெளியில் உள்ள அடகு தொகை</span><b>{inr(d.total_pledge_amount)}</b></div>
          <div className="stat"><span>இந்த மாத வசூல்</span><b>{inr(d.collected_this_month)}</b></div>
        </div>
      )}
      <h3>முதிர்வு எச்சரிக்கை / Due & Overdue Alerts</h3>
      <Table rows={alerts} empty="எந்த எச்சரிக்கையும் இல்லை 👍" cols={[
        { h: "Level", r: (a) => <span className={`badge ${a.level === "danger" ? "OVERDUE" : "ACTIVE"}`}>{a.level === "danger" ? "OVERDUE" : "DUE SOON"}</span> },
        { h: "Pledge", r: (a) => <Link href={`/admin/pledges/${a.pledge_id}`}>{a.pledge_number}</Link> },
        { h: "Customer", r: (a) => `${a.customer_name} (${a.customer_code})` },
        { h: "Mobile", r: (a) => a.mobile },
        { h: "Amount", r: (a) => inr(a.amount) },
        { h: "Days", r: (a) => (a.days_left < 0 ? `${-a.days_left} days late` : `${a.days_left} days left`) },
      ]} />
    </>
  );
}
