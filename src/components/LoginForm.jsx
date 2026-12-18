"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import api, { errMsg } from "@/lib/api";
import { Msg } from "./ui";

export default function LoginForm({ role }) {
  const router = useRouter();
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const isAdmin = role === "admin";

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      const { data } = await api.post(`/auth/${role}-login/`, { username: username.trim(), password });
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      localStorage.setItem("role", data.role);
      localStorage.setItem("name", data.name);
      router.replace(`/${role}/dashboard`);
    } catch (x) { setErr(errMsg(x)); }
    setBusy(false);
  }

  return (
    <div className="loginpage">
      <form className="logincard" onSubmit={submit}>
        <h1>{isAdmin ? "நிர்வாகி உள்நுழைவு" : "வாடிக்கையாளர் உள்நுழைவு"}</h1>
        <p className="muted">{isAdmin ? "Admin Login" : "Customer Login - kadai tharum Customer ID use pannunga"}</p>
        <label className="fld"><span>{isAdmin ? "Username" : "அடையாள எண் / Customer ID (e.g. 0000296)"}</span>
          <input value={username} onChange={(e) => setU(e.target.value)} required autoFocus /></label>
        <label className="fld"><span>Password</span>
          <input type="password" value={password} onChange={(e) => setP(e.target.value)} required /></label>
        <Msg>{err}</Msg>
        <button className="btn" disabled={busy}>{busy ? "..." : "Login / உள்நுழை"}</button>
        <p className="muted"><Link href="/">← Back</Link> | <Link href={isAdmin ? "/customer/login" : "/admin/login"}>{isAdmin ? "Customer login" : "Admin login"}</Link></p>
      </form>
    </div>
  );
}
