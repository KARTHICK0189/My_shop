"use client";
import { useState } from "react";
import api, { errMsg, fmtDate } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { FormModal, Msg, Table } from "@/components/ui";

const fields = [
  { k: "name", label: "பெயர் / Name", required: true },
  { k: "phone", label: "Phone" },
  { k: "role", label: "Role" },
  { k: "salary", label: "Salary", type: "number" },
  { k: "joined_on", label: "Joined on", type: "date" },
  { k: "is_active", label: "Active", type: "checkbox" },
];

export default function Employees() {
  const { data, error, reload } = useApi("/admin/employees/");
  const [modal, setModal] = useState(null);
  const [msg, setMsg] = useState("");
  async function save(v) {
    if (modal.id) await api.put(`/admin/employees/${modal.id}/`, v);
    else await api.post("/admin/employees/", { is_active: true, ...v });
    setModal(null); reload();
  }
  async function del(r) {
    if (!confirm("Delete?")) return;
    try { await api.delete(`/admin/employees/${r.id}/`); reload(); } catch (e) { setMsg(errMsg(e)); }
  }
  return (
    <>
      <h2>ஊழியர்கள் / Employees</h2>
      <Msg>{error || msg}</Msg>
      <div className="row"><button className="btn gold" onClick={() => setModal({})}>+ Add Employee</button></div>
      <Table rows={data} cols={[
        { h: "Name", r: (r) => r.name }, { h: "Phone", r: (r) => r.phone }, { h: "Role", r: (r) => r.role },
        { h: "Salary", r: (r) => r.salary }, { h: "Joined", r: (r) => fmtDate(r.joined_on) },
        { h: "Active", r: (r) => (r.is_active ? "Yes" : "No") },
        { h: "Actions", r: (r) => (<div className="row" style={{ margin: 0 }}>
          <button className="btn sm ghost" onClick={() => setModal(r)}>Edit</button>
          <button className="btn sm red" onClick={() => del(r)}>Delete</button></div>) },
      ]} />
      {modal && <FormModal title={modal.id ? "Update Employee" : "Add Employee"} fields={fields} initial={modal} onSave={save} onClose={() => setModal(null)} />}
    </>
  );
}
