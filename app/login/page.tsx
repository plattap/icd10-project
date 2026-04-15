"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin-login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    setLoading(false);

    if (!res.ok) {
      setError(data.error || "เข้าสู่ระบบไม่สำเร็จ");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <main className="min-h-screen bg-medical-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-medical-line bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-medical-navy">Admin Login</h1>
        <p className="mt-2 text-sm text-medical-muted">
          เข้าสู่ระบบก่อนใช้งานแดชบอร์ดรายงานปัญหา
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-medical-navy">
              Username
            </label>
            <input
              className="medical-input"
              value={form.username}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, username: e.target.value }))
              }
              placeholder="กรอก username"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-medical-navy">
              Password
            </label>
            <input
              type="password"
              className="medical-input"
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
              placeholder="กรอกรหัสผ่าน"
            />
          </div>

          {error ? (
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="medical-button w-full"
          >
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>
      </div>
    </main>
  );
}