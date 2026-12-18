"use client";
import DeskCrud from "@/components/DeskCrud";

export default function Items() {
  return (
    <DeskCrud
      title="பொருள்களின் விவரம் / Item Details" url="/admin/items/" idLabel="எண்" idKey="id"
      fields={[
        { k: "item_type", label: "பொருள் விதம்", type: "select", options: ["Gold", "Silver", "Other"] },
        { k: "name", label: "பொருளின் பெயர்", required: true },
      ]}
      initial={{ item_type: "Gold" }}
      cols={[
        { h: "எண்", r: (r) => String(r.id).padStart(7, "0") },
        { h: "பொருளின் பெயர்", r: (r) => r.name },
        { h: "விதம்", r: (r) => r.item_type },
      ]}
    />
  );
}
