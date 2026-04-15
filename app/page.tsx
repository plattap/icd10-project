"use client";

import { useState } from "react";
import { chapters } from "@/data/chapters";
import { Chapter } from "@/lib/types";
import SearchSidebar from "@/components/SearchSidebar";
import ChapterCard from "@/components/ChapterCard";
import IssueForm from "@/components/IssueForm";

export default function HomePage() {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

  return (
    <main className="site-shell">
      <header className="topbar">
        <div className="container-main flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
              <span className="text-lg font-extrabold text-[#f5ab17]">I</span>
            </div>
            <div>
              <div className="text-xl font-extrabold text-[#1f1f1f]">
                ICD10 Project
              </div>
              <div className="text-sm text-[#6f6f6f]">
                Clinical Coding Summary
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a href="#report-form" className="ghost-button">
              แจ้งปัญหา
            </a>
            <a href="/dashboard" className="accent-button">
              Dashboard
            </a>
          </div>
        </div>
      </header>

      <div className="container-main py-8">
        <section className="hero-panel">
          <div>
            <div className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-[#b87400] shadow-sm">
              ICD-10 Smart Search
            </div>

            <h1 className="hero-title mt-5">
              ค้นหาหลักเกณฑ์การให้รหัส
              <br />
              ICD-10
            </h1>

            <p className="hero-desc">
              ระบบนี้ออกแบบมาเพื่อช่วยค้นหาหมวด ICD-10 จากชื่อบท ช่วงรหัส
              keyword และรหัสโดยตรง
              โดยเนื้อหาจะเด้งขึ้นหลังจากคุณเลือกผลลัพธ์จากช่องค้นหา
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="info-card">
                <h2 className="text-xl font-bold text-[#1d2b36]">ความสำคัญ</h2>
                <p className="section-text">
                  ช่วยให้ผู้ใช้งานค้นหาเกณฑ์การให้รหัสโรคได้ง่ายขึ้นจากการค้นหา
                  และลดเวลาการเปิดเอกสารหลายแหล่ง
                </p>
              </div>

              <div className="info-card">
                <h2 className="text-xl font-bold text-[#1d2b36]">วัตถุประสงค์</h2>
                <p className="section-text">
                  ใช้สรุปภาพรวมแต่ละบท ICD-10 ในรูปแบบที่อ่านง่าย
                  พร้อมรองรับการแจ้งปัญหาและติดตามผ่าน dashboard
                </p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-badge">ICD-10 Medical UI</div>

            <div
              className="hero-visual-box"
              style={{
                width: "300px",
                height: "170px",
                left: "40px",
                top: "60px",
              }}
            />

            <div
              className="hero-visual-box"
              style={{
                width: "150px",
                height: "110px",
                right: "48px",
                bottom: "64px",
              }}
            />

            <div
              className="hero-visual-box"
              style={{
                width: "120px",
                height: "80px",
                left: "90px",
                bottom: "54px",
              }}
            />

            <div className="absolute left-[70px] top-[92px] text-4xl font-extrabold leading-tight text-[#1f1f1f]">
              SMART
              <br />
              ICD-10
              <br />
              SEARCH
            </div>

            <div className="absolute right-[52px] top-[110px] text-7xl">🩺</div>
            <div className="absolute right-[120px] bottom-[48px] text-5xl">📋</div>
            <div className="absolute left-[56px] bottom-[42px] text-4xl">🧾</div>
          </div>
        </section>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
          <SearchSidebar
            chapters={chapters}
            onSelectChapter={(chapter) => setSelectedChapter(chapter)}
          />

          <section className="space-y-6">
            {selectedChapter ? (
              <ChapterCard chapter={selectedChapter} />
            ) : (
              <div className="chapter-card text-center">
                <h2 className="text-3xl font-bold text-[#1d2b36]">
                  เริ่มจากการค้นหา
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#6f6f6f]">
                  พิมพ์ชื่อบท ช่วงรหัส keyword หรือรหัสโดยตรง
                  ที่ช่องค้นหาด้านซ้าย แล้วกดเลือกจากรายการด้านล่าง
                  ระบบจะแสดงเนื้อหาของบทที่เกี่ยวข้องให้ทันที
                </p>
              </div>
            )}

            <IssueForm />
          </section>
        </div>
      </div>
    </main>
  );
}