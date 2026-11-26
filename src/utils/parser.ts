import { AgendaItem, EventCategory, Priority } from '../types';

export interface ParsedItemProposal {
  title: string;
  courseName: string;
  category: EventCategory;
  date: string;
  time?: string;
  weekNumber: number | null;
  description: string;
  weight?: string;
  location?: string;
  priority: Priority;
  confidence: number;
}

/**
 * Intelligent text/file content parser for syllabi, schedules, and study plans
 */
export function parsePlanningText(text: string, fileName: string): ParsedItemProposal[] {
  const proposals: ParsedItemProposal[] = [];
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  let currentCourse = 'Algemeen';
  const lowerName = fileName.toLowerCase();
  if (lowerName.includes('project') || lowerName.includes('mbo05')) currentCourse = 'Projectmanagement';
  else if (lowerName.includes('office') || lowerName.includes('word') || lowerName.includes('excel')) currentCourse = 'Office Tools';
  else if (lowerName.includes('nederlands') || lowerName.includes('communicatie')) currentCourse = 'Nederlands & Communicatie';
  else if (lowerName.includes('fran') || lowerName.includes('ofa')) currentCourse = 'Objectif français A2';
  else if (lowerName.includes('bedrijf') || lowerName.includes('recht') || lowerName.includes('jurid')) currentCourse = 'Bedrijfsmanagement & Juridische aspecten';

  const dateRegex = /(\d{1,2})[\/\.-](\d{1,2})(?:[\/\.-](\d{2,4}))?/;
  const weekRegex = /(?:lesweek|week|lw|semaine)\s*(\d{1,2})/i;
  const timeRegex = /(\d{1,2}:\d{2})/;
  const weightRegex = /(\d{1,3}\s*%(?:\s*\(indien[^\)]+\))?|\d{1,2}\/\d{2,3}|\/\d{1,2})/;

  // Approximate 2026 week start dates:
  // week 1 = 2026-09-21, week 2 = 2026-09-28, etc.
  const weekToDate = (w: number): string => {
    if (w <= 0) return '2026-11-02';
    if (w > 12) return '2027-01-15';
    // Week 1 is Sept 21 2026
    const base = new Date(2026, 8, 21); // Month 8 is Sep (0-indexed)
    base.setDate(base.getDate() + (w - 1) * 7);
    const y = base.getFullYear();
    const m = String(base.getMonth() + 1).padStart(2, '0');
    const d = String(base.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lowerLine = line.toLowerCase();

    // Check course change in text
    if (lowerLine.includes('projectmanagement')) currentCourse = 'Projectmanagement';
    else if (lowerLine.includes('office tools')) currentCourse = 'Office Tools';
    else if (lowerLine.includes('nederlands') || lowerLine.includes('schrijfvaardigheid')) currentCourse = 'Nederlands & Communicatie';
    else if (lowerLine.includes('objectif français') || lowerLine.includes('français')) currentCourse = 'Objectif français A2';
    else if (lowerLine.includes('bedrijfsmanagement') || lowerLine.includes('juridische aspecten')) currentCourse = 'Bedrijfsmanagement & Juridische aspecten';

    // Check if line indicates an event
    const isDeadline = lowerLine.includes('deadline') || lowerLine.includes('indienen') || lowerLine.includes('inleveren') || lowerLine.includes('uiterlijk');
    const isExam = lowerLine.includes('examen') || lowerLine.includes('proefexamen') || lowerLine.includes('test oral') || lowerLine.includes('test écrit');
    const isTestPE = lowerLine.includes('toets') || lowerLine.includes('pe') || lowerLine.includes('klaviertest') || lowerLine.includes('presentatie');
    const isHomework = lowerLine.includes('to do') || lowerLine.includes('huiswerk') || lowerLine.includes('voorbereiden') || lowerLine.includes('studeren');
    const isBriefing = lowerLine.includes('briefing') || lowerLine.includes('toelichting');

    if (isDeadline || isExam || isTestPE || isHomework || isBriefing || weekRegex.test(line)) {
      let category: EventCategory = 'lecture';
      let priority: Priority = 'medium';

      if (isDeadline) {
        category = 'deadline';
        priority = 'critical';
      } else if (isExam) {
        category = 'exam';
        priority = 'critical';
      } else if (isTestPE) {
        category = 'test_pe';
        priority = 'high';
      } else if (isHomework) {
        category = 'homework';
        priority = 'medium';
      } else if (isBriefing) {
        category = 'briefing';
        priority = 'medium';
      }

      // Extract week
      const wMatch = line.match(weekRegex);
      const weekNum = wMatch ? parseInt(wMatch[1], 10) : null;

      // Extract date
      let date = '2026-11-13';
      const dMatch = line.match(dateRegex);
      if (dMatch) {
        const day = dMatch[1].padStart(2, '0');
        const month = dMatch[2].padStart(2, '0');
        let year = dMatch[3] ? (dMatch[3].length === 2 ? `20${dMatch[3]}` : dMatch[3]) : '2026';
        if (month === '01' || month === '02') year = '2027';
        date = `${year}-${month}-${day}`;
      } else if (weekNum) {
        date = weekToDate(weekNum);
      }

      // Extract time
      const tMatch = line.match(timeRegex);
      const time = tMatch ? tMatch[1] : (isDeadline ? '23:59' : undefined);

      // Extract weight
      const weightMatch = line.match(weightRegex);
      const weight = weightMatch ? weightMatch[1] : undefined;

      // Clean title
      let title = line
        .replace(weekRegex, '')
        .replace(dateRegex, '')
        .replace(timeRegex, '')
        .replace(/^[-*|•\d\.\s]+/, '')
        .trim();

      if (title.length < 4 && i + 1 < lines.length) {
        title = lines[i + 1];
      }

      proposals.push({
        title: title || 'Gepland onderdeel',
        courseName: currentCourse,
        category,
        date,
        time,
        weekNumber: weekNum,
        description: `Gedetecteerd uit bestand ${fileName}: "${line}"`,
        weight,
        priority,
        confidence: isDeadline || isExam ? 0.95 : 0.85
      });
    }
  }

  // If text was very concise or table format, produce at least structured items
  if (proposals.length === 0 && lines.length > 0) {
    proposals.push({
      title: lines[0].slice(0, 50),
      courseName: currentCourse,
      category: 'lecture',
      date: '2026-11-13',
      weekNumber: 7,
      description: `Inhoud uit ${fileName}: ${lines.slice(0, 3).join(' ')}`,
      priority: 'medium',
      confidence: 0.7
    });
  }

  return proposals;
}
