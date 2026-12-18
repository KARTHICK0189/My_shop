"use client";
import Link from "next/link";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { AlertList, Badge, Msg, Table } from "@/components/ui";

export default function Home() {
  const { data: alerts } = useApi("/me/alerts/");
  const { data: pledges, error } = useApi("/me/pledges/");
  const open = pledges?.filter((p) => p.status !== "REDEEMED") || [];
  const total = open.reduce((s, p) => s + Number(p.amount), 0);
  return (
    <>
      <h2>வணக்கம்! / Welcome</h2>
      <AlertList alerts={alerts} />
      <Msg>{error}</Msg>
      {pledges && (
        <div className="grid">
          <div className="stat"><span>நடப்பில் உள்ள அடகு</span><b>{open.length}</b></div>
          <div className="stat"><span>மொத்த அடகு தொகை</span><b>{inr(total)}</b></div>
          <div className="stat"><span>திருப்பியவை</span><b>{pledges.length - open.length}</b></div>
        </div>
      )}
      <h3>எனது அடகு / My Pledges</h3>
      <Table rows={pledges} empty="Unga peyarla pledge illa." cols={[
        { h: "Pledge No", r: (r) => <Link href={`/customer/pledges/${r.id}`}><b>{r.pledge_number}</b></Link> },
        { h: "Amount", r: (r) => inr(r.amount) }, { h: "Due", r: (r) => fmtDate(r.due_date) },
        { h: "To redeem", r: (r) => (r.status === "REDEEMED" ? "-" : inr(r.interest.total_to_redeem)) },
        { h: "Status", r: (r) => <Badge status={r.status} /> },
      ]} />
    </>
  );
}
