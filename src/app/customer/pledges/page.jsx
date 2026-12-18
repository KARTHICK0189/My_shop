"use client";
import Link from "next/link";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Badge, Msg, Table } from "@/components/ui";

export default function MyPledges() {
  const { data, error } = useApi("/me/pledges/");
  return (
    <>
      <h2>எனது அடகு விவரங்கள் / My Pledges</h2>
      <Msg>{error}</Msg>
      <Table rows={data} empty="Pledge illa." cols={[
        { h: "Pledge No", r: (r) => <Link href={`/customer/pledges/${r.id}`}><b>{r.pledge_number}</b></Link> },
        { h: "Date", r: (r) => fmtDate(r.pledge_date) }, { h: "Due", r: (r) => fmtDate(r.due_date) },
        { h: "Amount", r: (r) => inr(r.amount) }, { h: "Rate", r: (r) => `${r.interest_rate}%` },
        { h: "Weight(g)", r: (r) => r.total_net_weight }, { h: "Status", r: (r) => <Badge status={r.status} /> },
      ]} />
    </>
  );
}
