import type { BlogArticle } from './types';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-make-a-cv-ats-friendly',
    path: '/blog/how-to-make-a-cv-ats-friendly',
    category: 'ATS Optimization',
    publishedAt: '2026-09-12',
    updatedAt: '2026-12-17',
    readingTimeMinutes: 10,
    seoTitle: 'How to Make a CV ATS-Friendly (2026 Guide) | FreeCVRater',
    metaDescription:
      'Learn how applicant tracking systems parse PDFs and DOCX files, which layout traps break parsing, and how to make your CV genuinely ATS-friendly.',
    title: 'How to Make a CV ATS-Friendly Without Making It Ugly',
    excerpt:
      'Applicant tracking systems do not require a dull wall of plain text—but they do require predictable structure, clean typography, and genuine role alignment.',
    keyTakeaways: [
      'Use a single-column layout for enterprise portals like Workday, Taleo, and iCIMS.',
      'Keep contact details inside the main document body—never in Word headers or footers.',
      'Stick to conventional headings: Summary, Experience, Education, Skills.',
      'Export text-selectable PDFs or clean DOCX files rather than flattened image PDFs.',
    ],
    sections: [
      {
        heading: 'What an Applicant Tracking System actually does',
        paragraphs: [
          'Contrary to viral myths, most ATS software does not use a secret robot to auto-reject 75% of candidates purely for missing a single synonym. Instead, an ATS parses your uploaded PDF or Word file into structured database fields—Name, Email, Work History, Job Titles, Dates, Education, and Skills—so recruiters can search and filter applicants.',
          'When formatting confuses the parser, your job title may land in the wrong field, your email may disappear, or your skills may fail to index. Making a CV ATS-friendly means guaranteeing clean, unambiguous text extraction.',
        ],
      },
      {
        heading: 'Five layout habits that silently break parsing',
        paragraphs: [
          'Even modern parsers struggle when text order is visually rearranged using complex tables, floating frames, or graphic design exports.',
        ],
        bullets: [
          'Multi-column tables and sidebars: Older parsers read left-to-right across the full page, stitching sidebar dates onto unrelated job descriptions.',
          'Headers and footers: Placing your email and phone number inside the Word header region causes several parsers to skip your contact info entirely.',
          'Skill rating bars and icons: Four blue circles next to "Python" read as blank characters or unreadable symbols.',
          'Creative headings: Renaming "Work Experience" to "Where I Have Grown" stops parsers from categorizing your employment timeline.',
          'Scanned or outlined PDFs: Exporting from Photoshop or outlining fonts in Illustrator leaves zero selectable text.',
        ],
      },
      {
        heading: 'How to test your own CV in 30 seconds',
        paragraphs: [
          'Open your exported PDF, press Ctrl+A (or Cmd+A), copy the text, and paste it into a plain text editor. Read it from top to bottom. If sections appear out of order, spaces disappear between words, or your contact info is missing, an ATS will struggle with it too.',
        ],
        exampleBox: {
          label: 'Heading & Entry Formatting',
          before: 'CAREER JOURNEY | Acme Tech [inside 2-column table] | 05/23-Now',
          after: 'WORK EXPERIENCE\nSenior QA Engineer — Acme Tech | May 2023 – Present',
        },
      },
      {
        heading: 'Keywords without keyword stuffing',
        paragraphs: [
          'Mirror the exact terminology used in the job posting where it truthfully reflects your work. If a listing asks for "CI/CD pipelines" and "GitHub Actions" and you built automated deployment workflows in GitHub, use both terms naturally inside your Experience and Skills sections.',
        ],
      },
      {
        heading: 'A final pre-submit checklist',
        paragraphs: [
          'Before submitting, confirm five things: contact details sit in the document body, headings use standard words, dates follow one Month Year format, the file contains selectable text, and the skills named in the posting appear truthfully in your experience. Then run the ATS resume checker to verify how the file reads as extracted text.',
        ],
      },

      {
        heading: 'File format: PDF or DOCX?',
        paragraphs: [
          'Both formats can parse well when the document is built cleanly. A text-based PDF preserves layout across devices, while DOCX is easy for some older systems to read. Follow the employer instruction first; if both are accepted, upload the version whose copied text reads in the correct order.',
          'Name the file clearly, for example Firstname-Lastname-CV.pdf. Avoid version numbers, “final-final”, or a generic name such as document1.pdf, because recruiters may download and forward the file outside the portal.',
        ],
      },
      {
        heading: 'What to do when the portal imports your CV badly',
        paragraphs: [
          'Many application portals show the fields they extracted before you submit. Treat that screen as a free parser test. Correct missing employers, merged job titles, wrong dates, and empty skills fields manually rather than assuming a recruiter will open the original file.',
          'If the same field breaks repeatedly, simplify the source document: remove tables, move contact details into the body, use one date format, and replace decorative symbols with plain words. Then upload again and compare the imported fields.',
        ],
      },
      {
        heading: 'Design choices that remain safe',
        paragraphs: [
          'ATS-friendly does not mean visually empty. Clear hierarchy, generous spacing, one restrained accent colour, bold job titles, and consistent section rules help human readers without changing text order. The danger is not design itself; it is design that rearranges or hides the underlying text.',
        ],
        bullets: [
          'Use a common font and keep body text at a readable size.',
          'Put dates on the same line as the role or directly beneath it.',
          'Write skill names as words instead of logos or rating graphics.',
          'Keep links visible as readable URLs or linked plain text.',
        ],
      },
    ],
    relatedGuidePaths: ['/ats-resume-checker', '/cv-review/software-engineer', '/blog/common-cv-mistakes'],
  },
  {
    slug: 'how-to-write-a-professional-summary',
    path: '/blog/how-to-write-a-professional-summary',
    category: 'CV Writing',
    publishedAt: '2026-09-18',
    updatedAt: '2026-12-17',
    readingTimeMinutes: 12,
    seoTitle: 'How to Write a Professional Summary on a CV | FreeCVRater',
    metaDescription:
      'Replace generic career objectives with a sharp 2–3 line professional summary. Includes formulas and real before-and-after examples.',
    title: 'How to Write a Professional Summary That Hooks Recruiters in 5 Seconds',
    excerpt:
      'The top third of your CV is prime real estate. Learn the three-part formula that replaces vague clichés with immediate hiring clarity.',
    keyTakeaways: [
      'Skip outdated "Objective" statements focused on what you want.',
      'Anchor your summary in Role Identity + Years/Context + Proof/Specialty.',
      'Keep it tight: 2 to 3 crisp lines (35–55 words max).',
    ],
    sections: [
      {
        heading: 'Why generic summaries get skipped',
        paragraphs: [
          'Recruiters see hundreds of summaries starting with "Results-driven, passionate team player with strong communication skills seeking a challenging role." Because any applicant in any industry could paste that sentence, it communicates zero differentiation.',
        ],
      },
      {
        heading: 'The 3-part summary formula',
        paragraphs: [
          'Sentence 1: State your target role/level + years of experience or academic focus + industry domain. Sentence 2: Highlight 1–2 signature outcomes, tools, or scope metrics. Optional Phrase 3: State your current focus or key certification.',
        ],
        exampleBox: {
          label: 'Before & After Summary',
          before: 'Hardworking and detail-oriented individual seeking an entry-level data analyst position where I can utilize my analytical skills.',
          after: 'Data Analyst with 2 years of commercial BI experience in e-commerce, specializing in SQL, Python, and Looker. Built automated cohort reporting that reduced weekly executive prep by 6 hours.',
        },
      },
      {
        heading: 'Adjusting your summary for career changers and graduates',
        paragraphs: [
          'If you are graduating or pivoting industries, name the target role cleanly and connect your strongest transferable credentials immediately so the reader never has to guess why you applied.',
        ],
      },
      {
        heading: 'Summary examples by career stage',
        paragraphs: [
          'A student summary names the degree, expected graduation and strongest project area. A career changer names the target role first, then the bridge: relevant training plus transferable track record. A senior specialist names domain, team or budget scale, and one signature outcome. In every case, two or three lines is enough — the experience section carries the proof.',
        ],
      },

      {
        heading: 'A practical word-by-word structure',
        paragraphs: [
          'Start with the job title the employer is hiring for, not every title you have ever held. Add the context that makes you credible: years, sector, qualification, or project focus. Finish with evidence that separates you from another candidate with the same title.',
          'Read the result and delete adjectives that cannot be proved. Words such as dynamic, passionate, and excellent take space without adding information. Replace them with a tool, audience, scale, result, or specialism.',
        ],
        bullets: [
          'Identity: the role you want next.',
          'Context: experience, sector, qualification, or career stage.',
          'Evidence: one measurable result or distinctive strength.',
          'Direction: the type of work you are applying for now.',
        ],
      },
      {
        heading: 'Three examples you can adapt honestly',
        paragraphs: [
          'Graduate: “Marketing graduate with internship experience in email campaigns and social content. Built a student society newsletter from 200 to 850 subscribers and analysed open rates in Mailchimp.”',
          'Career changer: “Former retail manager moving into customer success after completing CRM training. Led a team of nine, resolved escalated complaints, and maintained repeat business across a high-volume store.”',
          'Experienced specialist: “Payroll specialist with eight years in multi-site operations, processing monthly payroll for 600 employees. Known for reconciling discrepancies before submission and training managers on time-entry controls.”',
        ],
      },
      {
        heading: 'Tailor the summary without rewriting your history',
        paragraphs: [
          'Keep one master summary, then adjust the first line and evidence for each role family. A support role may need ticket volume and resolution quality; an operations role may need process control and stakeholder coordination. The facts stay the same, but the most relevant proof moves first.',
        ],
      },
    ],
    relatedGuidePaths: ['/cv-review/career-change', '/cv-review/recent-graduate', '/cv-checker'],
  },
  {
    slug: 'common-cv-mistakes',
    path: '/blog/common-cv-mistakes',
    category: 'Career Advice',
    publishedAt: '2026-09-25',
    updatedAt: '2026-12-17',
    readingTimeMinutes: 12,
    seoTitle: '10 Common CV Mistakes Costing You Interviews | FreeCVRater',
    metaDescription:
      'Discover the most frequent CV mistakes—from passive job-description bullets to hidden formatting bugs—and how to fix each one quickly.',
    title: '10 Common CV Mistakes That Quietly Cost You Interviews',
    excerpt:
      'Most candidates are not rejected for lacking ability—they are filtered out because their CV buries evidence under formatting clutter and passive phrasing.',
    keyTakeaways: [
      'Passive responsibility lists mask real contributions.',
      'Inconsistent date formats and tense shifts erode credibility.',
      'Sending one unadapted CV to every job posting lowers match relevance.',
    ],
    sections: [
      {
        heading: '1. Copying job descriptions instead of showing impact',
        paragraphs: [
          'Writing "Responsible for managing client accounts" tells a hiring manager what your job title implied, not how well you performed it. Pair duties with portfolio size, retention rates, or process improvements.',
        ],
      },
      {
        heading: '2. Inconsistent dates, punctuation, and tenses',
        paragraphs: [
          'Mixing "03/2023", "May 2024", and "2022" across roles makes your timeline sloppy. Likewise, past roles should consistently use past-tense verbs ("Led", "Built", "Reduced").',
        ],
      },
      {
        heading: '3. Outdated or irrelevant personal clutter',
        paragraphs: [
          'Unless specifically customary in your region, omit full street addresses, dates of birth, marital status, high school grades (if you hold a degree), and "References available upon request."',
        ],
        exampleBox: {
          label: 'Replacing Filler With Proof',
          before: 'Excellent communication and time management skills. References available upon request.',
          after: 'Coordinated weekly sprint demos for 18 stakeholders across Engineering and Client Success, maintaining 98% on-time release cadence.',
        },
      },
      {
        heading: '4. Hiding contact details in headers, footers or images',
        paragraphs: [
          'Many parsers skip Word header and footer regions, and contact details baked into a graphic are invisible to text extraction. Put your name, email, phone, city and portfolio or LinkedIn URL as plain text at the top of the document body.',
        ],
      },
      {
        heading: '5. Multi-column layouts, tables and skill bars',
        paragraphs: [
          'Sidebars and tables are often read across the page, stitching dates onto the wrong jobs. Star ratings and progress bars for skills extract as symbols or nothing. A single column with standard headings and named skills survives every parser and still looks professional.',
        ],
      },
      {
        heading: '6. A generic summary that could belong to anyone',
        paragraphs: [
          '“Hardworking team player seeking a challenging role” differentiates nobody. Replace the objective with role identity, years or stage, and one concrete proof point, as covered in our professional summary guide.',
        ],
      },
      {
        heading: '7. Skills with no evidence behind them',
        paragraphs: [
          'A skills list full of tools that never appear in your experience reads as keyword stuffing to recruiters and invites interview questions you cannot answer. Keep skills you can defend, and show each important one inside a bullet.',
        ],
      },
      {
        heading: '8. Sending the same CV to every posting',
        paragraphs: [
          'One unadapted CV cannot match different keyword sets and priorities. You do not need a rewrite per application: reorder skills, adjust the summary line, and promote the most relevant bullets for each role family.',
        ],
      },
      {
        heading: '9. Unexplained gaps and unclear timelines',
        paragraphs: [
          'Gaps themselves are rarely fatal; confusion is. Keep Month Year dates on every role, label contract or freelance periods honestly, and use one short line for career breaks, study or caregiving rather than leaving silent holes.',
        ],
      },
      {
        heading: '10. Typos in the details recruiters check first',
        paragraphs: [
          'A misspelled employer, wrong graduation year or broken portfolio link undermines trust faster than any formatting choice. Proofread names, dates, email and URLs character by character, then run a final check before submitting.',
        ],
      },

      {
        heading: 'How to prioritise the fixes',
        paragraphs: [
          'Do not try to polish every sentence at once. First fix anything that prevents contact or parsing: missing email, broken file, hidden text, and unclear dates. Next improve the summary and the first bullets under your most recent role, because those areas carry the fastest scan.',
          'Only after the evidence is clear should you refine spacing, colours, and minor wording. A beautiful CV with weak proof still reads as weak; a plain CV with relevant, credible results gives the recruiter something to act on.',
        ],
      },
      {
        heading: 'A ten-minute final review',
        paragraphs: [
          'Print or zoom out until the whole page is visible. Check whether the eye lands on your name, target role, recent employer, and strongest achievements. Then read only the first words of every bullet; they should show action and variety rather than repeating “responsible”, “helped”, or “worked”.',
          'Finally, open every link, confirm the phone number, and search the document for placeholder text, old employer names, and inconsistent spellings. These small checks prevent avoidable rejection after the content is already strong.',
        ],
        bullets: [
          'Contact details are visible and correct.',
          'Dates use one format and tell a clear story.',
          'Recent experience has the strongest, most relevant bullets.',
          'Skills are supported by evidence elsewhere.',
          'The file opens cleanly and contains selectable text.',
        ],
      },
    ],
    relatedGuidePaths: ['/cv-checker', '/blog/how-to-improve-your-cv', '/blog/how-to-write-work-experience-on-a-cv'],
  },
  {
    slug: 'how-to-improve-your-cv',
    path: '/blog/how-to-improve-your-cv',
    category: 'CV Writing',
    publishedAt: '2026-10-03',
    updatedAt: '2026-12-17',
    readingTimeMinutes: 11,
    seoTitle: 'How to Improve Your CV Step by Step | FreeCVRater',
    metaDescription:
      'A practical, repeatable workflow to improve your CV score: audit structure, quantify work experience, align skills, and run final ATS checks.',
    title: 'How to Improve Your CV in 30 Minutes: A Practical Audit Workflow',
    excerpt:
      'Do not rewrite your CV blindly from scratch. Follow this prioritized four-step pass to raise readability, relevance, and interview conversion.',
    keyTakeaways: [
      'Fix structure and contact visibility before tweaking wording.',
      'Upgrade your top 6–8 experience bullets first—recent, relevant roles get the closest reading.',
      'Tailor your Summary and top Skills block to each role category.',
    ],
    sections: [
      {
        heading: 'Step 1: Audit layout and section order',
        paragraphs: [
          'Verify your contact block sits cleanly in the body, headings are standard, and page count matches your career stage (1 page for students/early-career; 1–2 pages for experienced specialists).',
        ],
      },
      {
        heading: 'Step 2: Upgrade weak bullets using Action + Context + Result',
        paragraphs: [
          'Review each bullet in your two most recent roles. Ask: What did I change, build, fix, or speed up? Even when revenue numbers are unavailable, operational scale (volume, users, hours saved, error reduction) makes impact concrete.',
        ],
        exampleBox: {
          label: 'Bullet Upgrade',
          before: 'Helped onboard new team members and updated internal docs.',
          after: 'Built a 12-part Notion onboarding playbook and mentored 5 junior hires, reducing ramp-up time from 6 weeks to 3.5 weeks.',
        },
      },
      {
        heading: 'Step 3: Trim stale skills and verify alignment',
        paragraphs: [
          'Remove tools you cannot discuss fluently in an interview and group remaining skills logically.',
        ],
      },
      {
        heading: 'Step 4: Run the final checks and re-score',
        paragraphs: [
          'Finish with the mechanical pass: selectable text, standard headings, consistent dates and tenses, working links, and a file name that includes your name and target role. Then re-run the CV checker and compare category scores with your first report — improvement should show up in the categories you edited, not just in a higher headline number.',
        ],
      },

      {
        heading: 'Decide what belongs on page one',
        paragraphs: [
          'Page one should answer four questions quickly: who you are, what role you want, where you have done relevant work, and what proof supports the application. Move older or less relevant detail later instead of shrinking the font to fit everything.',
          'For early-career applicants, education and projects may deserve more space. For experienced applicants, recent roles and outcomes should dominate. The right order depends on the evidence a hiring manager needs first, not on a fixed template.',
        ],
      },
      {
        heading: 'Turn duties into evidence',
        paragraphs: [
          'For each bullet, ask what changed because you were there. Did work become faster, safer, cheaper, clearer, or more reliable? Did you serve more people, prevent errors, train colleagues, or introduce a better process? Those answers create credible impact without inventing revenue figures.',
          'If a number is uncertain, use a truthful range or describe scale in another way: team size, frequency, number of accounts, systems used, or the size of the audience. Never borrow a metric from a template.',
        ],
      },
      {
        heading: 'Keep a master CV and tailored copies',
        paragraphs: [
          'Maintain one master document containing every role, project, qualification, and achievement. For each application, copy it and remove or reorder material for that job. This prevents accidental exaggeration and makes tailoring faster because the verified facts are already collected.',
          'Save tailored files with the employer or role in the filename for your own records, but send a clean professional filename to the employer.',
        ],
      },
    ],
    relatedGuidePaths: ['/cv-checker', '/resume-checker', '/cv-review/experienced-professional'],
  },
  {
    slug: 'cv-vs-resume',
    path: '/blog/cv-vs-resume',
    category: 'Job Search Basics',
    publishedAt: '2026-10-14',
    updatedAt: '2026-12-17',
    readingTimeMinutes: 12,
    seoTitle: 'CV vs Resume: Real Differences & Which to Send | FreeCVRater',
    metaDescription:
      'Understand the regional and industry differences between a CV and a resume across the US, UK, Europe, and academia so you send the right file.',
    title: 'CV vs. Resume: Regional Differences and Which Format Employers Expect',
    excerpt:
      'Depending on whether you apply in London, New York, Berlin, or an academic lab, "CV" and "resume" can mean two very different documents.',
    keyTakeaways: [
      'In the UK, Ireland, and much of Europe, "CV" refers to a concise 1–2 page job application document.',
      'In the US and Canada, a "resume" is 1–2 pages for industry roles, while a "CV" is a multi-page academic/research record.',
      'Core quality standards—clarity, ATS parsing, and measurable impact—apply to both.',
    ],
    sections: [
      {
        heading: 'Industry CV (UK/EU) vs. Resume (US/Canada)',
        paragraphs: [
          'For commercial tech, finance, marketing, and operations roles, a UK/European CV and a North American resume serve the exact same purpose: a tightly edited 1-to-2 page highlight reel tailored to the target job.',
        ],
      },
      {
        heading: 'Academic & Research CVs',
        paragraphs: [
          'In academia, medicine, and scientific research, a Curriculum Vitae is an exhaustive chronological record covering publications, peer-reviewed papers, grants, teaching appointments, and conference talks—often 3 to 10+ pages.',
        ],
      },
      {
        heading: 'Local conventions to double-check before applying',
        paragraphs: [
          'Always match local norms for photos, page length, and personal data. US/UK/Canadian employers strongly prefer no headshot to prevent unconscious bias, whereas some DACH or Asian markets still accept clean professional photos.',
        ],
      },
      {
        heading: 'Which one should you upload here?',
        paragraphs: [
          'FreeCVRater analyses both. Use the CV checker for UK, Irish and European application documents, and the resume checker for North American industry resumes. Academic CVs with publications and grants follow different rules: the rubric still flags clarity and formatting, but length expectations do not apply.',
        ],
      },

      {
        heading: 'Length expectations by situation',
        paragraphs: [
          'Students and recent graduates usually need one page. Experienced industry applicants may use two pages when the second page contains relevant evidence, not filler. Senior leaders, consultants, and technical specialists sometimes need more, but every extra section should support the target role.',
          'Academic CVs are different because completeness is part of the purpose. Publications, grants, teaching, supervision, and presentations may all belong there even when the document becomes long.',
        ],
      },
      {
        heading: 'Personal details and photos',
        paragraphs: [
          'In the United States, Canada, and the United Kingdom, employers generally do not expect a photo, date of birth, marital status, or full home address. City and country are usually enough when location matters.',
          'Some countries and sectors still accept photos or additional personal details. Follow the job advertisement and local professional norms, but do not include sensitive identifiers that are not requested.',
        ],
      },
      {
        heading: 'How to choose when the advertisement is ambiguous',
        paragraphs: [
          'Look at the employer location, the language of the posting, and the application portal fields. If a US company asks for a CV for an industry job, it usually means a concise resume-style document unless the role is academic or research based.',
          'When in doubt, send the concise tailored version and keep a longer record ready if the employer requests publications, project history, or a full chronology.',
        ],
      },
    ],
    relatedGuidePaths: ['/cv-checker', '/resume-checker', '/resume-checker'],
  },
  {
    slug: 'how-to-write-work-experience-on-a-cv',
    path: '/blog/how-to-write-work-experience-on-a-cv',
    category: 'CV Writing',
    publishedAt: '2026-10-22',
    updatedAt: '2026-12-17',
    readingTimeMinutes: 10,
    seoTitle: 'How to Write Work Experience on a CV | FreeCVRater',
    metaDescription:
      'Turn boring job duties into high-impact work experience bullets without exaggerating or inventing fake numbers. Practical templates inside.',
    title: 'How to Write Work Experience on a CV That Proves Real Impact',
    excerpt:
      'You do not need fabricated vanity percentages to write compelling bullets. Learn how to frame real responsibilities, scope, and outcomes honestly.',
    keyTakeaways: [
      'Lead every bullet with a concrete action verb—never "Responsible for".',
      'Show scope (team size, volume, cadence, tools) even when revenue metrics do not apply.',
      'Limit each role to 3–6 focused bullets ranked by relevance.',
    ],
    sections: [
      {
        heading: 'Why "Responsible for..." weakens strong experience',
        paragraphs: [
          'Starting bullets with "Responsible for" or "Duties included" puts the reader to sleep because it describes the job posting, not your execution. Swap directly to what you built, coordinated, audited, resolved, or shipped.',
        ],
      },
      {
        heading: 'How to quantify impact honestly when you lack revenue stats',
        paragraphs: [
          'Not every role owns revenue KPIs. You can still ground your work in truthful facts: frequency (weekly, daily), volume (40+ tickets, 12 client accounts), time saved, error rates lowered, or cross-team stakeholders served.',
        ],
        exampleBox: {
          label: 'Truthful Impact Without Fake Numbers',
          before: 'Responsible for office administration and supplier orders.',
          after: 'Coordinated office operations and procurement across 12 recurring vendors for a 45-person team, standardizing purchase approvals to eliminate late deliveries.',
        },
      },
      {
        heading: 'Formatting dates, titles, and promotions cleanly',
        paragraphs: [
          'If you were promoted inside the same company, nest both job titles under the shared employer header with clear date ranges for each title—recruiters view internal progression as a major trust signal.',
        ],
      },
      {
        heading: 'How many bullets per role, and in what order?',
        paragraphs: [
          'Three to six bullets per role is the practical range: more for your current or most relevant position, fewer for older roles. Order bullets by relevance to the target job, not chronology within the role, because the first two bullets are what a fast scan actually reads.',
        ],
      },

      {
        heading: 'Choose bullets like evidence, not a diary',
        paragraphs: [
          'A role description should not list every task you performed. Select the work that proves you can do the next job: outcomes, scale, complexity, tools, stakeholders, and improvements. Routine duties can be compressed into one line or removed when stronger evidence exists.',
          'Older roles need fewer bullets. Keep enough context to explain your progression, but give the most space to recent and relevant experience.',
        ],
      },
      {
        heading: 'Strong verbs for different kinds of work',
        paragraphs: [
          'Use verbs that match the actual contribution. Built, launched, redesigned, automated, negotiated, audited, trained, resolved, analysed, and coordinated each imply a different kind of ownership. Avoid claiming you led work when you supported it; precise language builds trust.',
        ],
        bullets: [
          'Creation: built, designed, developed, launched.',
          'Improvement: reduced, simplified, automated, standardised.',
          'People: trained, mentored, coordinated, presented.',
          'Control: audited, reconciled, monitored, verified.',
          'Service: resolved, advised, supported, retained.',
        ],
      },
      {
        heading: 'Explain promotions, contracts, and overlapping work',
        paragraphs: [
          'Group promotions under one employer and show each title with its own dates. Label contract, freelance, internship, and volunteer work honestly. If roles overlap, make the timeline clear so the reader does not assume an error.',
          'For unpaid work that is relevant, include it under experience or projects with the same evidence standard as paid work. The value is in what you did and learned, not only in whether it was salaried.',
        ],
      },
    ],
    relatedGuidePaths: ['/blog/how-to-improve-your-cv', '/cv-review/entry-level', '/cv-review/experienced-professional'],
  },
];
