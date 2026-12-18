"use client";
import Link from "next/link";
import api, { errMsg } from "@/lib/api";
import Camera from "@/components/Camera";
import DeskCrud from "@/components/DeskCrud";

const opts = (a) => a.map((x) => ({ value: x, label: x }));
const fields = [
  { k: "title", label: "தேர்வு செய்க", type: "select", options: opts(["திரு", "திருமதி", "செல்வி", "Mr", "Mrs", "Ms"]) },
  { k: "name", label: "பெயர் / Name", required: true },
  { k: "father_name", label: "தகப்பனார் பெயர்" },
  { k: "door_no", label: "கதவு எண்" },
  { k: "street1", label: "தெரு 1" },
  { k: "street2", label: "தெரு 2" },
  { k: "town", label: "ஊர் பெயர்" },
  { k: "city", label: "நகரம்" },
  { k: "pincode", label: "பின்கோடு" },
  { k: "mobile", label: "தொலைபேசி எண் (SMS)", required: true },
  { k: "doc_proof", label: "ஆவண ஆதாரம்", type: "select", options: opts(["Aadhaar", "Voter ID", "Driving Licence", "PAN", "Ration Card", "Passport"]) },
  { k: "doc_number", label: "ஆவண எண்" },
  { k: "email", label: "Email", type: "email" },
];

export default function Customers() {
  return (
    <DeskCrud
      title="வாடிக்கையாளர் விவரம் / Customer Details" url="/admin/customers/" idLabel="அடையாள எண்" idKey="customer_id"
      detail searchable fields={fields}
      aside={(f, set) => <Camera value={f.photo} onChange={(v) => set("photo", v)} />}
      afterSave={(d, isNew) => isNew ? (
        <div className="cred"><b>Customer login (idhai customer-ku kudunga):</b><br />
          Customer ID: <b>{d.login_username}</b> &nbsp; Password: <b>{d.login_password}</b></div>) : null}
      extra={({ sel, setNotice, setMsg }) => sel && (
        <>
          <button type="button" className="btn gold" onClick={async () => {
            const pw = prompt("Pudhu password (kaali vittaa auto-generate):");
            if (pw === null) return;
            try {
              const { data: c } = await api.post(`/admin/customers/${sel}/reset_password/`, pw ? { password: pw } : {});
              setNotice(<div className="cred">Customer ID: <b>{c.login_username}</b> &nbsp; Password: <b>{c.login_password}</b></div>);
            } catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
          }}>Reset Password</button>
          <Link className="btn ghost" href={`/admin/pledges?customer=${sel}`}>இவரின் அடகு</Link>
        </>
      )}
      cols={[
        { h: "அடையாள எண்", r: (r) => <b>{r.customer_id}</b> },
        { h: "பெயர்", r: (r) => `${r.title || ""} ${r.name}` },
        { h: "தகப்பனார்", r: (r) => r.father_name },
        { h: "ஊர்", r: (r) => r.town },
        { h: "Mobile", r: (r) => r.mobile },
        { h: "அடகு", r: (r) => r.pledge_count },
      ]}
    />
  );
}
