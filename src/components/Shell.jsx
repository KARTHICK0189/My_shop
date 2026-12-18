"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import api, { logout } from "@/lib/api";

function financialYear() {
  const d = new Date();
  const y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1;
  return `01/04/${y} - 31/03/${y + 1}`;
}

async function backup() {
  const r = await api.get("/admin/backup/", { responseType: "blob" });
  const url = URL.createObjectURL(r.data);
  const a = document.createElement("a");
  a.href = url; a.download = `adagu_backup_${new Date().toISOString().slice(0, 10)}.json`; a.click();
  URL.revokeObjectURL(url);
}

export default function Shell({ role, links, menus, children }) {
  const router = useRouter();
  const path = usePathname();
  const [ok, setOk] = useState(false);
  const [name, setName] = useState("");
  const [shop, setShop] = useState(null);
  const [open, setOpen] = useState(-1);
  const isLogin = path.endsWith("/login");

  useEffect(() => {
    if (isLogin) return;
    if (localStorage.getItem("role") !== role || !localStorage.getItem("access")) router.replace(`/${role}/login`);
    else {
      setName(localStorage.getItem("name") || ""); setOk(true);
      if (role === "admin") api.get("/admin/shop/").then((r) => setShop(r.data)).catch(() => {});
    }
  }, [isLogin, role, router]);

  if (isLogin) return children;
  if (!ok) return null;

  if (role === "admin") {
    return (
      <div className="desk">
        <div className="deskhead">
          <b>PAWN BROKING</b>
          <span>User Name: {name}</span>
          <span>{new Date().toLocaleDateString("en-GB")}</span>
          <span>Period: {financialYear()}</span>
          <span className="ph">{shop?.name} {shop?.phone && `| ${shop.phone}`}</span>
        </div>
        <nav className="menubar">
          {menus.map((m, i) => m.href ? (
            <Link key={m.label} href={m.href} className={`mi ${path.startsWith(m.href) ? "on" : ""}`}>{m.label}</Link>
          ) : (
            <div key={m.label} className="mi" onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(-1)}>
              <span>{m.label}</span>
              {open === i && (
                <div className="dd">
                  {m.items.map((it) => <Link key={it.href} href={it.href} onClick={() => setOpen(-1)}>{it.label}</Link>)}
                </div>
              )}
            </div>
          ))}
          <button className="mi plain red" onClick={backup}>DATABASE BACKUP</button>
          <button className="mi plain" onClick={logout}>வெளியேறு</button>
        </nav>
        <main className="deskmain">{children}</main>
      </div>
    );
  }

  return (
    <div className="shell">
      <aside className="side">
        <div className="brand">அடகு கடை<small>Customer Portal</small></div>
        <nav>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={path.startsWith(l.href) ? "on" : ""}>{l.label}</Link>
          ))}
        </nav>
        <button className="logout" onClick={logout}>வெளியேறு / Logout</button>
      </aside>
      <main className="main">
        <div className="who">{name}</div>
        {children}
      </main>
    </div>
  );
}
