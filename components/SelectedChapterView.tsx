type Chapter = {
  code: string;
  title: string;
  range: string;
  keywords: string[];
  summary: string;
  rules: string[];
  notes: string;
};

type Props = {
  chapter: Chapter | null;
};

export default function SelectedChapterView({ chapter }: Props) {
  if (!chapter) {
    return (
      <div className="card" style={{ padding: 24 }}>
        <div className="badge">พร้อมใช้งาน</div>
        <h1 className="section-title" style={{ marginTop: 16 }}>
          ระบบสรุปเกณฑ์ ICD-10
        </h1>
        <div className="grid-2" style={{ marginTop: 20 }}>
          <div className="soft-card" style={{ padding: 18 }}>
            <h3 style={{ marginTop: 0 }}>ความสำคัญ</h3>
            <p className="section-subtitle">
              ใช้เพื่อสรุปภาพรวมของหมวดโรคตาม ICD-10 ช่วยให้ค้นหาบทได้เร็วขึ้น
              และลดความสับสนเมื่อต้องอ้างอิงช่วงรหัสหรือ keyword ที่เกี่ยวข้อง
            </p>
          </div>

          <div className="soft-card" style={{ padding: 18 }}>
            <h3 style={{ marginTop: 0 }}>วัตถุประสงค์</h3>
            <p className="section-subtitle">
              เพื่อให้ผู้ใช้งานค้นหา chapter ที่ต้องการได้สะดวก
              และมีจุดรับแจ้งปัญหาสำหรับปรับปรุงข้อมูลในระบบต่อไป
            </p>
          </div>
        </div>

        <div id="report-section" style={{ marginTop: 24 }}>
          <a href="#issue-form" className="btn btn-primary">
            แจ้งปัญหา
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="card" style={{ padding: 24 }}>
      <div className="badge">{chapter.range}</div>
      <h1 className="section-title" style={{ marginTop: 16 }}>
        {chapter.title}
      </h1>

      <div className="stack">
        <div className="soft-card" style={{ padding: 18 }}>
          <strong>รหัสบท:</strong> {chapter.code}
          <br />
          <strong>ช่วงรหัส:</strong> {chapter.range}
        </div>

        <div className="soft-card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Keyword</h3>
          <p className="section-subtitle">{chapter.keywords.join(", ")}</p>
        </div>

        <div className="soft-card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Summary</h3>
          <p className="section-subtitle">
            {chapter.summary?.trim() || "เว้นช่องไว้สำหรับใส่เนื้อหาสรุปภายหลัง"}
          </p>
        </div>

        <div className="soft-card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Rules</h3>
          <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.8 }}>
            {chapter.rules.map((rule, index) => (
              <li key={index}>{rule}</li>
            ))}
          </ol>
        </div>

        <div className="soft-card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Notes</h3>
          <p className="section-subtitle">{chapter.notes}</p>
        </div>
      </div>
    </div>
  );
}