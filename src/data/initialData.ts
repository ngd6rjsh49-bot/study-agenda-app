import { Course, AgendaItem, AcademicWeek } from '../types';

export const ACADEMIC_WEEKS: AcademicWeek[] = [
  { weekNumber: 1, name: 'Lesweek 1', startDate: '2026-09-21', endDate: '2026-09-27' },
  { weekNumber: 2, name: 'Lesweek 2', startDate: '2026-09-28', endDate: '2026-10-04' },
  { weekNumber: 3, name: 'Lesweek 3', startDate: '2026-10-05', endDate: '2026-10-11' },
  { weekNumber: 4, name: 'Lesweek 4', startDate: '2026-10-12', endDate: '2026-10-18' },
  { weekNumber: 5, name: 'Lesweek 5', startDate: '2026-10-19', endDate: '2026-10-25' },
  { weekNumber: 6, name: 'Lesweek 6', startDate: '2026-10-26', endDate: '2026-11-01' },
  { weekNumber: 0, name: 'Herfstvakantie', startDate: '2026-11-02', endDate: '2026-11-08', isHoliday: true, holidayName: 'Herfstvakantie / Allerheiligen' },
  { weekNumber: 7, name: 'Lesweek 7', startDate: '2026-11-09', endDate: '2026-11-15' },
  { weekNumber: 8, name: 'Lesweek 8', startDate: '2026-11-16', endDate: '2026-11-22' },
  { weekNumber: 9, name: 'Lesweek 9', startDate: '2026-11-23', endDate: '2026-11-29' },
  { weekNumber: 10, name: 'Lesweek 10', startDate: '2026-11-30', endDate: '2026-12-06' },
  { weekNumber: 11, name: 'Lesweek 11', startDate: '2026-12-07', endDate: '2026-12-13' },
  { weekNumber: 12, name: 'Lesweek 12 (Buffer)', startDate: '2026-12-14', endDate: '2026-12-20' },
  { weekNumber: 98, name: 'Kerstvakantie', startDate: '2026-12-21', endDate: '2027-01-03', isHoliday: true, holidayName: 'Kerstvakantie' },
  { weekNumber: 99, name: 'Examenperiode Januari', startDate: '2027-01-04', endDate: '2027-01-29', isHoliday: false, holidayName: 'Examenperiode' }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'projectmanagement',
    code: 'MBO05e',
    name: 'Projectmanagement',
    shortName: 'PM',
    description: 'Projectfasering, planning, teamwork (Belbin), financiering, communicatie en projectmethoden.',
    color: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-200 dark:border-emerald-800',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
      hex: '#059669',
      gradient: 'from-emerald-500 to-teal-600'
    },
    evaluationScheme: [
      {
        activity: 'Proefexamen (PE)',
        type: 'Permanente evaluatie - Kennistoets',
        weight: '20% (indien positief effect op eindtotaal)',
        timing: 'Lesweek 7 (Briefing week 1 & 6)',
        location: '@campus',
        aids: 'Geen',
        evaluator: 'Lector'
      },
      {
        activity: 'Eindexamen Projectmanagement',
        type: 'Schriftelijk examen - Kennistoets',
        weight: '80% of 100% (afhankelijk van score proefexamen)',
        timing: 'Examenperiode Januari (Briefing week 1 & 10/11)',
        location: '@campus',
        aids: 'Geen',
        evaluator: 'Lector'
      }
    ]
  },
  {
    id: 'officetools',
    code: 'OFF01',
    name: 'Office Tools',
    shortName: 'Office',
    description: 'Word, PowerPoint, Excel, OneNote & Teams, inclusief klaviertoetsen en opdrachten.',
    color: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
      text: 'text-indigo-700 dark:text-indigo-300',
      border: 'border-indigo-200 dark:border-indigo-800',
      badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-300',
      hex: '#4f46e5',
      gradient: 'from-indigo-500 to-blue-600'
    },
    evaluationScheme: [
      {
        activity: 'Bedrijfsbrochure Word (PE)',
        type: 'In te leveren product (groepswerk of individueel)',
        weight: '15/100 (Deel 1: LW8, Deel 2: LW12)',
        timing: 'Briefing LW2 | Deadline LW8 (22/11) & LW12 (18/12 23:59)',
        location: 'Eigen keuze',
        aids: 'Eigen computer',
        evaluator: 'Lector'
      },
      {
        activity: 'Voorbereidingen Word (PE)',
        type: 'Punt bij indienen voorbereidingen (individueel)',
        weight: '5/100',
        timing: 'Wekelijks (Briefing LW1)',
        location: 'Eigen keuze',
        aids: 'Eigen computer',
        evaluator: 'Lector'
      },
      {
        activity: 'Opdracht PowerPoint (PE)',
        type: 'In te leveren product (individueel)',
        weight: '10/100',
        timing: 'Briefing LW1 | Deadline LW6 (30/10 23:59)',
        location: 'Eigen keuze',
        aids: 'Eigen computer',
        evaluator: 'Lector'
      },
      {
        activity: 'Praktijkexamen Office Tools',
        type: 'Schriftelijk / Praktijkexamen (individueel)',
        weight: '70/100',
        timing: 'Examenperiode Januari',
        location: 'Op de campus',
        aids: 'Eigen computer',
        evaluator: 'Lector'
      }
    ]
  },
  {
    id: 'nederlands',
    code: 'NED01',
    name: 'Nederlands & Communicatie',
    shortName: 'Ned',
    description: 'Schrijfvaardigheid, grammatica & spelling, presenteren met impact en informatievaardigheden.',
    color: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      text: 'text-amber-800 dark:text-amber-300',
      border: 'border-amber-200 dark:border-amber-800',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
      hex: '#d97706',
      gradient: 'from-amber-500 to-orange-600'
    },
    evaluationScheme: [
      {
        activity: 'Kennistoets Presenteren (PE)',
        type: 'Toets (individueel)',
        weight: '5 pt (/100)',
        timing: 'Lesweek 4 (in de les)',
        location: 'In de les',
        aids: 'Geen',
        evaluator: 'Docent'
      },
      {
        activity: 'Presentatie met impact + observatieverslag (PE)',
        type: 'Mondelinge presentatie + verslag (per 2 + individueel)',
        weight: '5 pt (/100)',
        timing: 'Lesweek 6 & Lesweek 10',
        location: 'In de les',
        aids: 'Eigen voorbereiding',
        evaluator: 'Docent'
      },
      {
        activity: 'Kennistoets Grammatica (PE)',
        type: 'Toets (individueel)',
        weight: '10 pt (/100)',
        timing: 'Lesweek 7',
        location: 'In de les',
        aids: 'Geen',
        evaluator: 'Docent'
      },
      {
        activity: 'Kennis- en vaardigheidstoets Spelling (PE)',
        type: 'Toets (individueel)',
        weight: '5 pt (/100)',
        timing: 'Lesweek 7',
        location: 'In de les',
        aids: 'Geen',
        evaluator: 'Docent'
      },
      {
        activity: 'Kennis- en vaardigheidstoets Schrijfvaardigheid (PE)',
        type: 'Toets + tekst (individueel)',
        weight: '20 pt (/100)',
        timing: 'Lesweek 11 (Briefing LW1 & Zoekopdracht LW10)',
        location: 'In de les',
        aids: 'Eigen voorbereiding',
        evaluator: 'Docent'
      },
      {
        activity: 'Examen Januari Nederlands',
        type: 'Toets: Grammatica (/5), Leesvaardigheid (/5), Schrijfvaardigheid (/15), Informatievaardigheden (/20)',
        weight: '45 pt (/100)',
        timing: 'Examenperiode Januari',
        location: 'Op de campus',
        aids: 'Geen',
        evaluator: 'Docent'
      }
    ]
  },
  {
    id: 'francais',
    code: 'OFA2-2627',
    name: 'Objectif français A2',
    shortName: 'Frans',
    description: 'Zakelijk Frans: telefoneren, e-mailen, verplaatsingen, reserveren, basislexicon en grammatica.',
    color: {
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      text: 'text-rose-700 dark:text-rose-300',
      border: 'border-rose-200 dark:border-rose-800',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300',
      hex: '#e11d48',
      gradient: 'from-rose-500 to-pink-600'
    },
    evaluationScheme: [
      {
        activity: 'Entretien téléphonique (Test oral)',
        type: 'Mondelinge test individueel',
        weight: '10%',
        timing: 'Semaine 6 (27/10)',
        location: 'À la maison, à l\'aide de Teams',
        aids: 'Geen',
        evaluator: 'Lector Frans'
      },
      {
        activity: 'Test écrit: dico de base (1)',
        type: 'Schriftelijke woordenschattoets',
        weight: '10%',
        timing: 'Semaine 7 (10/11)',
        location: 'Au campus',
        aids: 'Geen',
        evaluator: 'Lector Frans'
      },
      {
        activity: 'Test écrit: dico de base (2)',
        type: 'Schriftelijke woordenschattoets',
        weight: '10%',
        timing: 'Semaine 10 (01/12)',
        location: 'Au campus',
        aids: 'Geen',
        evaluator: 'Lector Frans'
      },
      {
        activity: 'Test écrit: grammaire',
        type: 'Schriftelijke grammaticatoets',
        weight: '20%',
        timing: 'Semaine 11 (08/12)',
        location: 'Au campus',
        aids: 'Geen',
        evaluator: 'Lector Frans'
      },
      {
        activity: 'Examen oral',
        type: 'Mondeling eindexamen',
        weight: '50%',
        timing: 'Au mois de janvier',
        location: 'Au campus',
        aids: 'Geen',
        evaluator: 'Lector Frans'
      }
    ]
  },
  {
    id: 'bedrijfsmanagement',
    code: 'MBO04e-2627',
    name: 'Bedrijfsmanagement & Juridische aspecten',
    shortName: 'Bedrijf & Recht',
    description: 'Juridische structuren, contracten, organisaties, strategie, besluitvorming, structuren en leidinggeven.',
    color: {
      bg: 'bg-sky-50 dark:bg-sky-950/40',
      text: 'text-sky-700 dark:text-sky-300',
      border: 'border-sky-200 dark:border-sky-800',
      badge: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-300',
      hex: '#0284c7',
      gradient: 'from-sky-500 to-cyan-600'
    },
    evaluationScheme: [
      {
        activity: 'Examen Bedrijfsmanagement & Juridische Aspecten',
        type: 'Schriftelijk examen theorie & casussen',
        weight: '100%',
        timing: 'Examenperiode Januari (Briefing LW12)',
        location: '@campus',
        aids: 'Wetboek / Documenten volgens richtlijnen',
        evaluator: 'Lectoren'
      }
    ]
  }
];

export const INITIAL_AGENDA_ITEMS: AgendaItem[] = [
  // ==========================================
  // LESWEEK 1: 21/09 - 27/09/2026
  // ==========================================
  {
    id: 'pm-w1-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Introductie OPO, H1 Het project & H2 Mensen en projecten',
    category: 'lecture',
    date: '2026-09-21',
    time: '2u + 1u',
    weekNumber: 1,
    description: 'Start van het opleidingsonderdeel. Bespreking doelstellingen, lesaanpak en opbouw van een project.',
    priority: 'medium',
    completed: true,
    tags: ['Theorie', 'H1', 'H2']
  },
  {
    id: 'pm-w1-hw',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'TO DO na les: Leerpad soft skills Communicatie doorlopen',
    category: 'homework',
    date: '2026-09-25',
    weekNumber: 1,
    description: 'Verplichte zelfstudie via het online leerpad Communicatie ter voorbereiding op teamwork.',
    priority: 'medium',
    completed: true,
    tags: ['Zelfstudie', 'Communicatie']
  },
  {
    id: 'off-w1-onenote',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'OneNote en MS Teams (2u) + PowerPoint 1 (1u)',
    category: 'lecture',
    date: '2026-09-21',
    time: '3u totaal',
    weekNumber: 1,
    description: 'Lesrooster: 1POM & ICM (21/sep & 24/sep), 1EPM A/B/C (24/sep & 21/sep), 1EPM D/E/F (25/sep & 21/sep).',
    priority: 'medium',
    completed: true,
    group: 'Alle groepen'
  },
  {
    id: 'off-w1-briefing',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Briefing klaviertest & Briefing PowerPoint opdracht',
    category: 'briefing',
    date: '2026-09-24',
    weekNumber: 1,
    description: 'Toelichting evaluatievoorwaarden van de blindtypetest en de te maken PPT presentatie (10%).',
    priority: 'high',
    completed: true
  },
  {
    id: 'ned-w1-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Introductie: lesaanpak, leermodules Toledo & screening',
    category: 'lecture',
    date: '2026-09-22',
    time: '3u',
    weekNumber: 1,
    description: 'Screening spelling en grammatica in de les. Uitleg werkwijze permanente evaluaties.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'ned-w1-hw1',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Huiswerk: Grammatica les 1 voorbereiden & Spelling oefenen',
    category: 'homework',
    date: '2026-09-26',
    weekNumber: 1,
    description: 'Online modules doornemen op Toledo en oefeningen maken.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'fra-w1-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Briefing + (Se) renseigner (1): entrer en contact & présenter qqn',
    category: 'lecture',
    date: '2026-09-22',
    weekNumber: 1,
    description: 'Prise de contact, présentation du cours, premier chapitre de communication professionnelle.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'bm-w1-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Juridische aspecten: Deel 1 (Inleiding rechtssysteem & grondbeginselen)',
    category: 'lecture',
    date: '2026-09-21',
    weekNumber: 1,
    description: 'Eerste college juridische aspecten van ondernemingen.',
    priority: 'medium',
    completed: true
  },

  // ==========================================
  // LESWEEK 2: 28/09 - 04/10/2026
  // ==========================================
  {
    id: 'pm-w2-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Communicatie, Teamwork met Belbin & H3 Het project van begin tot einde',
    category: 'lecture',
    date: '2026-09-28',
    time: '2u + 1u',
    weekNumber: 2,
    description: 'Belbin teamrollen analyse, effectief communiceren binnen projectteams, fasering.',
    priority: 'medium',
    completed: true,
    tags: ['Belbin', 'Teamwork']
  },
  {
    id: 'pm-w2-hw',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'TO DO na les: Start vaktechnische woordenlijst projectmanagement',
    category: 'homework',
    date: '2026-10-02',
    weekNumber: 2,
    description: 'Bijhouden van vaktermen (milestone, deliverables, WBS, Gantt, enz.).',
    priority: 'low',
    completed: true
  },
  {
    id: 'off-w2-word1',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Word 1 (2u) + PowerPoint 2 (1u) & Briefing Word opdracht',
    category: 'lecture',
    date: '2026-09-28',
    weekNumber: 2,
    description: 'Start geavanceerde tekstopmaak en stijlen. Briefing van de grote bedrijfsbrochure opdracht (15%).',
    priority: 'high',
    completed: true
  },
  {
    id: 'ned-w2-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Schrijfvaardigheid H2/H3 (2u) + Grammatica LES 1: Woordleer (1u)',
    category: 'lecture',
    date: '2026-09-29',
    weekNumber: 2,
    description: 'Schaaf je schrijfstijl bij: beknopt en helder formuleren, woordsoorten.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'ned-w2-hw',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Huiswerk: Grammatica les 2 voorbereiden, spelling & module presenteren',
    category: 'homework',
    date: '2026-10-03',
    weekNumber: 2,
    description: 'Zelfstandig de theorie presenteren doornemen op Toledo.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'fra-w2-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Se renseigner (2): le courriel + La conjugaison (temps simples & composés)',
    category: 'lecture',
    date: '2026-09-29',
    weekNumber: 2,
    description: 'Formules de politesse professionnelles par e-mail, conjugaison passée et présente.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'bm-w2-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Juridische aspecten: Deel 2 (Verbintenissen- en contractenrecht)',
    category: 'lecture',
    date: '2026-09-28',
    weekNumber: 2,
    description: 'Totstandkoming en geldigheid van contracten in het handelsverkeer.',
    priority: 'medium',
    completed: true
  },

  // ==========================================
  // LESWEEK 3: 05/10 - 11/10/2026
  // ==========================================
  {
    id: 'pm-w3-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'H4 Planning & Studieplanning opstellen',
    category: 'lecture',
    date: '2026-10-05',
    time: '2u + 1u',
    weekNumber: 3,
    description: 'Methodes voor tijdbeheer, kritieke pad en werkverdeling.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'pm-w3-hw',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'TO DO na les: Weekplanning studies t.e.m. herfstvakantie indienen/opstellen',
    category: 'homework',
    date: '2026-10-09',
    weekNumber: 3,
    description: 'Persoonlijke planning voor alle vakken tot aan de herfstvakantie.',
    priority: 'high',
    completed: true
  },
  {
    id: 'off-w3-klaviertest1',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Klaviertest (poging 1) + Word 2 & PowerPoint 3',
    category: 'test_pe',
    date: '2026-10-05',
    weekNumber: 3,
    description: 'Eerste officiële kans voor de blindtypetoets in de les!',
    priority: 'high',
    completed: true,
    location: 'In de les'
  },
  {
    id: 'off-w3-deadline-duo',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'DEADLINE: Inschrijven duo\'s Word opdracht',
    category: 'deadline',
    date: '2026-10-05',
    time: '23:59',
    weekNumber: 3,
    description: 'Laatste moment om op Toledo je duo vast te leggen voor de bedrijfsbrochure.',
    priority: 'critical',
    completed: true
  },
  {
    id: 'ned-w3-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Schrijfvaardigheid H4, 5, 6 (2u) + Grammatica LES 2: Zinsleer (1u)',
    category: 'lecture',
    date: '2026-10-06',
    weekNumber: 3,
    description: 'Alineabouw, signaalwoorden en correcte zinsconstructies.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'fra-w3-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Se renseigner (2): le courriel suite + L\'interrogation',
    category: 'lecture',
    date: '2026-10-06',
    weekNumber: 3,
    description: 'Structure des questions formelles en contexte d\'affaires.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'bm-w3-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Juridische aspecten: Vervolg Deel 2',
    category: 'lecture',
    date: '2026-10-05',
    weekNumber: 3,
    description: 'Contractuele aansprakelijkheid en wanprestatie.',
    priority: 'medium',
    completed: true
  },

  // ==========================================
  // LESWEEK 4: 12/10 - 18/10/2026
  // ==========================================
  {
    id: 'pm-w4-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'H4 Planning (vervolg) & H6 Plan van aanpak (PvA)',
    category: 'lecture',
    date: '2026-10-12',
    weekNumber: 4,
    description: 'Uitwerken van een SMART projectdoelstelling en plan van aanpak.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'off-w4-lec',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Word 3 (2u) + PowerPoint 4 (1u)',
    category: 'lecture',
    date: '2026-10-12',
    weekNumber: 4,
    description: 'Secties, kopteksten, inhoudsopgaven in Word; animaties & overgangen in PPT.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'ned-w4-pe-presenteren',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'TOETS: Kennistoets Presenteren (PE) & Keuze onderwerp',
    category: 'test_pe',
    date: '2026-10-13',
    time: 'In de les (2u)',
    weekNumber: 4,
    description: 'Kennistoets over theorie van presenteren met impact. Gewicht: 5 pt op 100. Geen hulpmiddelen.',
    weight: '5/100',
    location: 'In de les',
    priority: 'critical',
    completed: true
  },
  {
    id: 'ned-w4-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Schrijfvaardigheid H8 + Grammatica LES 3: Zinsleer',
    category: 'lecture',
    date: '2026-10-13',
    weekNumber: 4,
    description: 'Huiswerk: Grammatica les 4 voorbereiden en alles herhalen voor de toets.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'fra-w4-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Se renseigner (3): le téléphone + Emploi des auxiliaires (être/avoir)',
    category: 'lecture',
    date: '2026-10-13',
    weekNumber: 4,
    description: 'Vocabulaire téléphonique, prise de rendez-vous.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'bm-w4-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Juridische aspecten: Slot Deel 2 + Start Deel 3 (Ondernemingsvormen)',
    category: 'lecture',
    date: '2026-10-12',
    weekNumber: 4,
    description: 'Eenmanszaak vs. vennootschappen (BV, NV).',
    priority: 'medium',
    completed: true
  },

  // ==========================================
  // LESWEEK 5: 19/10 - 25/10/2026
  // ==========================================
  {
    id: 'pm-w5-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Projectfinanciën: budgetteren en kostenbeheersing',
    category: 'lecture',
    date: '2026-10-19',
    weekNumber: 5,
    description: 'Kostenposten berekenen, cashflow en nacalculatie. TO DO: Woordenlijst updaten.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'off-w5-lec',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Word 4 (2u) + PowerPoint 5 (1u)',
    category: 'lecture',
    date: '2026-10-19',
    weekNumber: 5,
    description: 'Tabellen, afbeeldingen uitlijnen en afronding PPT opdracht.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'ned-w5-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Bezoek leerhub + Informatievaardigheden: Inleiding (2u) & Grammatica 4 (1u)',
    category: 'lecture',
    date: '2026-10-20',
    weekNumber: 5,
    description: 'Rondleiding en databanken raadplegen in de bibliotheek/leerhub.',
    priority: 'medium',
    completed: true
  },
  {
    id: 'ned-w5-hw',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Huiswerk: Presentatie voorbereiden & inoefenen voor fase 1',
    category: 'homework',
    date: '2026-10-24',
    weekNumber: 5,
    description: 'Dia\'s klaarzetten en spreekoefeningen doen.',
    priority: 'high',
    completed: true
  },
  {
    id: 'fra-w5-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Se renseigner (3): le téléphone suite + La voix passive',
    category: 'lecture',
    date: '2026-10-20',
    weekNumber: 5,
    description: 'Dernière préparation avant le test oral téléphonique de la semaine prochaine.',
    priority: 'high',
    completed: true
  },
  {
    id: 'bm-w5-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Bedrijfsmanagement: Thema 1 (Organisaties en managers) + Juridisch Deel 3',
    category: 'lecture',
    date: '2026-10-19',
    weekNumber: 5,
    description: 'Start van het deelmanagement: rol van managers, organisatietheorie.',
    priority: 'medium',
    completed: true
  },

  // ==========================================
  // LESWEEK 6: 26/10 - 01/11/2026 (KRITISCHE WEEK VÓÓR VAKANTIE)
  // ==========================================
  {
    id: 'pm-w6-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Projectcommunicatie + Hoe studeren voor het proefexamen?',
    category: 'lecture',
    date: '2026-10-26',
    weekNumber: 6,
    description: 'Communicatieplannen opstellen. Briefing over de inhoud en vraagstelling van het proefexamen in week 7.',
    priority: 'high',
    completed: true
  },
  {
    id: 'pm-w6-hw',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'TO DO: Studeren voor Proefexamen (H1 t.e.m. H6)',
    category: 'homework',
    date: '2026-10-31',
    weekNumber: 6,
    description: 'Intensief theorie en begrippen instuderen.',
    priority: 'high',
    completed: true
  },
  {
    id: 'off-w6-proefexamen-word',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Proefexamen Word in de les + Start Excel 1 (1/2)',
    category: 'test_pe',
    date: '2026-10-26',
    weekNumber: 6,
    description: 'Proefexamen ter voorbereiding op het eindexamen. Eerste kennismaking met formules in Excel.',
    priority: 'high',
    completed: true
  },
  {
    id: 'off-w6-deadline-ppt',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'DEADLINE: Indienen Opdracht PowerPoint',
    category: 'deadline',
    date: '2026-10-30',
    time: '23:59',
    weekNumber: 6,
    description: 'Definitieve inlevering van de PowerPoint presentatie via Toledo. Telt mee voor 10/100.',
    weight: '10/100',
    priority: 'critical',
    completed: true
  },
  {
    id: 'ned-w6-presentaties1',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'EVALUATIE: Presentaties (PE) fase 1',
    category: 'test_pe',
    date: '2026-10-27',
    weekNumber: 6,
    description: 'Mondelinge presentatie voor medestudenten en docent.',
    priority: 'critical',
    completed: true
  },
  {
    id: 'ned-w6-deadline-verslag',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'DEADLINE: Observatie- en zelfevaluatieverslag presenteren (PE)',
    category: 'deadline',
    date: '2026-10-30',
    time: '23:59',
    weekNumber: 6,
    description: 'Schriftelijke reflectie en observatie van medestudenten indienen via Toledo.',
    weight: '5/100 (samen met presentatie)',
    priority: 'critical',
    completed: true
  },
  {
    id: 'fra-w6-test-oral',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'TEST ORAL: Entretien téléphonique (10%)',
    category: 'exam',
    date: '2026-10-27',
    time: 'Op afspraak via Teams',
    weekNumber: 6,
    description: 'Evaluatiegesprek via MS Teams vanaf thuis. Telt mee voor 10% van het eindcijfer!',
    weight: '10%',
    location: 'À la maison (MS Teams)',
    priority: 'critical',
    completed: true
  },
  {
    id: 'bm-w6-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Thema 2 (Organisatie-omgeving) + Juridisch Slot Deel 3 & Deel 4',
    category: 'lecture',
    date: '2026-10-26',
    weekNumber: 6,
    description: 'DESTEP-analyse, belanghebbenden (stakeholders) en afronding vennootschapsrecht.',
    priority: 'medium',
    completed: true
  },

  // ==========================================
  // HERFSTVAKANTIE: 02/11 - 08/11/2026
  // ==========================================
  {
    id: 'hol-autumn',
    courseId: 'projectmanagement',
    courseName: 'Academische Kalender',
    title: 'Herfstvakantie / Allerheiligen',
    category: 'holiday',
    date: '2026-11-02',
    endDate: '2026-11-08',
    weekNumber: null,
    description: 'Geen reguliere lessen. Tijd om proefexamens en toetsen van week 7 voor te bereiden.',
    priority: 'low',
    completed: false
  },
  {
    id: 'pm-hol-studeren',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'STUDEREN: Proefexamen Projectmanagement (volgende week!)',
    category: 'homework',
    date: '2026-11-05',
    weekNumber: null,
    description: 'Volgende week maandag/dinsdag vindt het proefexamen plaats (20%).',
    priority: 'high',
    completed: false
  },
  {
    id: 'ned-hol-studeren',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'STUDEREN: Toets Grammatica & Toets Spelling (LW7)',
    category: 'homework',
    date: '2026-11-06',
    weekNumber: null,
    description: 'Grammatica (10 pt) en spelling (5 pt) instuderen voor de dubbele toets.',
    priority: 'high',
    completed: false
  },

  // ==========================================
  // LESWEEK 7: 09/11 - 15/11/2026 (ZWARE TOETSWEEK)
  // ==========================================
  {
    id: 'pm-w7-proefexamen',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'PROEFEXAMEN (1u): Permanente Evaluatie Projectmanagement (20%)',
    category: 'exam',
    date: '2026-11-09',
    time: '1u tijdens les',
    weekNumber: 7,
    description: 'Schriftelijke kennistoets op campus. Telt voor 20% mee indien de score je eindtotaal verhoogt!',
    weight: '20% (bonus PE)',
    location: '@campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'pm-w7-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Design thinking en andere moderne projectmethoden (Agile, Scrum)',
    category: 'lecture',
    date: '2026-11-09',
    weekNumber: 7,
    description: 'TO DO na les: Presentatie projectmethode afwerken en inoefenen.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'ned-w7-toetsen',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'DUBBELE TOETS: Toets Grammatica (10 pt) & Toets Spelling (5 pt) (PE)',
    category: 'exam',
    date: '2026-11-10',
    time: '1u in de les',
    weekNumber: 7,
    description: 'Individuele schriftelijke toets zonder hulpmiddelen. Totaal 15 punten op permanente evaluatie.',
    weight: '15/100 (Grammatica 10 + Spelling 5)',
    location: 'In de les',
    priority: 'critical',
    completed: false
  },
  {
    id: 'ned-w7-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Informatievaardigheden: Les 1 (2u)',
    category: 'lecture',
    date: '2026-11-10',
    weekNumber: 7,
    description: 'Zoekstrategieën, bronnen evalueren, APA-referenties. Huiswerk: Boek lezen & theorie studeren.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'fra-w7-test-dico1',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'TEST ÉCRIT: Dico de base (1) (10%)',
    category: 'exam',
    date: '2026-11-10',
    weekNumber: 7,
    description: 'Vocabulaire de base du cours. Écrit au campus. Valeur: 10%.',
    weight: '10%',
    location: 'Au campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'fra-w7-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Planifier un déplacement professionnel (1)',
    category: 'lecture',
    date: '2026-11-10',
    weekNumber: 7,
    description: 'Organiser les transports, hôtels et réunions en pays francophone.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'off-w7-lec',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Word 6 (2u) + Excel 1 (2/2) (1u)',
    category: 'lecture',
    date: '2026-11-09',
    weekNumber: 7,
    description: 'Geavanceerde stijlensets, macro-inleiding, rekenen met Excel formules.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'bm-w7-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Thema 2 (Organisatie-omgeving) & Thema 3 (Missie, visie, doelstellingen)',
    category: 'lecture',
    date: '2026-11-09',
    weekNumber: 7,
    description: 'Strategische richting van een bedrijf bepalen: visieformulering en KPI\'s.',
    priority: 'medium',
    completed: false
  },

  // ==========================================
  // LESWEEK 8: 16/11 - 22/11/2026
  // ==========================================
  {
    id: 'pm-w8-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Projectmethoden: presentaties & Conflicthantering in projectteams',
    category: 'lecture',
    date: '2026-11-16',
    weekNumber: 8,
    description: 'Presentaties van de studenten over geselecteerde methodieken en constructief omgaan met meningsverschillen.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'off-w8-lec',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Word 7 (2u) + Excel 2 (1/2) (1u)',
    category: 'lecture',
    date: '2026-11-16',
    weekNumber: 8,
    description: 'Afronding deel 1 bedrijfsbrochure. Excel logische functies (ALS/IF, EN, OF).',
    priority: 'medium',
    completed: false
  },
  {
    id: 'off-w8-deadline-word1',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'DEADLINE: Opdracht Word (Deel 1 - Tussentijdse versie)',
    category: 'deadline',
    date: '2026-11-22',
    time: '23:59',
    weekNumber: 8,
    description: 'Inleveren van het eerste deel van de Word bedrijfsbrochure op Toledo.',
    weight: 'Deel van 15/100',
    priority: 'critical',
    completed: false
  },
  {
    id: 'ned-w8-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Informatievaardigheden: Les 2 (3u)',
    category: 'lecture',
    date: '2026-11-17',
    weekNumber: 8,
    description: 'Kritisch analyseren van bronnen. Huiswerk: Informatievaardigheden studeren en boek lezen.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'fra-w8-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Planifier un déplacement (2) + L\'adjectif et l\'adverbe',
    category: 'lecture',
    date: '2026-11-18',
    weekNumber: 8,
    description: 'Accord de l\'adjectif, formation des adverbes réguliers et irréguliers.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'bm-w8-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Thema 4: Strategie, besluitvorming en samenwerking',
    category: 'lecture',
    date: '2026-11-16',
    weekNumber: 8,
    description: 'Besluitvormingsmodellen, SWOT-analyse en samenwerkingsverbanden.',
    priority: 'medium',
    completed: false
  },

  // ==========================================
  // LESWEEK 9: 23/11 - 29/11/2026
  // ==========================================
  {
    id: 'pm-w9-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Case: Projectmanagement in de actualiteit',
    category: 'lecture',
    date: '2026-11-23',
    weekNumber: 9,
    description: 'Analyse van reële grote projecten (bv. Oosterweelverbinding, IT-transformaties).',
    priority: 'medium',
    completed: false
  },
  {
    id: 'off-w9-klaviertest2',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Klaviertest (poging 2) + Word 8 & Excel 2 (2/2)',
    category: 'test_pe',
    date: '2026-11-23',
    weekNumber: 9,
    description: 'Tweede kans voor de blindtypetest in de les!',
    priority: 'high',
    completed: false
  },
  {
    id: 'ned-w9-lec',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Informatievaardigheden: Les 3 (3u)',
    category: 'lecture',
    date: '2026-11-24',
    weekNumber: 9,
    description: 'Synthesetechnieken en plagiaatpreventie. Huiswerk: Presentatie verbeteren en voorbereiden.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'fra-w9-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Faire une réservation (1)',
    category: 'lecture',
    date: '2026-11-24',
    weekNumber: 9,
    description: 'Hôtel, restaurant, salle de conférence, conditions d\'annulation.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'bm-w9-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Thema 5: Organisatiestructuren',
    category: 'lecture',
    date: '2026-11-23',
    weekNumber: 9,
    description: 'Lijn-staf, matrixstructuur, divisies en span of control.',
    priority: 'medium',
    completed: false
  },

  // ==========================================
  // LESWEEK 10: 30/11 - 06/12/2026
  // ==========================================
  {
    id: 'pm-w10-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Feedback proefexamen & Briefing examen',
    category: 'briefing',
    date: '2026-11-30',
    weekNumber: 10,
    description: 'Klassikale nabespreking van het proefexamen en toelichting examenvorm januari.',
    priority: 'high',
    completed: false
  },
  {
    id: 'ned-w10-presentaties2',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Presentaties (PE): Fase 2 (3u)',
    category: 'test_pe',
    date: '2026-12-01',
    weekNumber: 10,
    description: 'Tweede ronde studentenpresentaties in de les.',
    priority: 'high',
    completed: false
  },
  {
    id: 'ned-w10-deadline-zoekopdracht',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'DEADLINE: Zoekopdracht voor PE Schrijfvaardigheid',
    category: 'deadline',
    date: '2026-12-04',
    time: '23:59',
    weekNumber: 10,
    description: 'Verplichte indiening van bronnen en zoekopdracht ter voorbereiding op de schrijfvaardigheidstoets in LW11.',
    priority: 'critical',
    completed: false
  },
  {
    id: 'fra-w10-test-dico2',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'TEST ÉCRIT: Dico de base (2) (10%)',
    category: 'exam',
    date: '2026-12-01',
    weekNumber: 10,
    description: 'Deuxième test de vocabulaire au campus. Valeur: 10%.',
    weight: '10%',
    location: 'Au campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'fra-w10-lec',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'Faire une réservation (2)',
    category: 'lecture',
    date: '2026-12-01',
    weekNumber: 10,
    description: 'Cas pratiques de réservation et confirmation écrite.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'off-w10-lec',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Word 9 (2u) + Excel 3 (1/2) (1u)',
    category: 'lecture',
    date: '2026-11-30',
    weekNumber: 10,
    description: 'Verzendlijsten (Mailings) in Word; Excel grafieken en tabellen.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'bm-w10-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Thema 6: Organisatieculturen',
    category: 'lecture',
    date: '2026-11-30',
    weekNumber: 10,
    description: 'Typologieën van organisatiecultuur (Handy, Schein) en cultuurverandering.',
    priority: 'medium',
    completed: false
  },

  // ==========================================
  // LESWEEK 11: 07/12 - 13/12/2026
  // ==========================================
  {
    id: 'ned-w11-toets-schrijfvaardigheid',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'TOETS: Kennis- en vaardigheidstoets Schrijfvaardigheid (PE) (20 pt)',
    category: 'exam',
    date: '2026-12-08',
    time: '3u in de les',
    weekNumber: 11,
    description: 'Individuele schrijfproef in de les op basis van je goedgekeurde zoekopdracht. Gewicht: 20 pt op 100!',
    weight: '20/100',
    location: 'In de les',
    priority: 'critical',
    completed: false
  },
  {
    id: 'fra-w11-test-grammaire',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'TEST ÉCRIT: Grammaire française (20%)',
    category: 'exam',
    date: '2026-12-08',
    weekNumber: 11,
    description: 'Grand test de grammaire au campus: conjugaisons, pronoms, passif, adverbes. Valeur: 20%!',
    weight: '20%',
    location: 'Au campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'pm-w11-lec',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Gastles door externe projectmanager',
    category: 'lecture',
    date: '2026-12-07',
    weekNumber: 11,
    description: 'Inspirerende praktijkgetuigenis over complexe multidisciplinaire projecten.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'off-w11-klaviertest3',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'Klaviertest (poging 3 - Laatste kans!) + Word 10 & Excel 3 (2/2)',
    category: 'test_pe',
    date: '2026-12-07',
    weekNumber: 11,
    description: 'Derde en laatste poging voor de blindtypetest in de les.',
    priority: 'high',
    completed: false
  },
  {
    id: 'bm-w11-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Thema 7: Leidinggeven en motivatie',
    category: 'lecture',
    date: '2026-12-07',
    weekNumber: 11,
    description: 'Leiderschapsstijlen, situationeel leidinggeven en motivatietheorieën (Maslow, Herzberg).',
    priority: 'medium',
    completed: false
  },

  // ==========================================
  // LESWEEK 12: 14/12 - 20/12/2026 (BUFFERWEEK & GROTE DEADLINE)
  // ==========================================
  {
    id: 'off-w12-deadline-word-final',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'GROTE DEADLINE: Definitieve Bedrijfsbrochure Word (Deel 2)',
    category: 'deadline',
    date: '2026-12-18',
    time: '23:59',
    weekNumber: 12,
    description: 'Finaal in te leveren brochure via Toledo. Volledig opgemaakt volgens alle stijlen. Gewicht 15/100.',
    weight: '15/100',
    priority: 'critical',
    completed: false
  },
  {
    id: 'pm-w12-buffer',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'Bufferweek: Geen les (blokvoorbereiding)',
    category: 'lecture',
    date: '2026-12-14',
    weekNumber: 12,
    description: 'Geen hoorcollege. Tijd om vragen te stellen via het forum of spreekuur.',
    priority: 'low',
    completed: false
  },
  {
    id: 'ned-w12-buffer',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'Bufferweek: InhaalPE',
    category: 'test_pe',
    date: '2026-12-15',
    weekNumber: 12,
    description: 'Enkel voor gewettigd afwezige studenten voor eerdere permanente evaluaties.',
    priority: 'medium',
    completed: false
  },
  {
    id: 'bm-w12-lec',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'Afwerken thema\'s & Examenbriefing',
    category: 'briefing',
    date: '2026-12-14',
    weekNumber: 12,
    description: 'Samenvatting van de leerstof, examenvorm en praktische afspraken over wetboeken/bronnen.',
    priority: 'high',
    completed: false
  },

  // ==========================================
  // EXAMENPERIODE JANUARI 2027
  // ==========================================
  {
    id: 'exam-pm-jan',
    courseId: 'projectmanagement',
    courseName: 'Projectmanagement',
    title: 'EINDEXAMEN: Projectmanagement [MBO05e]',
    category: 'exam',
    date: '2027-01-12',
    time: 'Voormiddag',
    weekNumber: 99,
    description: 'Schriftelijk examen op de campus. Kennistoets en casusanalyse. Gewicht: 80% (of 100% indien proefexamen niet meegerekend wordt). Geen hulpmiddelen.',
    weight: '80% / 100%',
    location: '@campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'exam-off-jan',
    courseId: 'officetools',
    courseName: 'Office Tools',
    title: 'EINDEXAMEN: Praktijkexamen Office Tools (Word & Excel)',
    category: 'exam',
    date: '2027-01-15',
    time: '3 uur praktijk',
    weekNumber: 99,
    description: 'Praktijkexamen op de campus met eigen computer. Uitvoeren van geavanceerde opdrachten in Word & Excel. Gewicht: 70/100.',
    weight: '70/100',
    location: 'Op de campus (eigen laptop)',
    priority: 'critical',
    completed: false
  },
  {
    id: 'exam-ned-jan',
    courseId: 'nederlands',
    courseName: 'Nederlands & Communicatie',
    title: 'EINDEXAMEN: Nederlands & Communicatie (Schriftelijk)',
    category: 'exam',
    date: '2027-01-19',
    time: 'Schriftelijk',
    weekNumber: 99,
    description: 'Examen op campus: Grammatica (/5), Leesvaardigheid (/5), Schrijfvaardigheid (/15), Informatievaardigheden (/20). Totaal 45/100.',
    weight: '45/100',
    location: 'Op de campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'exam-fra-jan',
    courseId: 'francais',
    courseName: 'Objectif français A2',
    title: 'EXAMEN FINAL: Examen oral français (50%)',
    category: 'exam',
    date: '2027-01-22',
    time: 'Mondeling gesprek per student',
    weekNumber: 99,
    description: 'Mondeling examen op de campus. Gesprek, rollenspel (téléphone, réservation, déplacement). Telt voor de helft mee (50%)!',
    weight: '50%',
    location: 'Au campus',
    priority: 'critical',
    completed: false
  },
  {
    id: 'exam-bm-jan',
    courseId: 'bedrijfsmanagement',
    courseName: 'Bedrijfsmanagement & Juridische aspecten',
    title: 'EINDEXAMEN: Bedrijfsmanagement & Juridische aspecten',
    category: 'exam',
    date: '2027-01-26',
    time: 'Schriftelijk',
    weekNumber: 99,
    description: 'Schriftelijk examen op de campus bestaande uit theorievragen en juridische casussen. Gewicht: 100%.',
    weight: '100%',
    location: '@campus',
    priority: 'critical',
    completed: false
  }
];

export const INITIAL_FILES: Array<{
  id: string;
  name: string;
  uploadDate: string;
  size: number;
  type: string;
  extractedItemsCount: number;
}> = [
  {
    id: 'file-1',
    name: 'Projectmanagement-Planning-LW1-12.jpg',
    uploadDate: '2026-11-13',
    size: 102751,
    type: 'image/jpeg',
    extractedItemsCount: 16
  },
  {
    id: 'file-2',
    name: 'Projectmanagement-Evaluatie-MBO05e.png',
    uploadDate: '2026-11-13',
    size: 91280,
    type: 'image/png',
    extractedItemsCount: 4
  },
  {
    id: 'file-3',
    name: 'OfficeTools-Planning-Groepen.jpg',
    uploadDate: '2026-11-13',
    size: 99548,
    type: 'image/jpeg',
    extractedItemsCount: 18
  },
  {
    id: 'file-4',
    name: 'OfficeTools-Evaluatie-Gewichten.jpg',
    uploadDate: '2026-11-13',
    size: 55263,
    type: 'image/jpeg',
    extractedItemsCount: 6
  },
  {
    id: 'file-5',
    name: 'Nederlands-Lesplanning-Toledo.pdf',
    uploadDate: '2026-11-13',
    size: 146869,
    type: 'application/pdf',
    extractedItemsCount: 17
  },
  {
    id: 'file-6',
    name: 'Nederlands-Evaluatiematrix-PE-Examen.pdf',
    uploadDate: '2026-11-13',
    size: 56104,
    type: 'application/pdf',
    extractedItemsCount: 7
  },
  {
    id: 'file-7',
    name: 'Français-Planning-OFA2-2627.jpg',
    uploadDate: '2026-11-13',
    size: 141841,
    type: 'image/jpeg',
    extractedItemsCount: 14
  },
  {
    id: 'file-8',
    name: 'Français-Grille-Evaluation-Ponderation.png',
    uploadDate: '2026-11-13',
    size: 41407,
    type: 'image/png',
    extractedItemsCount: 5
  },
  {
    id: 'file-9',
    name: 'Bedrijfsmanagement-Juridisch-Planning.png',
    uploadDate: '2026-11-13',
    size: 84264,
    type: 'image/png',
    extractedItemsCount: 14
  }
];
