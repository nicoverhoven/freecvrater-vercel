import type { PSEOPageEnhancement } from './types';

/**
 * Professional SEO layer for the programmatic pages.
 *
 * Each indexable URL owns exactly one search intent. The two former
 * near-duplicate tool URLs (/free-cv-review, /online-resume-review) are
 * permanently redirected in vercel.json to /cv-checker and
 * /resume-checker respectively; their strongest material (report roadmap,
 * file-format guidance) is folded into the surviving pages below.
 */
export const PSEO_ENHANCEMENTS: Record<string, PSEOPageEnhancement> = {
  'cv-checker': {
    searchIntent: 'Score and review a CV (UK/EU terminology) before applying',
    keywordFocus: ['CV score', 'CV structure', 'measurable impact', 'ATS readability', 'grammar', 'section headings'],
    rubricFocus: {
      title: 'How the rubric is weighted for a general CV check',
      detail:
        'ATS Compatibility and Work Experience carry the most weight (20 points each) because a CV that cannot be parsed, or that lists duties without outcomes, fails before presentation polish matters. Structure (15) and Skills Relevance (15) follow; Education, Grammar and Presentation (10 each) decide between otherwise similar candidates.',
    },
    guideSections: [
      {
        heading: 'What your free CV review report contains',
        paragraphs: [
          'The report is not a single unexplained number. You receive the 100-point score with the points earned in each of the seven categories, an ATS readability assessment, grammar and phrasing corrections, stronger rewrites of weak experience bullets, and a prioritised fix list that separates high-impact problems (missing contact details, unreadable layout) from polish. The full report can be downloaded as a PDF to work through while you edit.',
          'Free means the complete analysis described above with no account, no email wall and no payment. Reasonable limits still apply: one file up to 5 MB per analysis (PDF, DOCX, JPG, PNG or WebP) and rate limits that keep the service available for everyone.',
        ],
      },
      {
        heading: 'CV checker vs. resume checker vs. ATS checker',
        paragraphs: [
          'Use this page when your document is called a CV — the standard term in the UK, Ireland and most of Europe for a one-to-two-page application document. If you are applying in the US or Canada, the resume checker page covers North American conventions such as one-page density and omitting photos. If your main worry is whether employer software can parse the file at all, the ATS resume checker focuses specifically on headings, layout traps and date formats.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'What happens to my CV after the check?',
        answer:
          'FreeCVRater does not store your CV in a database. The file is held in server memory only while it is processed, and the extracted text or image is sent over HTTPS to Google Gemini to produce the analysis, then discarded from our server. Do not include government IDs, bank details or confidential third-party material in a CV you upload.',
      },
      {
        question: 'How often should I re-check my CV?',
        answer:
          'Re-run the check after you have applied the high-priority fixes, and again when you tailor the CV for a different role family. Comparing category scores between runs shows whether edits actually helped.',
      },
    ],
    relatedBlogPaths: ['/blog/common-cv-mistakes', '/blog/how-to-improve-your-cv'],
  },
  'resume-checker': {
    searchIntent: 'Score and review a resume (US/Canada terminology) before applying',
    keywordFocus: ['resume score', 'one-page resume', 'action verbs', 'quantified results', 'skills alignment', 'ATS formatting'],
    rubricFocus: {
      title: 'How the rubric is weighted for a resume check',
      detail:
        'Work Experience and ATS Compatibility dominate (20 points each): North American screening rewards quantified outcomes in a file the parser can read cleanly. Skills Relevance (15) checks that claimed tools appear in your bullets, while Structure (15) covers the one-to-two-page density expected for most industry roles.',
    },
    guideSections: [
      {
        heading: 'Which file should you upload: PDF or DOCX?',
        paragraphs: [
          'Both are analysed. A text-selectable PDF preserves the typography a human reviewer sees; a clean single-column DOCX is parsed reliably by almost every applicant tracking system. Scanned PDFs and resume photos (JPG, PNG, WebP) are read with AI vision OCR, but the report will flag that a text-selectable file is safer for employer portals because their parsers may extract nothing from an image.',
          'Feedback is calibrated to career stage: a student is assessed on projects, coursework and internships rather than penalised for lacking a decade of management history, while senior candidates are expected to show scope, leadership and business outcomes.',
        ],
      },
      {
        heading: 'Resume conventions this check enforces',
        paragraphs: [
          'No photo, no full street address and no marital status for US and Canadian employers; city and state are enough. Lead with a short summary of value rather than an objective statement, keep margins between roughly 0.5 and 0.85 inches, and order your skills so the competencies named in the target posting appear first — only where they truthfully reflect your experience.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Is the resume checker free without sign-up?',
        answer:
          'Yes. The full 100-point score, ATS observations, grammar fixes and downloadable PDF report are free with no account or email required, subject to a 5 MB file limit and fair-use rate limits.',
      },
      {
        question: 'What happens to my resume after the check?',
        answer:
          'We do not store it in a database. It is processed in server memory, and the extracted text or image is sent over HTTPS to Google Gemini to generate the analysis, then discarded from our server.',
      },
    ],
    relatedBlogPaths: ['/blog/cv-vs-resume', '/blog/how-to-write-work-experience-on-a-cv'],
  },
  'ats-resume-checker': {
    searchIntent: 'Test whether applicant tracking systems can parse the file correctly',
    keywordFocus: ['ATS parsing', 'standard headings', 'single-column layout', 'contact details', 'date formats', 'keyword relevance'],
    rubricFocus: {
      title: 'What the ATS portion of the score actually measures',
      detail:
        'ATS Compatibility is worth 20 of the 100 points. It examines extracted-text order, heading recognition, contact-detail visibility, date consistency and layout risks such as tables, text boxes and header/footer content. It is a readability assessment, not a promise that any specific employer system will rank you first — each employer configures its own filters and search terms.',
    },
    guideSections: [
      {
        heading: 'The 30-second self-test before you upload',
        paragraphs: [
          'Open your exported PDF, select all text, copy it and paste it into a plain-text editor. Read top to bottom: if your contact details are missing, sections appear out of order, or words run together, an ATS parser will struggle with the same file. Fix the layout first — single column, standard headings, contact details in the document body — then run the checker to verify the improvement.',
        ],
      },
      {
        heading: 'Keywords: relevance without stuffing',
        paragraphs: [
          'Recruiters search parsed CVs for the skills and titles in their posting. Mirror that terminology where it truthfully describes your work — for example naming the exact tools you used inside experience bullets, not only in a skills list. Hidden white text, repeated keyword blocks and skills you cannot discuss in an interview damage credibility when a human reads the parsed profile.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Can an ATS checker guarantee my CV passes?',
        answer:
          'No honest tool can. Employers configure different systems, filters and keyword searches. This checker identifies concrete parsing risks — headings, layout, dates, missing contact details — so you can remove avoidable reasons for being filtered out.',
      },
      {
        question: 'Is a DOCX or PDF safer for ATS portals?',
        answer:
          'Follow the portal instruction first. Otherwise, a clean single-column DOCX and a text-selectable PDF both parse well; image-only or outlined-font PDFs are the risky format because they contain no extractable text.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-make-a-cv-ats-friendly', '/blog/common-cv-mistakes'],
  },
  'cv-review/software-engineer': {
    searchIntent: 'Review a software engineer CV for technical impact and stack clarity',
    keywordFocus: ['system design', 'production ownership', 'latency and scale', 'CI/CD', 'code review', 'technical skills grouping'],
    rubricFocus: {
      title: 'Rubric focus for software engineers',
      detail:
        'Work Experience and Skills Relevance decide most engineering screens: bullets must pair technologies with shipped outcomes and scale, and every language claimed in Skills should be defensible in a technical interview. ATS Compatibility matters because engineering CVs are heavily keyword-searched by stack.',
    },
    guideSections: [
      {
        heading: 'Keywords engineers should make searchable',
        paragraphs: [
          'Recruiters filter by exact stack terms, so spell out languages, frameworks, cloud platforms and practices you genuinely used — grouped as Languages, Frameworks, Cloud/Infrastructure and Databases rather than one long comma list. Include both the acronym and expansion where searches vary, such as CI/CD (continuous integration and delivery) or AWS (Amazon Web Services), inside bullets that prove the experience.',
        ],
      },
      {
        heading: 'Evidence that survives a technical interview',
        paragraphs: [
          'For every major project, be ready to explain the problem, your specific contribution, the trade-off you chose, and how success was measured. A bullet that names a framework but cannot be discussed in depth creates risk. Include scale only when you know it: users, requests, data volume, latency, reliability, or delivery time.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Should I link GitHub on an engineering CV?',
        answer:
          'Yes, if the profile shows maintained projects, contributions or code samples relevant to the role. Link the profile or one strong repository with a clean URL, and make sure pinned projects have readable READMEs.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-make-a-cv-ats-friendly', '/blog/how-to-write-work-experience-on-a-cv'],
  },
  'cv-review/cybersecurity': {
    searchIntent: 'Review a cybersecurity CV for certifications, tooling and risk-reduction impact',
    keywordFocus: ['SIEM', 'incident response', 'vulnerability management', 'NIST CSF', 'ISO 27001', 'MITRE ATT&CK', 'Security+ / CISSP / OSCP'],
    rubricFocus: {
      title: 'Rubric focus for cybersecurity roles',
      detail:
        'Skills Relevance and Education/Certifications carry unusual weight because certifications and framework names are hard ATS filters. Work Experience bullets should quantify triage volume, false-positive reduction, remediation time or audit outcomes without disclosing confidential client detail.',
    },
    guideSections: [
      {
        heading: 'Naming tools and frameworks so searches find you',
        paragraphs: [
          'Name the actual platforms you operated — for example Splunk, Microsoft Sentinel, CrowdStrike or Tenable — next to the outcome they supported, and list frameworks such as NIST CSF, ISO 27001, SOC 2 or MITRE ATT&CK only where you worked under them. Generic claims like “security monitoring” match neither recruiter searches nor technical interviews.',
        ],
      },
      {
        heading: 'Show judgement, not only tool operation',
        paragraphs: [
          'Security employers look for risk judgement: how you prioritised findings, communicated impact, worked with engineering, and verified remediation. Describe the decision process and outcome without exposing sensitive details. Certifications support the story, but operational evidence shows whether you can be trusted during an incident.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'How do I show security impact without breaking confidentiality?',
        answer:
          'Anonymise the client or sector and quantify your own work: alert volume, detection rules authored, mean time to respond, endpoints covered or audit findings closed. Never name unpatched vulnerabilities or identifiable client systems.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-make-a-cv-ats-friendly', '/blog/common-cv-mistakes'],
  },
  'cv-review/data-analyst': {
    searchIntent: 'Review a data analyst CV for SQL/BI depth and decision impact',
    keywordFocus: ['SQL', 'Python', 'dbt', 'Power BI / Tableau / Looker', 'A/B testing', 'cohort analysis', 'data modelling'],
    rubricFocus: {
      title: 'Rubric focus for data analysts',
      detail:
        'Work Experience bullets must connect analysis to a decision or measurable change; Skills Relevance checks that SQL, Python and BI tools claimed at the top actually appear in project and role bullets with dataset scale and stakeholder context.',
    },
    guideSections: [
      {
        heading: 'Separating reporting, analytics and data science keywords',
        paragraphs: [
          'Match your vocabulary to the job family: dashboarding and KPI reporting for BI roles, experimentation and cohort work for product analytics, modelling and pipelines where you truly built them. Listing machine-learning terms for a reporting role creates interview questions you cannot support and dilutes the keywords that matter.',
        ],
      },
      {
        heading: 'Make analysis reproducible and decision-ready',
        paragraphs: [
          'Strong analyst CVs mention data quality checks, definitions, validation, and how stakeholders used the result. Explain whether you owned the question, the dataset, the model, the dashboard, or only one part. That precision prevents a reporting role from being oversold as data science and helps interviewers probe the right level.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Should data analysts link a portfolio?',
        answer:
          'A concise Tableau Public, GitHub or Kaggle link helps when the work is public and polished. Describe one or two projects on the CV itself so the value is visible even if nobody clicks.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-work-experience-on-a-cv', '/blog/how-to-write-a-professional-summary'],
  },
  'cv-review/marketing': {
    searchIntent: 'Review a marketing CV for channel ownership and campaign ROI evidence',
    keywordFocus: ['SEO', 'paid search', 'lifecycle email', 'conversion rate', 'CAC / CPA / ROAS', 'GA4', 'HubSpot / Salesforce'],
    rubricFocus: {
      title: 'Rubric focus for marketing roles',
      detail:
        'Work Experience must show channel, budget or audience scale, baseline and result; adjectives without numbers score poorly. Presentation matters for credibility, but the file still has to parse cleanly in ATS portals, so visual flair belongs in a linked portfolio.',
    },
    guideSections: [
      {
        heading: 'Metrics that make marketing bullets believable',
        paragraphs: [
          'Pair every growth claim with a baseline, timeframe and channel: organic sessions before and after, cost per acquisition change, email revenue share, or pipeline influenced. Name the stack you ran — GA4, Google Ads, Meta Ads, HubSpot, Salesforce, Semrush — inside the bullets where you used it.',
        ],
      },
      {
        heading: 'Connect activity to commercial context',
        paragraphs: [
          'Campaign volume alone is weak evidence. Add audience, budget responsibility, baseline, timeframe, and the business result where available. If revenue attribution was shared, say what part you owned and which metric moved. Honest attribution is more credible than claiming every sale produced by a team.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'How creative can a marketing CV layout be?',
        answer:
          'Clean typography and one accent colour are safe. Multi-column infographic layouts, skill bars and text inside images break ATS parsing; put visual work in a portfolio link instead.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-a-professional-summary', '/blog/common-cv-mistakes'],
  },
  'cv-review/accounting': {
    searchIntent: 'Review an accounting/finance CV for credentials, ERP systems and precision',
    keywordFocus: ['CPA / ACCA / ACA', 'month-end close', 'reconciliations', 'NetSuite / SAP / QuickBooks', 'GAAP / IFRS', 'audit readiness'],
    rubricFocus: {
      title: 'Rubric focus for accounting and finance',
      detail:
        'Education/Certifications and Grammar/Presentation are scrutinised hardest: exact credential status is an ATS filter, and any typo or inconsistent date undermines the attention to detail the role requires. Experience bullets should quantify close speed, reconciliation volume and audit outcomes.',
    },
    guideSections: [
      {
        heading: 'Credential and standards keywords to state exactly',
        paragraphs: [
          'Write credential progress precisely — “CPA candidate, 3 of 4 exams passed” or “ACCA qualified” — and name the ERP and standards you worked under, such as NetSuite, SAP, Oracle, US GAAP, IFRS or SOX controls. Vague phrases like “accounting software” match no recruiter search.',
        ],
      },
      {
        heading: 'Precision is part of the product',
        paragraphs: [
          'Accounting CVs should be internally consistent: credential status, employment dates, systems, entity size, and reporting standards must agree everywhere. Describe close responsibilities, reconciliation scope, controls, and audit support in concrete terms. A single careless inconsistency can outweigh a long list of software names.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Where do accounting credentials belong on the CV?',
        answer:
          'In the headline or a credentials line directly under your name, and again with dates in Education & Certifications, so both the ATS filter and a fast human scan catch them.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-make-a-cv-ats-friendly', '/blog/how-to-improve-your-cv'],
  },
  'cv-review/graphic-designer': {
    searchIntent: 'Review a graphic designer CV for portfolio visibility and ATS-safe export',
    keywordFocus: ['portfolio link', 'Figma', 'Adobe Illustrator / InDesign', 'design systems', 'brand identity', 'text-selectable PDF'],
    rubricFocus: {
      title: 'Rubric focus for graphic designers',
      detail:
        'ATS Compatibility is the trap category: outlined fonts and image-only exports score as unreadable no matter how strong the design is. Presentation should be clean and typographic, while Work Experience connects craft to commercial outcomes.',
    },
    guideSections: [
      {
        heading: 'Export settings that keep a design CV readable',
        paragraphs: [
          'Export from Figma, Illustrator or InDesign with live, selectable text — never outlined fonts — in a single-column layout. Test by copying all text from the PDF into a plain editor; if it pastes scrambled or empty, simplify before applying. Your portfolio URL belongs beside your contact details, where recruiters actually look for it.',
        ],
      },
      {
        heading: 'Let the portfolio prove taste and the CV prove reliability',
        paragraphs: [
          'Use the CV for role, sector, deliverables, collaborators, deadlines, and commercial context; use the portfolio for visual quality and process. Link directly to relevant case studies rather than only a homepage. Keep the CV itself readable by software even when the portfolio is expressive.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Can the checker read an outlined-font design PDF?',
        answer:
          'It can read the page with AI vision OCR and still review content, but the report flags the missing selectable text because employer ATS parsers would extract little or nothing from that file.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-make-a-cv-ats-friendly', '/blog/common-cv-mistakes'],
  },
  'cv-review/project-manager': {
    searchIntent: 'Review a project manager CV for scope, budget and delivery evidence',
    keywordFocus: ['PMP / PRINCE2 / CSM', 'Agile / Scrum / Kanban', 'budget ownership', 'stakeholder management', 'risk mitigation', 'Jira / Asana'],
    rubricFocus: {
      title: 'Rubric focus for project managers',
      detail:
        'Work Experience must establish scale — team size, budget, duration, parallel workstreams — and predictability against schedule and budget. Skills Relevance checks methodology and tooling keywords against the delivery story you tell.',
    },
    guideSections: [
      {
        heading: 'Delivery keywords with evidence behind them',
        paragraphs: [
          'Methodology terms such as Agile, Scrum, Kanban, PRINCE2 or PMP only help when bullets show the governance you ran: sprint cadence, steering groups, RAID logs, change control. Name tools like Jira, Asana or MS Project where they supported real delivery, not as a decorative list.',
        ],
      },
      {
        heading: 'Show predictability and escalation judgement',
        paragraphs: [
          'Delivery evidence should include baseline, constraints, risks, decisions, and final variance where known. Explain how you handled slippage, scope change, and stakeholder conflict. A list of ceremonies is less persuasive than proof that you identified trouble early and protected the outcome.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'How do I present several short contract projects?',
        answer:
          'Group them under one consulting or contract employer heading with a sub-bullet per engagement, including dates, scope and outcome, so the timeline reads as continuous work rather than job-hopping.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-work-experience-on-a-cv', '/blog/how-to-improve-your-cv'],
  },
  'cv-review/customer-service': {
    searchIntent: 'Review a customer service CV for CSAT, volume, SLA and CRM evidence',
    keywordFocus: ['CSAT', 'first-contact resolution', 'ticket volume', 'SLA performance', 'Zendesk / Intercom / Freshdesk', 'de-escalation'],
    rubricFocus: {
      title: 'Rubric focus for customer service roles',
      detail:
        'Work Experience scoring rewards operational proof — contacts handled, satisfaction scores, resolution rates, help-centre content written — over soft-skill claims. Skills Relevance looks for the helpdesk and CRM platforms named in the posting.',
    },
    guideSections: [
      {
        heading: 'Turning support duties into searchable proof',
        paragraphs: [
          'Name channels (phone, email, live chat), daily volume, languages supported and the platform you worked in, such as Zendesk, Intercom, Freshdesk or Salesforce Service Cloud. Retention saves, peer training and knowledge-base articles show progression beyond answering contacts.',
        ],
      },
      {
        heading: 'Prove quality under volume',
        paragraphs: [
          'Customer service strength appears in the combination of speed, accuracy, empathy, and judgement. Pair contact volume with resolution, satisfaction, retention, or quality-assurance evidence. Mention languages, channels, vulnerable-customer handling, and knowledge-base contributions when they are genuinely part of your work.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'What if I do not know my exact CSAT score?',
        answer:
          'Use verifiable operational facts instead: contacts per shift, channels covered, escalations handled, new starters trained. Never invent a satisfaction percentage.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-work-experience-on-a-cv', '/blog/common-cv-mistakes'],
  },
  'cv-review/student': {
    searchIntent: 'Review a student CV for internships and part-time roles',
    keywordFocus: ['expected graduation date', 'relevant coursework', 'academic projects', 'society leadership', 'internship readiness'],
    rubricFocus: {
      title: 'Rubric focus for student CVs',
      detail:
        'Education and projects carry the weight that work history carries later. Structure scoring expects one clean page; Skills should group software, languages and lab or domain tools you can actually use.',
    },
    guideSections: [
      {
        heading: 'What internship recruiters scan for first',
        paragraphs: [
          'Degree, university, expected graduation month and year, and eligibility for the internship window — followed by projects with your specific contribution and tools. Part-time retail, hospitality, tutoring and society roles count when bullets show reliability, volume or responsibility rather than job titles alone.',
        ],
      },
      {
        heading: 'Turn coursework into visible capability',
        paragraphs: [
          'Name the project question, tools, team role, and result instead of listing module titles alone. Society, volunteering, tutoring, and part-time work can demonstrate reliability and communication. Keep the document to one page and make graduation timing impossible to miss.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Should a student CV include high school?',
        answer:
          'Usually not once you are at university, unless a result or award is exceptional and relevant. Use the space for projects, coursework and experience instead.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-a-professional-summary', '/blog/how-to-improve-your-cv'],
  },
  'cv-review/recent-graduate': {
    searchIntent: 'Review a recent graduate CV for the first full-time role',
    keywordFocus: ['graduate scheme readiness', 'internship impact', 'capstone project', 'degree classification', 'transferable skills'],
    rubricFocus: {
      title: 'Rubric focus for recent graduates',
      detail:
        'The checker weighs internship deliverables and capstone work as real experience, and checks that your summary names a target function instead of reading like a generic graduate profile. One page remains the standard.',
    },
    guideSections: [
      {
        heading: 'Reordering sections after graduation',
        paragraphs: [
          'With two or more substantive internships, move Experience above Education. Keep only three to five upper-level modules directly relevant to the target role, and state a strong GPA or degree classification where it helps; otherwise lead with projects and internship outcomes.',
        ],
      },
      {
        heading: 'Bridge education and employment clearly',
        paragraphs: [
          'Recent graduates should translate internships, capstones, research, and part-time work into deliverables. State the target function early, keep relevant modules selective, and remove school detail that no longer helps. The goal is not to look experienced; it is to look ready and specific.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'How long should a graduate CV be?',
        answer:
          'One full, well-structured page for most graduate roles. A second page is justified only by substantial internships, research or publications — not by larger fonts or filler.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-a-professional-summary', '/blog/common-cv-mistakes'],
  },
  'cv-review/entry-level': {
    searchIntent: 'Review an entry-level CV competing in high-volume applicant pools',
    keywordFocus: ['transferable skills', 'role keywords', 'reliability evidence', 'one-page CV', 'ATS clarity'],
    rubricFocus: {
      title: 'Rubric focus for entry-level CVs',
      detail:
        'ATS Compatibility and Structure decide high-volume screens: standard headings, one page, and terminology mirrored from postings you genuinely qualify for. Experience bullets should translate retail, hospitality or admin work into accuracy, volume and responsibility.',
    },
    guideSections: [
      {
        heading: 'Proving soft skills instead of listing them',
        paragraphs: [
          '“Team player, hard worker, fast learner” carries no weight unproven. Replace each claim with an action: trained seasonal staff, reconciled a till accurately, handled a queue at peak volume. That evidence also supplies the keywords recruiters search for.',
        ],
      },
      {
        heading: 'Reliability is a competitive advantage',
        paragraphs: [
          'Entry-level employers screen for availability, accuracy, communication, and willingness to learn. Evidence such as cash handling, shift responsibility, training others, meeting deadlines, or resolving customer issues can matter more than generic soft-skill claims. Mirror posting language only where the experience is real.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Should entry-level CVs include an objective statement?',
        answer:
          'No. Use a two-line summary naming the target role and your strongest relevant experience or training, so the reader knows immediately why you fit.',
      },
    ],
    relatedBlogPaths: ['/blog/common-cv-mistakes', '/blog/how-to-write-a-professional-summary'],
  },
  'cv-review/experienced-professional': {
    searchIntent: 'Review a mid-career or senior CV for leadership scope and concise formatting',
    keywordFocus: ['team leadership', 'budget / P&L ownership', 'strategic initiatives', 'cross-functional delivery', 'executive summary'],
    rubricFocus: {
      title: 'Rubric focus for experienced professionals',
      detail:
        'Work Experience scoring looks for scope and leverage in the last ten years — team size, budget, multi-quarter outcomes — and penalises four-page histories that bury recent leadership wins. Two clean pages is the target format.',
    },
    guideSections: [
      {
        heading: 'Compressing early career without hiding it',
        paragraphs: [
          'Give full bullets to recent roles and compress positions older than ten to twelve years into one or two lines each under an earlier-career heading. Drop coursework and early internships; lead with a three-line executive summary stating domain, scale and signature outcomes.',
        ],
      },
      {
        heading: 'Lead with leverage, not chronology',
        paragraphs: [
          'Senior CVs should show the size of the problems you owned, the people and budgets involved, and the outcomes that changed because of your decisions. Compress early roles, remove obsolete tools, and make the last decade easy to scan. Authority comes from selective evidence, not length.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'Is two pages acceptable with 15 years of experience?',
        answer:
          'Yes — two focused pages is standard for senior industry roles. Academic, medical and research CVs are the exception and follow different conventions.',
      },
    ],
    relatedBlogPaths: ['/blog/cv-vs-resume', '/blog/how-to-write-work-experience-on-a-cv'],
  },
  'cv-review/career-change': {
    searchIntent: 'Review a career-change CV that bridges past experience to a new target role',
    keywordFocus: ['transferable skills', 'bridge summary', 'relevant projects', 'retraining credentials', 'target-role keywords'],
    rubricFocus: {
      title: 'Rubric focus for career changers',
      detail:
        'Structure and Skills Relevance check whether target-role proof appears before older unrelated history: a bridge summary, relevant projects or certifications near the top, and past bullets translated into universal business outcomes with honest dates intact.',
    },
    guideSections: [
      {
        heading: 'Hybrid format: chronology plus a relevant-proof block',
        paragraphs: [
          'Avoid date-less functional CVs, which recruiters and parsers distrust. Keep reverse-chronological history, but place a Relevant Projects & Certifications section directly under your summary so the new field’s evidence is seen first, and trim unrelated roles to transferable achievements.',
        ],
      },
      {
        heading: 'Build a bridge the reader can follow',
        paragraphs: [
          'A career-change CV must answer why the move makes sense. Put retraining, projects, volunteering, or freelance proof near the top, then translate previous achievements into the language of the target field. Keep dates honest and avoid retitling old jobs to sound closer than they were.',
        ],
      },
    ],
    extraFaqs: [
      {
        question: 'How do I name the target role without misleading employers?',
        answer:
          'State the transition plainly in the summary — current background, target role, and the training or projects that support the move. Honest framing with evidence beats retitling past jobs.',
      },
    ],
    relatedBlogPaths: ['/blog/how-to-write-a-professional-summary', '/blog/cv-vs-resume'],
  },
};
