"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api, { errMsg, inr } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg } from "@/components/ui";

const blank = { item_name: "", gold_type: "Gold", purity: "22K", gross_weight: "", net_weight: "", quantity: 1, stone_details: "" };

export default function NewPledge() {
  const router = useRouter();
  const { data: customers } = useApi("/admin/customers/");
  const { data: employees } = useApi("/admin/employees/");
  const { data: masters } = useApi("/admin/items/");
  const [f, setF] = useState({ customer: "", employee: "", amount: "", item_value: "", interest_rate: "", pledge_date: new Date().toISOString().slice(0, 10), due_date: "", remarks: "" });
  const [items, setItems] = useState([{ ...blank }]);
  const [cid, setCid] = useState("");
  const [cust, setCust] = useState(null);
  const [slab, setSlab] = useState("");
  const [rateTouched, setRateTouched] = useState(false);
  const [err, setErr] = useState("");
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setItem = (i, k, v) => setItems((p) => p.map((x, j) => (j === i ? { ...x, [k]: v } : x)));

  // அடையாள எண் type panna customer auto select
  function pickById(v) {
    setCid(v);
    const m = customers?.find((c) => c.customer_id === v.padStart(7, "0"));
    if (m) set("customer", String(m.id));
  }
  useEffect(() => {
    if (!f.customer) { setCust(null); return; }
    api.get(`/admin/customers/${f.customer}/`).then((r) => { setCust(r.data); setCid(r.data.customer_id); }).catch(() => {});
  }, [f.customer]);
  // தொகைக்கு ஏற்ற வட்டி % auto
  useEffect(() => {
    if (!f.amount) return;
    const t = setTimeout(() => {
      api.get("/admin/interest-slabs/rate/", { params: { amount: f.amount } }).then((r) => {
        setSlab(r.data.slab);
        if (!rateTouched) set("interest_rate", String(r.data.rate));
      }).catch(() => {});
    }, 300);
    return () => clearTimeout(t);
  }, [f.amount, rateTouched]);

  const totalQty = items.reduce((s, x) => s + Number(x.quantity || 0), 0);
  const totalWt = items.reduce((s, x) => s + Number(x.net_weight || 0) * Number(x.quantity || 1), 0);

  async function submit(e) {
    e.preventDefault(); setErr("");
    const body = { ...f, items };
    ["employee", "due_date", "interest_rate", "item_value"].forEach((k) => { if (!body[k]) delete body[k]; });
    try { const { data } = await api.post("/admin/pledges/", body); router.replace(`/admin/pledges/${data.id}`); }
    catch (x) { setErr(errMsg(x)); }
  }

  return (
    <form onSubmit={submit}>
      <div className="deskform">
        <h2 className="desktitle">ரசீது சீட்டு / New Pledge Receipt</h2>
        <div className="deskgrid">
          <div className="deskfields">
            <label className="dfld"><span>அடையாள எண்</span><input value={cid} onChange={(e) => pickById(e.target.value)} placeholder="0000296" /></label>
            <label className="dfld"><span>வாடிக்கையாளர்</span>
              <select required value={f.customer} onChange={(e) => set("customer", e.target.value)}>
                <option value="">-- தேர்வு செய்க --</option>
                {customers?.map((c) => <option key={c.id} value={c.id}>{c.customer_id} - {c.name}</option>)}
              </select></label>
            <label className="dfld"><span>தேதி</span><input type="date" required value={f.pledge_date} onChange={(e) => set("pledge_date", e.target.value)} /></label>
            <label className="dfld"><span>முதிர்வு தேதி</span><input type="date" value={f.due_date} onChange={(e) => set("due_date", e.target.value)} title="kaali na auto" /></label>
            <label className="dfld"><span>அசல் தொகை ₹</span><input type="number" required value={f.amount} onChange={(e) => set("amount", e.target.value)} /></label>
            <label className="dfld"><span>பொருளின் மதிப்பு ₹</span><input type="number" value={f.item_value} onChange={(e) => set("item_value", e.target.value)} /></label>
            <label className="dfld"><span>வட்டி விதம் % {slab && `(${slab})`}</span>
              <input type="number" step="any" value={f.interest_rate} onChange={(e) => { setRateTouched(true); set("interest_rate", e.target.value); }} /></label>
            <label className="dfld"><span>ஊழியர்</span>
              <select value={f.employee} onChange={(e) => set("employee", e.target.value)}>
                <option value="">--</option>{employees?.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
              </select></label>
          </div>
          <div className="deskaside">
            {cust ? (
              <div>
                <div className="photobox">{cust.photo ? <img src={cust.photo} alt="" /> : <span className="muted">Photo illa</span>}</div>
                <b>{cust.title} {cust.name}</b><br /><span className="muted">{cust.father_name && `த/பெ ${cust.father_name}`}</span><br />
                <span className="muted">{cust.address}</span><br />📞 {cust.mobile}
              </div>
            ) : <span className="muted">வாடிக்கையாளரை தேர்வு செய்க</span>}
          </div>
        </div>
      </div>

      <div className="deskbox">
        <datalist id="itemnames">{masters?.map((m) => <option key={m.id} value={m.name} />)}</datalist>
        {items.map((it, i) => (
          <div className="items-row" key={i}>
            <input list="itemnames" placeholder="பொருளின் பெயர்" required value={it.item_name} onChange={(e) => setItem(i, "item_name", e.target.value)} />
            <select value={it.gold_type} onChange={(e) => setItem(i, "gold_type", e.target.value)}><option>Gold</option><option>Silver</option><option>Other</option></select>
            <input placeholder="தரம் (22K)" value={it.purity} onChange={(e) => setItem(i, "purity", e.target.value)} />
            <input type="number" step="any" placeholder="மொத்த எடை g" required value={it.gross_weight} onChange={(e) => setItem(i, "gross_weight", e.target.value)} />
            <input type="number" step="any" placeholder="நிகர எடை g" required value={it.net_weight} onChange={(e) => setItem(i, "net_weight", e.target.value)} />
            <input placeholder="கல்லின் விவரம்" value={it.stone_details} onChange={(e) => setItem(i, "stone_details", e.target.value)} />
            <input type="number" min="1" placeholder="எண்ணிக்கை" value={it.quantity} onChange={(e) => setItem(i, "quantity", e.target.value)} />
            {items.length > 1 && <button type="button" className="btn sm red" onClick={() => setItems(items.filter((_, j) => j !== i))}>✕</button>}
          </div>
        ))}
        <button type="button" className="btn sm ghost" onClick={() => setItems([...items, { ...blank }])}>+ பொருள் சேர்</button>
        <div className="row"><span>மொத்த எண்ணிக்கை: <b>{totalQty}</b></span><span>மொத்த எடை: <b>{totalWt.toFixed(3)} g</b></span></div>
        <div className="bigamt">{inr(f.amount)}</div>
      </div>
      <label className="fld"><span>Remarks</span><input value={f.remarks} onChange={(e) => set("remarks", e.target.value)} /></label>
      <Msg>{err}</Msg>
      <div className="deskbtns"><button className="btn">பதிவு</button><button type="button" className="btn ghost" onClick={() => router.push("/admin/dashboard")}>முடிந்தது</button></div>
    </form>
  );
}
