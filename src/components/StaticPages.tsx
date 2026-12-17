import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { CATEGORY_RUBRIC } from '../shared/scoring';
import { AppLink } from './AppLink';

export function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-16">
      <div className="w-10 h-0.5 bg-[#1677FF] mb-3" aria-hidden="true" />
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        About FreeCVRater
      </h1>
      <p className="mt-4 text-base sm:text-lg text-zinc-300 leading-relaxed">
        FreeCVRater was built to give every job seeker—from university students applying for their first internship to experienced professionals changing tracks—clear, honest CV feedback without paywalls or mandatory accounts.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-[#0A0D14] p-6">
          <h2 className="font-display text-lg font-bold text-white">
            Transparent 100-Point Evaluation
          </h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Every uploaded CV is scored across seven weighted pillars totaling 100 points. We never inflate scores for keyword stuffing, and we never fabricate metrics or employers when recommending bullet improvements.
          </p>
          <ul className="mt-4 space-y-2 text-xs text-zinc-300">
            {CATEGORY_RUBRIC.map((item) => (
              <li key={item.key} className="flex justify-between border-b border-white/5 pb-1.5">
                <span>{item.label}</span>
                <span className="font-mono-num text-[#3B82F6] tabular-nums">{item.maxScore} pts</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0A0D14] p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">
              Privacy-First Document Handling
            </h2>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Uploaded PDF, DOCX, and CV image files (JPG, PNG, WebP) are processed temporarily in server memory and are never stored in our database or used to build candidate profiles. To generate the analysis, the extracted text or image is sent over HTTPS to Google Gemini, Google's AI service, which processes it under Google's terms. Our server discards the file buffer as soon as your report returns.
          </p>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Because applicant tracking systems vary by employer, our ATS review focuses on concrete formatting and readability signals rather than making unrealistic pass guarantees.
          </p>
          <div className="pt-2">
            <AppLink
              to="/#cv-upload-zone"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1677FF] hover:bg-[#2584FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>Try the Free CV Analyzer</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-[#0A0D14] p-6">
          <h2 className="font-display text-lg font-bold text-white">What “free” includes</h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            The complete analysis — 100-point category score, ATS readability
            assessment, grammar corrections, bullet rewrites, prioritised
            recommendations and a downloadable PDF report — with no account,
            no email wall and no payment. Limits are practical, not hidden
            paywalls: one file up to 5 MB per analysis and fair-use rate
            limits.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0A0D14] p-6">
          <h2 className="font-display text-lg font-bold text-white">Editorial standards</h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Our guides are written for job seekers, reviewed for accuracy and
            clarity, and updated when hiring or ATS guidance changes. We do
            not publish fabricated statistics, testimonials, employer claims,
            or guaranteed interview outcomes. Advertising, if shown, is kept
            separate from our scoring rubric and editorial recommendations.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0A0D14] p-6">
          <h2 className="font-display text-lg font-bold text-white">How we build and test the guidance</h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Our method starts with the document a recruiter or parser actually
            receives. We check whether contact details, headings, dates, and
            experience survive text extraction; whether skills are supported
            by evidence; and whether the strongest relevant proof appears
            early. Examples on this site are illustrative and fictional
            unless clearly stated otherwise, and we do not present them as
            customer results.
          </p>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Guides are revised when product behaviour, file-format handling,
            or hiring conventions change. Readers can report an error or
            outdated recommendation through the contact page, and material
            corrections are reflected in the article update date.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0A0D14] p-6">
          <h2 className="font-display text-lg font-bold text-white">Limits we state plainly</h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            FreeCVRater is an automated first review, not a recruiter and not
            a guarantee. Employer ATS configurations differ, AI feedback can
            be wrong, and every suggested edit should be checked for truth
            before you submit. Our guides are written and maintained by the
            FreeCVRater Editorial Team and updated when guidance changes;
            publication and update dates appear on every article.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<'general' | 'bug' | 'privacy' | 'partnership'>('general');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error ?? 'Could not submit your message.');
      }
      setSubmittedMsg(data.message ?? 'Message received.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 pt-12 pb-16">
      <div className="w-10 h-0.5 bg-[#1677FF] mb-3" aria-hidden="true" />
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        Contact FreeCVRater
      </h1>
      <p className="mt-3 text-base text-zinc-400">
        Questions about document parsing, privacy, or requesting a new industry guide? Send us a message below. Please do not paste your CV or any passwords or API keys into this form.
      </p>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0A0D14] p-6 sm:p-8">
        {submittedMsg ? (
          <div className="text-center py-6 space-y-3" role="status">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-white">Message Sent</h2>
            <p className="text-sm text-zinc-300">{submittedMsg}</p>
            <button
              type="button"
              onClick={() => setSubmittedMsg(null)}
              className="mt-2 inline-flex items-center px-4 py-2 rounded-lg border border-white/15 text-xs font-semibold text-white hover:bg-white/5 cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) =>
                  setTopic(e.target.value as 'general' | 'bug' | 'privacy' | 'partnership')
                }
                className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white focus:border-[#1677FF] focus:outline-none"
              >
                <option value="general">General Feedback</option>
                <option value="bug">Document Upload / Parsing Issue</option>
                <option value="privacy">Privacy &amp; Data Handling</option>
                <option value="partnership">Partnerships</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="text-sm text-red-400" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1677FF] hover:bg-[#2584FF] disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
      <div className="w-10 h-0.5 bg-[#1677FF]" aria-hidden="true" />
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        Privacy Policy
      </h1>
      <p className="text-xs text-zinc-400">Last updated: 17 December 2026</p>

      <div className="space-y-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
        <p>
          FreeCVRater is designed around temporary, minimal data processing. Because CVs contain sensitive personal career information, we enforce strict handling boundaries:
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          1. How uploaded CVs are processed
        </h2>
        <p>
          When you upload a PDF, DOCX, or CV image (JPG, PNG, or WebP), the file buffer is held strictly in server RAM during text extraction or vision OCR and AI evaluation. Once the analysis response is returned to your browser, the memory buffer is cleared immediately. We do not write uploaded CVs to permanent disk storage or a public database.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          2. No public exposure &amp; no CV content logging
        </h2>
        <p>
          We do not index your analysis results in search engines (analysis views enforce noindex/nofollow headers), and we avoid logging personal CV text in server application logs.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          3. AI processing disclosure
        </h2>
        <p>
          The extracted text — or, for scanned PDFs and CV images, the document image itself — is transmitted securely over HTTPS from our backend server to the Google Gemini API solely to produce your CV evaluation, where it is processed under Google's terms. “No database storage” describes our servers; it does not mean the content never leaves them, which is why this disclosure matters. Please do not upload confidential government IDs, bank details, or sensitive third-party NDA documents inside a CV.
        </p>
      
        <h2 className="font-display text-xl font-bold text-white pt-2">
          4. Analytics and contact messages
        </h2>
        <p>
          We use Google Tag Manager and Vercel Analytics to understand
          aggregate usage such as page views and performance. These tools do
          not receive your uploaded CV. If you use the contact form, we
          receive the name, email address and message you submit so we can
          respond; do not include CV contents, passwords or API keys in
          contact messages.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          5. Cookies and advertising
        </h2>
        <p>
          FreeCVRater may display advertising served by Google AdSense.
          Google and its advertising partners may use cookies or similar
          technologies to serve, limit, measure, and personalise ads based
          on visits to this and other websites, subject to your consent and
          regional requirements. Uploaded CV files and analysis results are
          not provided to advertisers. You can learn how Google uses
          information from sites that use its services and manage ad
          personalisation through Google's privacy and ad settings. You can
          also block or delete cookies in your browser settings, although
          some site features may then work differently.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          6. Your choices
        </h2>
        <p>
          Because uploaded CVs are not stored in our database, there is no
          stored CV for us to retrieve or delete after analysis. For privacy
          questions about a contact message you sent, use the contact page
          and choose the privacy topic.
        </p>
      </div>
    </article>
  );
}

export function TermsOfServicePage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
      <div className="w-10 h-0.5 bg-[#1677FF]" aria-hidden="true" />
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        Terms of Service
      </h1>
      <p className="text-xs text-zinc-400">Last updated: 17 December 2026</p>

      <div className="space-y-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
        <h2 className="font-display text-xl font-bold text-white pt-2">
          1. Advisory nature of AI evaluations
        </h2>
        <p>
          FreeCVRater provides automated, AI-generated feedback on CV structure, ATS readability, grammar, and clarity. Evaluations are informational only and do not guarantee job interviews, ATS acceptance, or employment outcomes.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          2. Acceptable use &amp; rate limits
        </h2>
        <p>
          You agree to upload only documents you have the right to evaluate, and not to attempt automated scraping, denial-of-service abuse, or prompt-injection attacks against our endpoints.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          3. Accuracy responsibility
        </h2>
        <p>
          Always review every suggested edit before submitting your CV to an employer to confirm all dates, qualifications, and claims remain 100% truthful.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          4. Advertising and third-party services
        </h2>
        <p>
          FreeCVRater may display third-party advertising, including Google
          AdSense, to support the free service. Advertisements do not
          influence CV scores, category weighting, or editorial guidance.
          Do not click advertisements to generate revenue, use automated
          traffic, or interfere with advertising or analytics systems.
          Third-party services linked from this site operate under their own
          terms and privacy policies.
        </p>
        <h2 className="font-display text-xl font-bold text-white pt-2">
          5. Availability and changes
        </h2>
        <p>
          We may update, limit, or temporarily suspend features for
          maintenance, security, abuse prevention, or service-provider
          changes. We aim to keep the core analysis free, but we do not
          guarantee uninterrupted availability or that every document format
          will be processed successfully.
        </p>
      </div>
    </article>
  );
}

export function NotFoundPage() {
  return (
    <section className="max-w-xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="font-mono-num text-sm font-semibold text-[#3B82F6]">404</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-zinc-400">
        The page you requested does not exist or may have moved.
      </p>
      <AppLink
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#1677FF] hover:bg-[#2584FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
      >
        <span>Return to FreeCVRater Home</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </AppLink>
    </section>
  );
}
