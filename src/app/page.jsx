import Link from "next/link";

export default function Home() {
  return (
    <div className="loginpage">
      <div className="logincard">
        <h1>அடகு கடை</h1>
        <p className="muted">Adagu Kadai Management System</p>
        <Link className="btn" href="/admin/login">நிர்வாகி / Admin Login</Link>
        <Link className="btn ghost" href="/customer/login">வாடிக்கையாளர் / Customer Login</Link>
      </div>
    </div>
  );
}
