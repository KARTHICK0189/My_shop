"use client";
import DeskCrud from "@/components/DeskCrud";

export default function Interest() {
  return (
    <>
      <p className="muted">Pledge amount range-ku yetra vatti % auto-ah varum. Max kaali vittaa "mela evlo vena" nu artham. Slab illa na Shop page-la irukkura default rate use aagum.</p>
      <DeskCrud
        title="வட்டி விதம் / Interest Rate Slabs" url="/admin/interest-slabs/" idLabel="எண்" idKey="id"
        fields={[
          { k: "name", label: "பெயர்", required: true },
          { k: "min_amount", label: "Min அடமானத் தொகை", type: "number", required: true },
          { k: "max_amount", label: "Max தொகை (optional)", type: "number" },
          { k: "rate", label: "வட்டி % / மாதம்", type: "number", required: true },
        ]}
        initial={{ name: "சாதாரண வட்டி", min_amount: 0 }}
        cols={[
          { h: "பெயர்", r: (r) => r.name }, { h: "Min", r: (r) => r.min_amount },
          { h: "Max", r: (r) => r.max_amount ?? "no limit" }, { h: "Rate %", r: (r) => r.rate },
        ]}
      />
    </>
  );
}
