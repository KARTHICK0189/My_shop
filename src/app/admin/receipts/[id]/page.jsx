"use client";
import { useParams } from "next/navigation";
import { useApi } from "@/lib/hooks";
import { Msg, ReceiptView } from "@/components/ui";

export default function ReceiptPage() {
  const { id } = useParams();
  const { data, error } = useApi(`/admin/receipts/${id}/`);
  return (<><Msg>{error}</Msg><ReceiptView data={data} /></>);
}
