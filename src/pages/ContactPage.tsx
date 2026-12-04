import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { BRAND, PAGE_META, SERVICES } from '../data/studioData';
import PageSEO from '../components/PageSEO';

interface FormState {
  name: string;
  email: string;
  businessName: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || 'Canva Graphic Design';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    businessName: '',
    service: initialService,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const paramService = searchParams.get('service');
    if (paramService) {
      setForm((prev) => ({ ...prev, service: paramService }));
    }
  }, [searchParams]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your project or goals.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const serviceOptions = [
    ...SERVICES.map((s) => s.title),
    'Complete Digital Presence Package',
    'General Inquiry',
  ];

  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nBusiness / Brand: ${form.businessName || 'N/A'}\nService Interest: ${form.service}\n\nProject Details:\n${form.message}`
  );
  const mailtoSubject = encodeURIComponent(`New Studio Inquiry – ${form.service}`);

  return (
    <>
      <PageSEO meta={PAGE_META.contact} />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-14 border-b border-[#344E41]/12">
        <div className="max-w-3xl space-y-5">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Get in Touch
          </p>
          <h1 className="font-editorial font-semibold text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] text-[#344E41]">
            Let&apos;s Grow Your Business Together.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85">
            Have a business idea or looking to strengthen your online presence? Let&apos;s
            connect and explore how creative digital marketing can help your brand grow.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 border border-[#344E41]/15 bg-[#F8F7F2] p-7 sm:p-10">
            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="w-12 h-12 bg-[#344E41] text-[#F8F7F2] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="font-editorial text-3xl font-semibold text-[#344E41]">
                    Thank You, {form.name}. Your Inquiry Is Ready.
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
                    Your project brief for <strong className="font-semibold text-[#344E41]">{form.service}</strong> has been prepared. You can send it directly via your email app or message me on WhatsApp for a quick response.
                  </p>
                </div>

                <div className="bg-[#EDE6D6] p-5 space-y-2 text-xs text-[#252525]/85 border border-[#344E41]/12">
                  <p><strong className="text-[#344E41]">Email:</strong> {form.email}</p>
                  {form.businessName && (
                    <p><strong className="text-[#344E41]">Business:</strong> {form.businessName}</p>
                  )}
                  <p><strong className="text-[#344E41]">Service:</strong> {form.service}</p>
                  <p><strong className="text-[#344E41]">Message:</strong> {form.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${BRAND.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email App
                  </a>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-[#344E41]/30 text-[#344E41] hover:bg-[#EDE6D6] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        businessName: '',
                        service: initialService,
                        message: '',
                      });
                    }}
                    className="text-xs font-medium text-[#344E41] underline px-3 py-2"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1">
                  <h2 className="font-editorial text-3xl font-semibold text-[#344E41]">
                    Project Inquiry Form
                  </h2>
                  <p className="text-xs text-[#252525]/70">
                    Share a few details about your business and what you would like to build.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#344E41]">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Ayesha Rahman"
                      className="w-full px-4 py-3 text-sm bg-[#F8F7F2] border border-[#344E41]/25 text-[#252525] placeholder:text-[#252525]/40 focus:border-[#344E41] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#8B2635]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#344E41]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 text-sm bg-[#F8F7F2] border border-[#344E41]/25 text-[#252525] placeholder:text-[#252525]/40 focus:border-[#344E41] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#8B2635]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-business" className="block text-xs font-medium text-[#344E41]">
                      Business or Brand Name
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      placeholder="Optional"
                      className="w-full px-4 py-3 text-sm bg-[#F8F7F2] border border-[#344E41]/25 text-[#252525] placeholder:text-[#252525]/40 focus:border-[#344E41] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-service" className="block text-xs font-medium text-[#344E41]">
                      Service Interest
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#F8F7F2] border border-[#344E41]/25 text-[#252525] focus:border-[#344E41] focus:outline-none"
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                      {!serviceOptions.includes(form.service) && (
                        <option value={form.service}>{form.service}</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#344E41]">
                    Tell Me About Your Goals *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your business background, what you need help with, and your ideal timeline..."
                    className="w-full px-4 py-3 text-sm bg-[#F8F7F2] border border-[#344E41]/25 text-[#252525] placeholder:text-[#252525]/40 focus:border-[#344E41] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-[#8B2635]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors"
                >
                  Let&apos;s Start a Project
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Channels */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#EDE6D6] border border-[#344E41]/15 p-7 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="font-bodoni italic text-base text-[#344E41]">
                  Direct Channels
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#344E41]">
                  Connect Directly With {BRAND.name}
                </h2>
                <p className="text-sm leading-relaxed text-[#252525]/85">
                  Prefer a direct conversation? Reach out via WhatsApp, email, or connect
                  on LinkedIn and Instagram.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-5 py-4 bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors"
                >
                  <span className="inline-flex items-center gap-3 text-sm font-medium">
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="bg-[#F8F7F2] border border-[#344E41]/15 px-5 py-4 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-3 text-sm text-[#344E41] font-medium hover:underline min-w-0 truncate"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{BRAND.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#344E41] border border-[#344E41]/20 px-2.5 py-1.5 hover:bg-[#EDE6D6] transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={BRAND.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-5 py-4 bg-[#F8F7F2] border border-[#344E41]/15 text-[#344E41] hover:border-[#344E41] transition-colors"
                >
                  <span className="inline-flex items-center gap-3 text-sm font-medium">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn Profile
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-5 py-4 bg-[#F8F7F2] border border-[#344E41]/15 text-[#344E41] hover:border-[#344E41] transition-colors"
                >
                  <span className="inline-flex items-center gap-3 text-sm font-medium">
                    <Instagram className="w-4 h-4" />
                    Instagram Studio
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="border border-[#344E41]/15 bg-[#F8F7F2] p-7 space-y-2">
              <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                Who I Work With
              </h3>
              <p className="text-sm leading-relaxed text-[#252525]/80">
                Startups &middot; Small &amp; Medium Businesses &middot; Established Companies &middot; Personal Brands &middot; E-Commerce Businesses
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
