"use client";
import { useApi } from "@/lib/hooks";
import { Msg } from "@/components/ui";

export default function Profile() {
  const { data: c, error } = useApi("/me/profile/");
  return (
    <>
      <h2>எனது விவரங்கள் / My Profile</h2>
      <Msg>{error}</Msg>
      {c && (
        <div className="card receipt" style={{ border: "1px solid var(--line)" }}>
          {c.photo && <img src={c.photo} alt="" style={{ width: 120, borderRadius: 6, float: "right" }} />}
          <dl>
            <dt>Customer ID</dt><dd><b>{c.customer_id}</b></dd>
            <dt>Name</dt><dd>{c.title} {c.name}</dd>
            <dt>தகப்பனார்</dt><dd>{c.father_name || "-"}</dd>
            <dt>Mobile</dt><dd>{c.mobile}</dd>
            <dt>Address</dt><dd>{c.address || "-"}</dd>
            <dt>Email</dt><dd>{c.email || "-"}</dd>
            <dt>{c.doc_proof || "Document"}</dt><dd>{c.doc_number || "-"}</dd>
          </dl>
          <p className="muted">Details maatha venumna kadaiyil admin-ai kelunga.</p>
        </div>
      )}
    </>
  );
}
