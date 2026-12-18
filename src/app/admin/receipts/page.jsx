"use client";
import Link from "next/link";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function Receipts() {
  const { data, error } = useApi("/admin/receipts/");
  return (
    <>
      <h2>ரசீது / Receipts</h2>
      <Msg>{error}</Msg>
      <Table rows={data} cols={[
        { h: "Receipt No", r: (x) => <Link href={`/admin/receipts/${x.id}`}><b>{x.receipt_number}</b></Link> },
        { h: "Pledge", r: (x) => x.pledge_number }, { h: "Customer", r: (x) => x.customer_name },
        { h: "Type", r: (x) => x.receipt_type }, { h: "Amount", r: (x) => inr(x.amount) },
        { h: "Date", r: (x) => fmtDate(x.issued_on) },
      ]} />
    </>
  );
}
