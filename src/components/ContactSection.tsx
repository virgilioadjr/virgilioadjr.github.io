import { FormEvent, useEffect, useRef, useState } from 'react';

interface ContactSectionProps {
  prefillWebsite: string;
  prefillMessage: string;
  prefillTrigger: number;
}

const MASKED_EMAIL = 'va••••7@g••••.com';
const getContactEmail = () => ['vadjr27', 'gmail.com'].join('@');
const LINKEDIN_LABEL = 'linkedin.com/in/virgilio-delfin-jr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/virgilio-delfin-jr/';

export default function ContactSection({
  prefillWebsite,
  prefillMessage,
  prefillTrigger,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'linkedin' | 'message' | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefillTrigger === 0) return;
    if (prefillWebsite) {
      setWebsite(prefillWebsite);
    }
    if (prefillMessage) {
      setMessage(prefillMessage);
    }
    setSubmitted(false);
    window.setTimeout(() => {
      messageInputRef.current?.focus();
    }, 350);
  }, [prefillWebsite, prefillMessage, prefillTrigger]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyText = async (value: string, field: 'email' | 'linkedin' | 'message') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedField(field);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedField(null);
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleOpenDraft = () => {
    const mailtoSubject = encodeURIComponent(`Website Inquiry from ${name.trim() || 'Portfolio'}`);
    const mailtoBody = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        website.trim() ? `Website: ${website.trim()}` : null,
        '',
        message.trim(),
      ]
        .filter((line) => line !== null)
        .join('\n')
    );
    window.location.href = `mailto:${getContactEmail()}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setWebsite('');
    setMessage('');
  };

  const preparedSummary = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    website.trim() ? `Website: ${website.trim()}` : '',
    `Message: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section
      id="contact"
      className="bg-light-surface py-12 sm:py-16 lg:py-section-lg px-4 sm:px-6 lg:px-page-margin"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-gutter-md">
          <span className="inline-flex w-fit items-center rounded-full bg-psi-blue-soft px-3.5 py-1.5 font-label text-label-md text-light-primary">
            Contact
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Let&apos;s Build Better Digital Experiences
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Open to opportunities where I can apply my experience in WordPress, technical support,
            website optimization, and troubleshooting to help maintain and improve digital
            experiences.
          </p>

          <div className="flex flex-col gap-3 sm:gap-gutter-sm pt-1 sm:pt-gutter-sm">
            <div className="flex items-center justify-between gap-3 sm:gap-gutter-md rounded-lg bg-light-surface-container-low p-4 sm:p-gutter-md border border-light-outline-variant/40">
              <div className="flex items-center gap-3 sm:gap-gutter-md min-w-0">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    Email · use Copy to reveal address
                  </p>
                  <span
                    className="font-title text-title-md text-light-on-surface select-none truncate block"
                    aria-label="Censored email address. Use the Copy button to copy the real email address."
                  >
                    {MASKED_EMAIL}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(getContactEmail(), 'email')}
                aria-label="Copy real email address"
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-lowest px-3 py-2 border border-light-outline-variant/50 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary hover:border-light-primary/50 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  {copiedField === 'email' ? 'check' : 'content_copy'}
                </span>
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 sm:gap-gutter-md rounded-lg bg-light-surface-container-low p-4 sm:p-gutter-md border border-light-outline-variant/40">
              <div className="flex items-center gap-3 sm:gap-gutter-md min-w-0">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  link
                </span>
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-light-on-surface-variant">LinkedIn</p>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors truncate block"
                  >
                    {LINKEDIN_LABEL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(LINKEDIN_URL, 'linkedin')}
                aria-label="Copy LinkedIn profile URL"
                className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-lowest px-3 py-2 border border-light-outline-variant/50 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary hover:border-light-primary/50 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  {copiedField === 'linkedin' ? 'check' : 'content_copy'}
                </span>
                {copiedField === 'linkedin' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            id="material-contact-form"
            onSubmit={handleSubmit}
            className="rounded-xl bg-light-surface-container-lowest p-5 sm:p-6 lg:p-gutter-xl border border-light-outline-variant/50 shadow-[0_1px_3px_rgba(25,28,35,0.08),0_8px_24px_rgba(25,28,35,0.04)] flex flex-col gap-4 sm:gap-gutter-md"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Your full name"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Email</span>
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Website URL</span>
              <input
                type="url"
                name="website"
                value={website}
                onChange={(e) => {
                  setWebsite(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="https://yourwebsite.com"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Message</span>
              <textarea
                ref={messageInputRef}
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Share your technical SEO, performance, or WordPress goals..."
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 transition-colors resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-gutter-md pt-gutter-xs">
              <span
                id="material-form-feedback"
                role="status"
                aria-live="polite"
                className={`font-body text-body-sm ${
                  submitted ? 'text-psi-green-text font-medium' : 'text-light-on-surface-variant'
                }`}
              >
                {submitted
                  ? 'Message prepared — thank you for reaching out.'
                  : 'Response within 1 business day.'}
              </span>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary-container px-6 sm:px-gutter-xl py-3 text-light-on-primary-container font-label text-label-lg shadow-[0_2px_8px_rgba(26,115,232,0.28)] transition-colors duration-state-change ease-state-change hover:bg-light-primary cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
                Send Message
              </button>
            </div>

            {submitted && (
              <div className="rounded-lg bg-light-surface-container-low p-4 sm:p-gutter-md border border-light-outline-variant/50 flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={handleOpenDraft}
                    className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container px-gutter-md py-2 font-label text-label-md text-light-on-primary-container hover:bg-light-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      mail
                    </span>
                    Open Email Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(preparedSummary, 'message')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest px-gutter-md py-2 border border-light-outline-variant/60 font-label text-label-md text-light-on-surface hover:border-light-primary/50 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {copiedField === 'message' ? 'check' : 'content_copy'}
                    </span>
                    {copiedField === 'message' ? 'Copied summary' : 'Copy message'}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  Clear form
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
