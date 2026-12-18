"use client";
import Link from "next/link";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function Payments() {
  const { data, error } = useApi("/admin/payments/");
  return (
    <>
      <h2>பணம் செலுத்திய விவரங்கள் / Payments</h2>
      <Msg>{error}</Msg>
      <p className="muted">Pudhu payment add panna: Pledge detail page → Add Payment.</p>
      <Table rows={data} cols={[
        { h: "Date", r: (x) => fmtDate(x.payment_date) },
        { h: "Pledge", r: (x) => <Link href={`/admin/pledges/${x.pledge}`}>{x.pledge_number}</Link> },
        { h: "Customer", r: (x) => x.customer_name },
        { h: "Type", r: (x) => x.payment_type }, { h: "Method", r: (x) => x.method },
        { h: "Amount", r: (x) => inr(x.amount) },
      ]} />
    </>
  );
}
