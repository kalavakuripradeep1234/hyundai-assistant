"use client";
import { useState } from "react";

export default function UploadPage() {
  const [model, setModel] = useState("Alcazar");
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState("");

  async function upload() {
    if (!file) { setMsg("Please choose a PDF first"); return; }
    setMsg("Indexing... please wait 10-60 seconds...");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("model", model);
    fd.append("filename", file.name);

    try {
      const res = await fetch("/api/documents", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setMsg("✅ Indexed: " + model + " - " + file.name);
      else setMsg("❌ Failed: " + (data.error || res.statusText));
    } catch (e: any) {
      setMsg("❌ Error: " + e.message);
    }
  }

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", padding: 20, background: "#111", color: "#fff", borderRadius: 12 }}>
      <h1 style={{ fontSize: 24, fontWeight: 700 }}>Upload Brochures - Step 5.3</h1>
      <p style={{ marginTop: 8, color: "#aaa" }}>Upload 4 PDFs: Alcazar, Creta, i20, Aura</p>

      <label style={{ display: "block", marginTop: 20 }}>Select Model</label>
      <select value={model} onChange={(e) => setModel(e.target.value)} style={{ width: "100%", padding: 10, marginTop: 6, color: "#000", borderRadius: 8 }}>
        <option>Alcazar</option>
        <option>Creta</option>
        <option>i20</option>
        <option>Aura</option>
      </select>

      <label style={{ display: "block", marginTop: 16 }}>Choose File (PDF)</label>
      <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} style={{ marginTop: 8 }} />

      <button onClick={upload} style={{ width: "100%", marginTop: 20, padding: 12, background: "#f59e0b", color: "#000", fontWeight: 700, borderRadius: 8 }}>
        Upload & Index
      </button>

      <p style={{ marginTop: 16 }}>{msg}</p>
      <a href="/" style={{ color: "#f59e0b" }}>← Back to Home</a>
    </div>
  );
}