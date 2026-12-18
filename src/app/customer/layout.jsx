import Shell from "@/components/Shell";

const links = [
  { href: "/customer/dashboard", label: "முகப்பு / Home" },
  { href: "/customer/profile", label: "எனது விவரங்கள் / Profile" },
  { href: "/customer/pledges", label: "எனது அடகு / My Pledges" },
  { href: "/customer/payments", label: "பணம் செலுத்தியது / Payments" },
  { href: "/customer/receipts", label: "ரசீது / Receipts" },
  { href: "/customer/assistant", label: "உதவியாளர் / Help (AI)" },
  { href: "/customer/feedback", label: "கருத்து / Feedback" },
];

export default function CustomerLayout({ children }) {
  return <Shell role="customer" links={links}>{children}</Shell>;
}
