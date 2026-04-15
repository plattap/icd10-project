"use client";

import { useState } from "react";
import { chapters } from "@/data/chapters";

export default function IssueForm() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    chapter: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    const res = await fetch("/api/report-issue", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "ส่งข้อมูลไม่สำเร็จ");
      return;
    }

    setSuccess("ส่งรายงานปัญหาเรียบร้อยแล้ว");
    setForm({ name: "", contact: "", chapter: "", message: "" });
  };

  return (
    <section id="report-form" className="form-card">
      <div className="rounded-full bg-[#fff8e8] px-4 py-2 text-sm font-bold text-[#b87400] inline-flex">
        Report Issue
      </div>

      <h2 className="mt-4 text-3xl font-extrabold text-[#1d2b36]">
        แจ้งปัญหา
      </h2>

      <p className="mt-2 text-[#6f6f6f]">
        ใช้ฟอร์มนี้เพื่อแจ้งข้อมูลที่ควรแก้ไข เพิ่มเติม หรือปรับปรุงในเนื้อหา
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <input
          className="input-clean"
          placeholder="ชื่อ"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="input-clean"
          placeholder="ช่องทางติดต่อ"
          value={form.contact}
          onChange={(e) => setForm({ ...form, contact: e.target.value })}
        />

        <select
          className="input-clean"
          value={form.chapter}
          onChange={(e) => setForm({ ...form, chapter: e.target.value })}
        >
          <option value="">เลือกบท</option>
          {chapters.map((chapter) => (
            <option key={chapter.code} value={chapter.code}>
              {chapter.code} - {chapter.title}
            </option>
          ))}
        </select>

        <textarea
          className="input-clean min-h-36"
          placeholder="รายละเอียดปัญหา"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        {success ? (
          <div className="rounded-2xl bg-green-50 px-4 py-3 text-green-700">
            {success}
          </div>
        ) : null}

        {error ? (
          <div className="rounded-2xl bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        ) : null}

        <div>
          <button className="accent-button" disabled={loading}>
            {loading ? "กำลังส่ง..." : "ส่งรายงาน"}
          </button>
        </div>
      </form>
    </section>
  );
}