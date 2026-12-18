"use client";
import { useParams } from "next/navigation";
import { useApi } from "@/lib/hooks";
import { Msg, ReceiptView } from "@/components/ui";

export default function MyReceipt() {
  const { id } = useParams();
  const { data, error } = useApi(`/me/receipts/${id}/`);
  return (<><Msg>{error}</Msg><ReceiptView data={data} /></>);
}
