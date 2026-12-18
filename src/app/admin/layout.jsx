import Shell from "@/components/Shell";

const menus = [
  { label: "மாஸ்டர்", items: [
    { href: "/admin/customers", label: "வாடிக்கையாளர் விவரம்" },
    { href: "/admin/items", label: "பொருள்கள் விவரம்" },
    { href: "/admin/employees", label: "ஊழியர் விவரம்" },
    { href: "/admin/shop", label: "கடை விவரம்" },
  ] },
  { label: "ரசீது", items: [
    { href: "/admin/pledges/new", label: "ரசீது சீட்டு (புதிய அடகு)" },
    { href: "/admin/payments/new", label: "பணம் செலுத்தும் விவரம் / திருப்புதல்" },
  ] },
  { label: "ரசீது நகல்", items: [{ href: "/admin/receipts", label: "ரசீது நகல்" }] },
  { label: "பதிவேடு", items: [
    { href: "/admin/dashboard", label: "முகப்பு / Dashboard" },
    { href: "/admin/pledges", label: "அடகு பதிவேடு" },
    { href: "/admin/payments", label: "பணம் பதிவேடு" },
    { href: "/admin/reports", label: "அறிக்கைகள்" },
    { href: "/admin/feedback", label: "கருத்துகள்" },
  ] },
  { label: "உரிமையாளர்", items: [{ href: "/admin/interest", label: "வட்டி விதம் (அடமானத் தொகை - வட்டி)" }] },
  { label: "SMS", items: [{ href: "/admin/sms", label: "SMS அறிவிப்பு விவரம்" }] },
  { label: "✨ AI", href: "/admin/assistant" },
];

export default function AdminLayout({ children }) {
  return <Shell role="admin" menus={menus}>{children}</Shell>;
}
