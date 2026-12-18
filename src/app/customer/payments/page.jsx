"use client";
import { fmtDate, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function MyPayments() {
  const { data, error } = useApi("/me/payments/");
  return (
    <>
      <h2>பணம் செலுத்திய வரலாறு / Payment History</h2>
      <Msg>{error}</Msg>
      <Table rows={data} empty="Payment illa" cols={[
        { h: "Date", r: (x) => fmtDate(x.payment_date) }, { h: "Pledge", r: (x) => x.pledge_number },
        { h: "Type", r: (x) => x.payment_type }, { h: "Method", r: (x) => x.method }, { h: "Amount", r: (x) => inr(x.amount) },
      ]} />
    </>
  );
}
