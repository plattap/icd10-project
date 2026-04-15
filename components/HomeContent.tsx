'use client';

import { useMemo, useState } from 'react';
import { chapters } from '@/data/chapters';
import SearchSidebar from '@/components/SearchSidebar';
import ChapterCard from '@/components/ChapterCard';
import IssueForm from '@/components/IssueForm';

export default function HomeContent() {
  const [query, setQuery] = useState('');

  const filteredChapters = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return chapters;
    }

    return chapters.filter((chapter) => {
      const titleMatch = chapter.title.toLowerCase().includes(normalizedQuery);
      const codeMatch = chapter.code.toLowerCase().includes(normalizedQuery);
      const rangeMatch = chapter.range.toLowerCase().includes(normalizedQuery);
      const keywordMatch = chapter.keywords.some((keyword) =>
        keyword.toLowerCase().includes(normalizedQuery)
      );
      const notesMatch = chapter.notes.toLowerCase().includes(normalizedQuery);

      return titleMatch || codeMatch || rangeMatch || keywordMatch || notesMatch;
    });
  }, [query]);

  return (
    <div className="page-shell">
      <SearchSidebar query={query} onQueryChange={setQuery} />

      <main className="main-content">
        <section className="hero-card">
          <div>
            <p className="eyebrow">ICD-10 Summary Website</p>
            <h1>สรุปเกณฑ์ ICD-10 แบบค้นหาได้ทันที</h1>
            <p className="hero-text">
              เว็บไซต์นี้ออกแบบเพื่อใช้ทบทวนภาพรวมของแต่ละบทใน ICD-10 และช่วยให้ค้นหาชื่อบท ช่วงรหัส
              และ keyword ได้แบบ real-time
            </p>
          </div>
          <a href="#report-form" className="secondary-button">
            แจ้งปัญหา
          </a>
        </section>

        <section className="section-block">
          <div className="section-headline">
            <h2>ความสำคัญ</h2>
            <p>
              ICD-10 เป็นเครื่องมือมาตรฐานที่ช่วยให้การบันทึก วินิจฉัย จัดหมวดหมู่โรค และสื่อสารข้อมูลสุขภาพ
              เป็นระบบมากขึ้น
            </p>
          </div>
        </section>

        <section className="section-block">
          <div className="section-headline">
            <h2>วัตถุประสงค์</h2>
            <p>
              เพื่อให้ผู้ใช้งานค้นหาบท ICD-10 ได้เร็ว เห็นช่วงรหัสสำคัญ และต่อยอดไปสู่การสรุปกฎการลงรหัสในแต่ละบทได้ง่าย
            </p>
          </div>
        </section>

        <section className="chapter-grid-section">
          <div className="section-headline inline-row">
            <div>
              <h2>แต่ละบท ICD-10</h2>
              <p>ทั้งหมด {filteredChapters.length} บทที่ตรงกับการค้นหา</p>
            </div>
          </div>

          <div className="chapter-grid">
            {filteredChapters.map((chapter) => (
              <ChapterCard key={chapter.code} chapter={chapter} />
            ))}
          </div>
        </section>

        <IssueForm />
      </main>
    </div>
  );
}
