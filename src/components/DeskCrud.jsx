"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import api, { errMsg } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "./ui";

/* Desktop-software style master form: top-la form, keela list. F12 பதிவு | F6 மாற்றுக | F7 நீக்குக | F5 களிபர் */
export default function DeskCrud({ title, url, fields, cols, idLabel, idKey, aside, afterSave, extra, detail, searchable, initial = {} }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const { data: rows, reload } = useApi(url, searchable ? { q } : undefined);
  const [f, setF] = useState(initial);
  const [sel, setSel] = useState(null);
  const [msg, setMsg] = useState({ t: "ok", m: "" });
  const [notice, setNotice] = useState(null);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  function clear() { setF(initial); setSel(null); setMsg({ t: "ok", m: "" }); }
  async function save(isNew) {
    try {
      const r = isNew ? await api.post(url, f) : await api.put(`${url}${sel}/`, f);
      clear();
      setNotice(afterSave ? afterSave(r.data, isNew) : null);
      setMsg({ t: "ok", m: isNew ? "பதிவு ஆனது ✔" : "மாற்றப்பட்டது ✔" });
      reload();
    } catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
  }
  async function del() {
    if (!confirm("நீக்கலாமா? / Delete pannalaamaa?")) return;
    try { await api.delete(`${url}${sel}/`); clear(); setMsg({ t: "ok", m: "நீக்கப்பட்டது ✔" }); reload(); }
    catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
  }
  async function select(r) {
    try {
      const d = detail ? (await api.get(`${url}${r.id}/`)).data : r;
      setF(d); setSel(r.id); setMsg({ t: "ok", m: "" }); setNotice(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) { setMsg({ t: "err", m: errMsg(e) }); }
  }

  const act = useRef({});
  act.current = { save, del, clear, sel };
  useEffect(() => {
    const h = (e) => {
      const a = act.current;
      if (e.key === "F12") { e.preventDefault(); if (!a.sel) a.save(true); }
      else if (e.key === "F6") { e.preventDefault(); if (a.sel) a.save(false); }
      else if (e.key === "F7") { e.preventDefault(); if (a.sel) a.del(); }
      else if (e.key === "F5") { e.preventDefault(); a.clear(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div>
      <div className="deskform">
        <h2 className="desktitle">{title}</h2>
        <form onSubmit={(e) => { e.preventDefault(); save(!sel); }}>
          <div className="deskgrid">
            <div className="deskfields">
              {idLabel && (
                <label className="dfld"><span>{idLabel}</span>
                  <input disabled value={(idKey && f[idKey]) || "(auto)"} /></label>
              )}
              {fields.map((x) => (
                <label key={x.k} className="dfld"><span>{x.label}</span>
                  {x.type === "select" ? (
                    <select value={f[x.k] ?? ""} required={x.required} onChange={(e) => set(x.k, e.target.value)}>
                      <option value="">-- தேர்வு செய்க --</option>
                      {x.options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
                    </select>
                  ) : (
                    <input type={x.type || "text"} step={x.type === "number" ? "any" : undefined} required={x.required}
                      value={f[x.k] ?? ""} onChange={(e) => set(x.k, e.target.value)} />
                  )}
                </label>
              ))}
            </div>
            {aside && <div className="deskaside">{aside(f, set)}</div>}
          </div>
          <div className="deskbtns">
            <button type="button" className="btn" disabled={!!sel} onClick={() => save(true)}>பதிவு (F12)</button>
            <button type="button" className="btn" disabled={!sel} onClick={() => save(false)}>மாற்றுக (F6)</button>
            <button type="button" className="btn red" disabled={!sel} onClick={del}>நீக்குக (F7)</button>
            <button type="button" className="btn ghost" onClick={clear}>களிபர் (F5)</button>
            <button type="button" className="btn ghost" onClick={() => router.push("/admin/dashboard")}>முடிந்தது</button>
            {extra && extra({ sel, f, reload, setNotice, setMsg })}
          </div>
        </form>
      </div>
      {notice}
      <Msg type={msg.t}>{msg.m}</Msg>
      {searchable && <div className="row"><input placeholder="Search / தேடு" value={q} onChange={(e) => setQ(e.target.value)} /></div>}
      <Table rows={rows} cols={[{ h: "", r: (r) => <button className="btn sm ghost" onClick={() => select(r)}>எடு</button> }, ...cols]} />
    </div>
  );
}
