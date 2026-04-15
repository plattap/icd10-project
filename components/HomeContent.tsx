"use client";

import { useState } from "react";
import { chapters } from "@/data/chapters";
import { Chapter } from "@/lib/types";
import SearchSidebar from "@/components/SearchSidebar";
import ChapterCard from "@/components/ChapterCard";
import IssueForm from "@/components/IssueForm";

export default function HomeContent() {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

  return (
    <div className="page-shell">
      <SearchSidebar
        chapters={chapters}
        onSelectChapter={(chapter) => setSelectedChapter(chapter)}
      />

      <main className="main-content">
        <section className="hero-card">
          <div>
            <p className="eyebrow">ICD-10 Summary Website</p>
            <h1>สรุปเกณฑ์ ICD-10 แบบค้นหาได้ทันที</h1>
            <p className="hero-text">
              เว็บไซต์นี้ออกแบบเพื่อใช้ค้นหาบท ICD-10 จากชื่อบท ช่วงรหัส
              keyword และรหัสโดยตรง เช่น A33, B11, I10
              โดยเนื้อหาของบทจะเด้งขึ้นหลังจากเลือกจากช่องค้นหา
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="section-headline">
            <h2>ความสำคัญ</h2>
            <p>
              ICD-10 เป็นเครื่องมือมาตรฐานที่ช่วยให้การบันทึก วินิจฉัย
              จัดหมวดหมู่โรค และสื่อสารข้อมูลสุขภาพเป็นระบบมากขึ้น
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="section-headline">
            <h2>วัตถุประสงค์</h2>
            <p>
              เพื่อให้ผู้ใช้งานค้นหาบท ICD-10 ได้เร็ว เห็นช่วงรหัสสำคัญ
              และต่อยอดไปสู่การสรุปกฎการลงรหัสในแต่ละบทได้ง่าย
            </p>
          </div>
        </section>

        <section className="chapter-grid-section">
          <div className="section-headline inline-row">
            <div>
              <h2>ผลลัพธ์การค้นหา</h2>
              <p>
                {selectedChapter
                  ? `กำลังแสดง ${selectedChapter.code} - ${selectedChapter.title}`
                  : "เลือกบทจากช่องค้นหาด้านซ้าย"}
              </p>
            </div>
          </div>

          {selectedChapter ? (
            <ChapterCard chapter={selectedChapter} />
          ) : (
            <div className="chapter-card text-center">
              <h2>ยังไม่ได้เลือกบท</h2>
              <p>
                พิมพ์ชื่อบท ช่วงรหัส keyword หรือรหัสโดยตรง เช่น A33, B11,
                I10 แล้วกดเลือกจากรายการด้านซ้าย
              </p>
            </div>
          )}
        </section>

        <IssueForm />
      </main>
    </div>
  );
}