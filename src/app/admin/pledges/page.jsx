"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Badge, Msg, Table } from "@/components/ui";

export default function Pledges() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [customer, setCustomer] = useState("");
  useEffect(() => { setCustomer(new URLSearchParams(window.location.search).get("customer") || ""); }, []);
  const { data, error } = useApi("/admin/pledges/", { q, status, customer });
  return (
    <>
      <h2>அடகு / Pledges</h2>
      <Msg>{error}</Msg>
      <div className="row">
        <input placeholder="Pledge no / customer / mobile" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All status</option><option value="ACTIVE">Active</option>
          <option value="OVERDUE">Overdue</option><option value="REDEEMED">Redeemed</option>
        </select>
        {customer && <button className="btn sm ghost" onClick={() => setCustomer("")}>Clear customer filter ✕</button>}
        <Link className="btn gold" href="/admin/pledges/new">+ புதிய அடகு / New Pledge</Link>
      </div>
      <Table rows={data} cols={[
        { h: "Pledge No", r: (r) => <Link href={`/admin/pledges/${r.id}`}><b>{r.pledge_number}</b></Link> },
        { h: "Customer", r: (r) => `${r.customer_name} (${r.customer_code})` },
        { h: "Date", r: (r) => fmtDate(r.pledge_date) },
        { h: "Due", r: (r) => fmtDate(r.due_date) },
        { h: "Amount", r: (r) => inr(r.amount) },
        { h: "Rate", r: (r) => `${r.interest_rate}%` },
        { h: "Weight(g)", r: (r) => r.total_net_weight },
        { h: "Status", r: (r) => <Badge status={r.status} /> },
        { h: "Days left", r: (r) => (r.status === "REDEEMED" ? "-" : r.days_left) },
      ]} />
    </>
  );
}
