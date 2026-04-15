"use client";

import { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { IssueReport } from "@/lib/types";
import { chapters } from "@/data/chapters";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [reports, setReports] = useState<IssueReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [chapterFilter, setChapterFilter] = useState("");
  const [keyword, setKeyword] = useState("");
  const [selectedReport, setSelectedReport] = useState<IssueReport | null>(null);

  useEffect(() => {
    const fetchReports = async () => {
      const res = await fetch("/api/report-list");
      const data = await res.json();
      setReports(data.data || []);
      setLoading(false);
    };

    fetchReports();
  }, []);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const chapterMatch = chapterFilter
        ? report.chapter === chapterFilter
        : true;

      const keywordMatch = keyword.trim()
        ? `${report.name} ${report.contact} ${report.chapter} ${report.message}`
            .toLowerCase()
            .includes(keyword.toLowerCase())
        : true;

      return chapterMatch && keywordMatch;
    });
  }, [reports, chapterFilter, keyword]);

  const exportCSV = () => {
    const header = ["ID", "Name", "Contact", "Chapter", "Message", "Created At"];
    const rows = filteredReports.map((r) => [
      r.id,
      r.name,
      r.contact,
      r.chapter,
      r.message,
      r.created_at,
    ]);

    const csv = [header, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "issue-reports.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredReports);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
    XLSX.writeFile(workbook, "issue-reports.xlsx");
  };

  const logout = async () => {
    await fetch("/api/admin-logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <main className="min-h-screen bg-medical-bg px-4 py-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="medical-card p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-medical-navy">
                Dashboard รายงานปัญหา
              </h1>
              <p className="mt-2 text-medical-muted">
                ดูรายการแจ้งปัญหา กรองข้อมูล และส่งออกไฟล์ได้
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={exportCSV} className="medical-button-outline">
                Export CSV
              </button>
              <button onClick={exportExcel} className="medical-button-outline">
                Export Excel
              </button>
              <button onClick={logout} className="medical-button">
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="medical-card p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <select
              className="medical-input"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
            >
              <option value="">ทุกบท</option>
              {chapters.map((chapter) => (
                <option key={chapter.code} value={chapter.code}>
                  {chapter.code} - {chapter.title}
                </option>
              ))}
            </select>

            <input
              className="medical-input"
              placeholder="ค้นหาจากชื่อ ผู้ติดต่อ บท หรือข้อความ"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
        </div>

        <div className="medical-card overflow-hidden">
          {loading ? (
            <div className="p-6 text-medical-muted">กำลังโหลดข้อมูล...</div>
          ) : filteredReports.length === 0 ? (
            <div className="p-6 text-medical-muted">ไม่พบข้อมูล</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead className="bg-slate-50">
                  <tr className="text-left text-sm text-medical-navy">
                    <th className="px-4 py-3">ชื่อ</th>
                    <th className="px-4 py-3">ติดต่อ</th>
                    <th className="px-4 py-3">บท</th>
                    <th className="px-4 py-3">วันที่</th>
                    <th className="px-4 py-3">ดูรายละเอียด</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((report) => (
                    <tr key={report.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">{report.name}</td>
                      <td className="px-4 py-3">{report.contact}</td>
                      <td className="px-4 py-3">{report.chapter}</td>
                      <td className="px-4 py-3">
                        {new Date(report.created_at).toLocaleString("th-TH")}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          className="medical-button-outline"
                          onClick={() => setSelectedReport(report)}
                        >
                          เปิดดู
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selectedReport && (
        <div className="modal-backdrop" onClick={() => setSelectedReport(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-medical-navy">
                  รายละเอียดรายงาน
                </h2>
                <p className="mt-1 text-sm text-medical-muted">
                  ข้อมูลฉบับเต็มของรายการที่เลือก
                </p>
              </div>

              <button
                className="medical-button-outline"
                onClick={() => setSelectedReport(null)}
              >
                ปิด
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <div className="text-sm font-semibold text-medical-navy">ชื่อ</div>
                <div className="mt-1 text-medical-muted">{selectedReport.name}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-medical-navy">
                  ช่องทางติดต่อ
                </div>
                <div className="mt-1 text-medical-muted">
                  {selectedReport.contact}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-medical-navy">บท</div>
                <div className="mt-1 text-medical-muted">
                  {selectedReport.chapter}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-medical-navy">
                  รายละเอียด
                </div>
                <div className="mt-1 whitespace-pre-line text-medical-muted">
                  {selectedReport.message}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-medical-navy">วันที่</div>
                <div className="mt-1 text-medical-muted">
                  {new Date(selectedReport.created_at).toLocaleString("th-TH")}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}