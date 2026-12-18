"use client";
import Link from "next/link";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function MyReceipts() {
  const { data, error } = useApi("/me/receipts/");
  return (
    <>
      <h2>ரசீது பதிவிறக்கம் / Receipts</h2>
      <Msg>{error}</Msg>
      <Table rows={data} empty="Receipt illa" cols={[
        { h: "Receipt No", r: (x) => <Link href={`/customer/receipts/${x.id}`}><b>{x.receipt_number}</b></Link> },
        { h: "Pledge", r: (x) => x.pledge_number }, { h: "Type", r: (x) => x.receipt_type },
        { h: "Amount", r: (x) => inr(x.amount) }, { h: "Date", r: (x) => fmtDate(x.issued_on) },
        { h: "", r: (x) => <Link className="btn sm ghost" href={`/customer/receipts/${x.id}`}>View / Download</Link> },
      ]} />
    </>
  );
}
