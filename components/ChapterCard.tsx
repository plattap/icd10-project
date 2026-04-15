import { Chapter } from "@/lib/types";

type Props = {
  chapter: Chapter;
};

export default function ChapterCard({ chapter }: Props) {
  return (
    <section className="chapter-card">
      <div className="flex flex-wrap gap-3">
        <span className="chapter-pill chapter-pill-accent">{chapter.code}</span>
        <span className="chapter-pill chapter-pill-outline">{chapter.range}</span>
      </div>

      <h2 className="mt-5 text-3xl font-extrabold text-[#1d2b36]">
        {chapter.title}
      </h2>

      <div className="mt-6">
        <h3 className="text-lg font-bold text-[#1d2b36]">Summary</h3>
        <p className="mt-3 whitespace-pre-line leading-8 text-[#6f6f6f]">
          {chapter.summary || "ยังไม่ได้เพิ่มสรุปเนื้อหาสำหรับบทนี้"}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-bold text-[#1d2b36]">Coding Rules</h3>
        <div className="mt-3 space-y-3">
          {chapter.rules.map((rule, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#ecebe7] bg-[#fafaf8] px-4 py-3 text-[#6f6f6f]"
            >
              {rule}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-bold text-[#1d2b36]">Notes</h3>
        <p className="mt-3 whitespace-pre-line leading-8 text-[#6f6f6f]">
          {chapter.notes}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {chapter.keywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-full bg-[#f6f6f3] px-4 py-2 text-sm font-medium text-[#495866]"
          >
            {keyword}
          </span>
        ))}
      </div>
    </section>
  );
}