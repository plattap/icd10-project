type Chapter = {
  code: string;
  title: string;
  range: string;
  keywords: string[];
  summary: string;
  rules: string[];
  notes: string;
};

function normalize(input: string) {
  return input.replace(/\s+/g, "").replace("ฺ", "").toUpperCase();
}

function parseICDCode(value: string) {
  const cleaned = normalize(value);
  const match = cleaned.match(/^([A-Z])(\d{2})(?:\.\d+)?$/);
  if (!match) return null;

  return {
    letter: match[1],
    number: Number(match[2]),
  };
}

function parseRange(range: string) {
  const cleaned = normalize(range);
  const match = cleaned.match(/^([A-Z])(\d{2})-([A-Z])(\d{2})$/);
  if (!match) return null;

  return {
    startLetter: match[1],
    startNumber: Number(match[2]),
    endLetter: match[3],
    endNumber: Number(match[4]),
  };
}

function codeInRange(code: string, range: string) {
  const parsedCode = parseICDCode(code);
  const parsedRange = parseRange(range);

  if (!parsedCode || !parsedRange) return false;

  const cLetter = parsedCode.letter.charCodeAt(0);
  const sLetter = parsedRange.startLetter.charCodeAt(0);
  const eLetter = parsedRange.endLetter.charCodeAt(0);

  if (cLetter < sLetter || cLetter > eLetter) return false;

  if (parsedRange.startLetter === parsedRange.endLetter) {
    return (
      parsedCode.letter === parsedRange.startLetter &&
      parsedCode.number >= parsedRange.startNumber &&
      parsedCode.number <= parsedRange.endNumber
    );
  }

  if (parsedCode.letter === parsedRange.startLetter) {
    return parsedCode.number >= parsedRange.startNumber;
  }

  if (parsedCode.letter === parsedRange.endLetter) {
    return parsedCode.number <= parsedRange.endNumber;
  }

  return cLetter > sLetter && cLetter < eLetter;
}

export function searchChapters(chapters: Chapter[], query: string) {
  const q = normalize(query.trim());
  if (!q) return [];

  return chapters.filter((chapter) => {
    const haystack = [
      chapter.code,
      chapter.title,
      chapter.range,
      chapter.notes,
      chapter.summary,
      ...(chapter.keywords || []),
      ...(chapter.rules || []),
    ]
      .join(" ")
      .toUpperCase();

    return haystack.includes(q) || codeInRange(q, chapter.range);
  });
}