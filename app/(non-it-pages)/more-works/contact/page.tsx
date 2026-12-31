'use client';

import { useState } from 'react';
import { NonItHero } from '@/components/non-it/NonItHero';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';
import { UnderlinedHeading } from '@/components/non-it/EditorialAccents';

export default function NonItContactPage() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('Engineering & Infrastructure');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t('Please fill in your name, email, and project details.', 'يرجى تعبئة الاسم والبريد الإلكتروني وتفاصيل المشروع.'));
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/contacts/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          fullName: name.trim(),
          email: email.trim(),
          phoneNumber: phone.trim() || undefined,
          company: company.trim() || undefined,
          services: [service],
          description: message.trim(),
          message: `[Non-IT / Contracting Inquiry - ${service}]\n\n${message.trim()}`,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const fieldErr =
          data?.errors && typeof data.errors === 'object'
            ? Object.values(data.errors)[0]
            : null;
        throw new Error((fieldErr as string) || data?.error || data?.message || 'Submission failed');
      }
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || t('Something went wrong. Please try again.', 'حدث خطأ ما، يرجى المحاولة مرة أخرى.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f5faf7] text-[#07291c]">
      <NonItHero
        eyebrowEn="05 / GET IN TOUCH"
        eyebrowAr="05 / تواصل معنا"
        titleLine1En="Request a"
        titleLine1Ar="اطلب"
        titleLine2En="Project Quote"
        titleLine2Ar="عرض سعر لمشروعك"
        descriptionEn="Share your BOQ, tender scope, engineering requirements, or manpower count. Our contracting team in Riyadh responds within one business day."
        descriptionAr="شاركنا جدول الكميات أو نطاق المشروع أو عدد الكوادر المطلوبة. يرد فريقنا الهندسي في الرياض خلال يوم عمل واحد."
        imageSrc="/images/non-it/facilities-hero-hq.jpg"
        imageAltEn="Corematrix Riyadh engineering and contracting team"
        imageAltAr="فريق كورماتريكس للهندسة والمقاولات في الرياض"
        imagePosition="object-center"
        ctaLabelEn="Get in Touch"
        ctaLabelAr="تواصل معنا"
        primaryBtnEn="Explore Engineering"
        primaryBtnAr="استكشف الهندسة"
        primaryHref="/engineering-infrastructure"
        secondaryBtnEn="View Projects"
        secondaryBtnAr="عرض المشاريع"
        secondaryHref="/projects"
      />

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Info Panel */}
            <div className="lg:col-span-5 ni-reveal">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bce3cd] bg-[#e9f8ef] px-4 py-1.5 text-xs font-bold text-[#0a7c46]">
                <span className="h-2 w-2 rounded-full bg-[#0fa35c]" aria-hidden />
                {t('Request a Quote', 'اطلب عرض سعر')}
              </span>
              <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-[#062317]">
                <UnderlinedHeading text={t("Let's Discuss Your Next Project", 'لنناقش مشروعك القادم')} variant="emerald" />
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-[#355445]">
                {t(
                  'Share your BOQ, tender scope, engineering requirements, or manpower count. Our contracting team in Riyadh responds within one business day.',
                  'شاركنا جدول الكميات أو نطاق المشروع أو عدد الكوادر المطلوبة. يرد فريقنا الهندسي في الرياض خلال يوم عمل واحد.'
                )}
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#d4e8dc] bg-white p-4 shadow-sm hover:border-[#0b8a4e] transition"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9f8ef] text-[#0b8a4e]">
                    <i className="fas fa-envelope" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#4e6b5c]">{t('Email', 'البريد الإلكتروني')}</p>
                    <p className="text-sm font-bold text-[#07291c]">{siteConfig.email}</p>
                  </div>
                </a>

                <a
                  href={siteConfig.phoneTel}
                  className="flex items-center gap-4 rounded-2xl border border-[#d4e8dc] bg-white p-4 shadow-sm hover:border-[#0b8a4e] transition"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9f8ef] text-[#0b8a4e]">
                    <i className="fas fa-phone-alt" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#4e6b5c]">{t('Phone & WhatsApp', 'الهاتف والواتساب')}</p>
                    <p className="text-sm font-bold text-[#07291c]">{siteConfig.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-[#d4e8dc] bg-white p-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9f8ef] text-[#0b8a4e]">
                    <i className="fas fa-map-marker-alt" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#4e6b5c]">{t('Riyadh Office', 'مكتب الرياض')}</p>
                    <p className="text-sm font-semibold text-[#07291c] whitespace-pre-line">
                      {t(siteConfig.location, 'الدور الأول، مكتب سوبر، شارع صعدة،\nالدريهمية، الرياض 12791')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quote Request Form */}
            <div className="lg:col-span-7 ni-reveal ni-delay-2">
              <div className="rounded-3xl border border-[#d4e8dc] bg-white p-6 sm:p-10 shadow-xl shadow-[#0b8a4e]/5">
                {submitted ? (
                  <div className="py-12 text-center">
                    <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0b8a4e] text-2xl text-white">
                      <i className="fas fa-check" />
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-[#07291c]">
                      {t('Inquiry Received!', 'تم استلام طلبك بنجاح!')}
                    </h2>
                    <p className="mt-2 text-sm text-[#425e50]">
                      {t(
                        'Thank you for reaching out. Our engineering and contracting team will contact you shortly.',
                        'شكراً لتواصلك معنا. سيتواصل معك فريق الهندسة والمقاولات في أقرب وقت.'
                      )}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-[#2b4a3b]">
                          {t('Full Name *', 'الاسم الكامل *')}
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t('Your name', 'اسمك الكامل')}
                          className="w-full rounded-xl border border-[#cfe1d7] bg-[#f8fbf9] px-4 py-3 text-sm text-[#07291c] focus:border-[#0b8a4e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b8a4e]/20"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-[#2b4a3b]">
                          {t('Work Email *', 'البريد الإلكتروني للعمل *')}
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-[#cfe1d7] bg-[#f8fbf9] px-4 py-3 text-sm text-[#07291c] focus:border-[#0b8a4e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b8a4e]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-[#2b4a3b]">
                          {t('Phone / WhatsApp', 'الهاتف / واتساب')}
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+966 5X XXX XXXX"
                          className="w-full rounded-xl border border-[#cfe1d7] bg-[#f8fbf9] px-4 py-3 text-sm text-[#07291c] focus:border-[#0b8a4e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b8a4e]/20"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-[#2b4a3b]">
                          {t('Company Name', 'اسم الشركة')}
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={t('Company or organization', 'اسم الشركة أو الجهة')}
                          className="w-full rounded-xl border border-[#cfe1d7] bg-[#f8fbf9] px-4 py-3 text-sm text-[#07291c] focus:border-[#0b8a4e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b8a4e]/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#2b4a3b]">
                        {t('Division / Scope', 'القسم / نطاق العمل')}
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-[#cfe1d7] bg-[#f8fbf9] px-4 py-3 text-sm text-[#07291c] focus:border-[#0b8a4e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b8a4e]/20"
                      >
                        <option value="Engineering & Infrastructure">{t('Engineering & Infrastructure', 'الهندسة والبنية التحتية')}</option>
                        <option value="Civil & Structural Works">{t('Civil & Structural Works', 'الأعمال المدنية والإنشائية')}</option>
                        <option value="Mechanical & Piping Works">{t('Mechanical & Piping Works', 'الأعمال الميكانيكية والأنابيب')}</option>
                        <option value="Electrical, Instrumentation & MEP">{t('Electrical, Instrumentation & MEP', 'الكهرباء والأجهزة الدقيقة و MEP')}</option>
                        <option value="Telecom Infrastructure">{t('Telecom Infrastructure', 'البنية التحتية للاتصالات')}</option>
                        <option value="Facilities & Manpower">{t('Facilities & Manpower', 'المرافق والقوى العاملة')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#2b4a3b]">
                        {t('Project Details *', 'تفاصيل المشروع *')}
                      </label>
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t(
                          'Describe the scope, location, timeline, or required manpower count...',
                          'اشرح نطاق العمل والموقع والجدول الزمني أو أعداد القوى العاملة المطلوبة...'
                        )}
                        className="w-full rounded-xl border border-[#cfe1d7] bg-[#f8fbf9] px-4 py-3 text-sm text-[#07291c] focus:border-[#0b8a4e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0b8a4e]/20"
                      />
                    </div>

                    {error && (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-full bg-[#0b8a4e] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0b8a4e]/25 hover:bg-[#086c3d] disabled:opacity-60 transition cursor-pointer"
                    >
                      {submitting
                        ? t('Sending Inquiry...', 'جاري إرسال الطلب...')
                        : t('Submit Request', 'إرسال الطلب')}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
