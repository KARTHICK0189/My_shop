"use client";
import { useEffect, useRef, useState } from "react";

function shrink(src, w, h, cb) {
  const c = document.createElement("canvas");
  const W = 240;
  c.width = W; c.height = Math.round((W * (h || 180)) / (w || 240));
  c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
  cb(c.toDataURL("image/jpeg", 0.7));
}

export default function Camera({ value, onChange }) {
  const vid = useRef(null);
  const stream = useRef(null);
  const [on, setOn] = useState(false);
  const [err, setErr] = useState("");

  async function start() {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.current = s; vid.current.srcObject = s; await vid.current.play();
      setOn(true); setErr("");
    } catch { setErr("Camera open aagala (permission illa / camera illa). Upload use pannunga."); }
  }
  function stop() { stream.current?.getTracks().forEach((t) => t.stop()); setOn(false); }
  function capture() { shrink(vid.current, vid.current.videoWidth, vid.current.videoHeight, onChange); stop(); }
  function upload(e) {
    const f = e.target.files[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => shrink(img, img.width, img.height, onChange);
    img.src = URL.createObjectURL(f);
  }
  useEffect(() => stop, []);

  return (
    <div className="photo">
      <div className="photobox">
        <video ref={vid} muted playsInline style={{ display: on ? "block" : "none" }} />
        {!on && (value ? <img src={value} alt="customer" /> : <span className="muted">Photo illa</span>)}
      </div>
      {err && <div className="msg err">{err}</div>}
      <div className="row">
        {!on ? <button type="button" className="btn sm" onClick={start}>Start Camera</button>
          : <button type="button" className="btn sm gold" onClick={capture}>Capture</button>}
        <label className="btn sm ghost" style={{ margin: 0 }}>Upload<input type="file" accept="image/*" hidden onChange={upload} /></label>
        {value && <button type="button" className="btn sm red" onClick={() => onChange("")}>Remove</button>}
      </div>
    </div>
  );
}
