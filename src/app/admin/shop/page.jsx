"use client";
import { useEffect, useState } from "react";
import api, { errMsg } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg } from "@/components/ui";

const fields = [
  ["name", "கடை பெயர் / Shop name"], ["owner_name", "Owner"], ["phone", "Phone"], ["license_number", "License No"],
  ["default_interest_rate", "Default interest % per month"], ["default_duration_months", "Default duration (months)"],
];

export default function ShopPage() {
  const { data, error } = useApi("/admin/shop/");
  const [f, setF] = useState(null);
  const [msg, setMsg] = useState({ t: "ok", m: "" });
  useEffect(() => { if (data) setF(data); }, [data]);
  async function save(e) {
    e.preventDefault();
    try { await api.put("/admin/shop/", f); setMsg({ t: "ok", m: "Saved ✔" }); } catch (x) { setMsg({ t: "err", m: errMsg(x) }); }
  }
  if (!f) return <Msg>{error}</Msg>;
  return (
    <form onSubmit={save} style={{ maxWidth: 480 }}>
      <h2>கடை விவரங்கள் / Shop Details</h2>
      {fields.map(([k, l]) => (
        <label className="fld" key={k}><span>{l}</span><input value={f[k] ?? ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>
      ))}
      <label className="fld"><span>Address</span><textarea rows={2} value={f.address ?? ""} onChange={(e) => setF({ ...f, address: e.target.value })} /></label>
      <Msg type={msg.t}>{msg.m}</Msg>
      <button className="btn gold">Save</button>
    </form>
  );
}
