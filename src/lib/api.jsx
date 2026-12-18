import axios from "axios";

export const API = process.env.NEXT_PUBLIC_API_URL || "https://my-shop-backend-1-8036.onrender.com";
const api = axios.create({ baseURL: API });

api.interceptors.request.use((cfg) => {
  if (typeof window !== "undefined") {
    const t = localStorage.getItem("access");
    if (t) cfg.headers.Authorization = `Bearer ${t}`;
  }
  return cfg;
});

api.interceptors.response.use(
  (r) => r,
  async (err) => {
    const orig = err.config;
    if (err.response?.status === 401 && !orig._retry && !orig.url.includes("/auth/") && localStorage.getItem("refresh")) {
      orig._retry = true;
      try {
        const { data } = await axios.post(`${API}/auth/refresh/`, { refresh: localStorage.getItem("refresh") });
        localStorage.setItem("access", data.access);
        orig.headers.Authorization = `Bearer ${data.access}`;
        return api(orig);
      } catch {
        logout();
      }
    }
    return Promise.reject(err);
  }
);

export function logout() {
  const role = localStorage.getItem("role") || "admin";
  localStorage.clear();
  window.location.href = `/${role}/login`;
}

export function errMsg(e) {
  const d = e?.response?.data;
  if (!d) return e?.message || "Error";
  if (typeof d === "string") return "Server error - backend console paarunga.";
  if (d.detail) return Array.isArray(d.detail) ? d.detail.join(" ") : d.detail;
  return Object.entries(d).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(" ") : JSON.stringify(v)}`).join(" | ");
}

export const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-GB") : "-");
export default api;
