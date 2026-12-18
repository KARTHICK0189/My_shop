"use client";
import { fmtDate } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function Feedback() {
  const { data, error } = useApi("/admin/feedback/");
  return (
    <>
      <h2>புகார் / கருத்துகள் / Feedback</h2>
      <Msg>{error}</Msg>
      <Table rows={data} cols={[
        { h: "Date", r: (x) => fmtDate(x.created_at) }, { h: "Customer", r: (x) => x.customer_name },
        { h: "Rating", r: (x) => "★".repeat(x.rating) }, { h: "Message", r: (x) => <span style={{ whiteSpace: "normal" }}>{x.message}</span> },
      ]} />
    </>
  );
}
