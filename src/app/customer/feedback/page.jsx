"use client";
import { useState } from "react";
import api, { errMsg, fmtDate } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { Msg, Table } from "@/components/ui";

export default function MyFeedback() {
  const { data, reload } = useApi("/me/feedback/");
  const { data: pledges } = useApi("/me/pledges/");
  const [f, setF] = useState({ message: "", rating: 5, pledge: "" });
  const [msg, setMsg] = useState({ t: "ok", m: "" });
  async function submit(e) {
    e.preventDefault();
    const body = { ...f }; if (!body.pledge) delete body.pledge;
    try { await api.post("/me/feedback/", body); setF({ message: "", rating: 5, pledge: "" }); setMsg({ t: "ok", m: "Nandri! Ungal karuthu anuppappattadhu." }); reload(); }
    catch (x) { setMsg({ t: "err", m: errMsg(x) }); }
  }
  return (
    <>
      <h2>புகார் / கருத்து / Feedback</h2>
      <form className="card" onSubmit={submit} style={{ maxWidth: 520 }}>
        <label className="fld"><span>Pledge (optional)</span>
          <select value={f.pledge} onChange={(e) => setF({ ...f, pledge: e.target.value })}>
            <option value="">General</option>{pledges?.map((p) => <option key={p.id} value={p.id}>{p.pledge_number}</option>)}
          </select></label>
        <label className="fld"><span>Rating</span>
          <select value={f.rating} onChange={(e) => setF({ ...f, rating: Number(e.target.value) })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)}</option>)}</select></label>
        <label className="fld"><span>கருத்து / Message</span><textarea rows={3} required value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></label>
        <Msg type={msg.t}>{msg.m}</Msg>
        <button className="btn gold">Send / அனுப்பு</button>
      </form>
      <h3>நீங்கள் அனுப்பியவை</h3>
      <Table rows={data} empty="Innum anuppala" cols={[
        { h: "Date", r: (x) => fmtDate(x.created_at) }, { h: "Rating", r: (x) => "★".repeat(x.rating) },
        { h: "Message", r: (x) => <span style={{ whiteSpace: "normal" }}>{x.message}</span> },
      ]} />
    </>
  );
}
