"use client";

import { useMemo, useState } from "react";
import { Chapter } from "@/lib/types";

type Props = {
  chapters: Chapter[];
  onSelectChapter: (chapter: Chapter) => void;
};

function parseRange(range: string) {
  const [start, end] = range.split("-");
  return { start, end };
}

function codeInRange(inputCode: string, range: string) {
  const cleaned = inputCode.trim().toUpperCase();
  const match = cleaned.match(/^([A-Z])(\d{2})/);
  if (!match) return false;

  const [, inputLetter, inputNumberStr] = match;
  const inputNumber = Number(inputNumberStr);

  const { start, end } = parseRange(range);
  const startMatch = start.match(/^([A-Z])(\d{2})/);
  const endMatch = end.match(/^([A-Z])(\d{2})/);

  if (!startMatch || !endMatch) return false;

  const [, startLetter, startNumberStr] = startMatch;
  const [, endLetter, endNumberStr] = endMatch;

  const startNumber = Number(startNumberStr);
  const endNumber = Number(endNumberStr);

  if (inputLetter < startLetter || inputLetter > endLetter) return false;

  if (startLetter === endLetter) {
    return (
      inputLetter === startLetter &&
      inputNumber >= startNumber &&
      inputNumber <= endNumber
    );
  }

  if (inputLetter === startLetter) return inputNumber >= startNumber;
  if (inputLetter === endLetter) return inputNumber <= endNumber;
  return inputLetter > startLetter && inputLetter < endLetter;
}

export default function SearchSidebar({ chapters, onSelectChapter }: Props) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return chapters
      .filter((chapter) => {
        const directCodeRangeMatch = codeInRange(q.toUpperCase(), chapter.range);

        return (
          chapter.title.toLowerCase().includes(q) ||
          chapter.code.toLowerCase().includes(q) ||
          chapter.range.toLowerCase().includes(q) ||
          chapter.notes.toLowerCase().includes(q) ||
          chapter.keywords.some((k) => k.toLowerCase().includes(q)) ||
          directCodeRangeMatch
        );
      })
      .slice(0, 8);
  }, [chapters, query]);

  return (
    <aside className="sidebar-box h-fit">
      <div className="rounded-2xl bg-[#fff8e8] px-4 py-2 text-sm font-bold text-[#b87400]">
        Search Panel
      </div>

      <h2 className="mt-4 text-2xl font-extrabold text-[#1d2b36]">
        ค้นหา ICD-10
      </h2>

      <p className="mt-2 text-sm leading-7 text-[#6f6f6f]">
        ค้นหาจากชื่อบท ช่วงรหัส keyword หรือรหัสตรง เช่น A33, B11, I10
      </p>

      <div className="relative mt-5">
        <input
          className="input-clean"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          placeholder="พิมพ์รหัสหรือคำค้น"
        />

        {showDropdown && query.trim() && (
          <div className="search-dropdown absolute left-0 right-0 z-20">
            {suggestions.length > 0 ? (
              suggestions.map((chapter) => (
                <button
                  key={chapter.code}
                  type="button"
                  className="search-option"
                  onClick={() => {
                    onSelectChapter(chapter);
                    setQuery(`${chapter.code} - ${chapter.title}`);
                    setShowDropdown(false);
                  }}
                >
                  <div className="text-sm font-bold text-[#1d2b36]">
                    {chapter.code} - {chapter.title}
                  </div>
                  <div className="mt-1 text-xs text-[#6f6f6f]">
                    {chapter.range}
                  </div>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-[#6f6f6f]">
                ไม่พบผลลัพธ์
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}