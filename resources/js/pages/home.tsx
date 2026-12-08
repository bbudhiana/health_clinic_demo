import { Link } from '@inertiajs/react';
import { useState } from 'react';

import { CtaBand } from '@/components/site/cta-band';
import { Reveal } from '@/components/site/reveal';
import { SectionHeading } from '@/components/site/section-heading';
import { TeamSection } from '@/components/site/team-section';
import { TestimonialsSection } from '@/components/site/testimonials-section';
import { TreatmentCard } from '@/components/site/treatment-card';
import { SiteLayout } from '@/layouts/site-layout';
import type {
    Content,
    Doctor,
    Faq,
    Testimonial,
    Treatment,
} from '@/types/site';
import { value } from '@/types/site';

interface HomeProps {
    content: Content;
    treatments: Treatment[];
    doctors: Doctor[];
    testimonials: Testimonial[];
    faqs: Faq[];
}

export default function Home({
    content,
    treatments,
    doctors,
    testimonials,
    faqs,
}: HomeProps) {
    const [openFaq, setOpenFaq] = useState<number | null>(faqs[0]?.id ?? null);
    const heroImage = value(content, 'hero_image');

    const stats = [1, 2, 3, 4].map((index) => ({
        value: value(content, `stat_${index}_value`),
        label: value(content, `stat_${index}_label`),
    }));

    const pillars = [1, 2, 3].map((index) => ({
        title: value(content, `pillar_${index}_title`),
        text: value(content, `pillar_${index}_text`),
    }));

    return (
        <SiteLayout content={content}>
            {/* Hero */}
            <section className="relative min-h-[100svh] overflow-hidden bg-ink">
                {heroImage ? (
                    <img
                        src={heroImage}
                        alt=""
                        className="hero-zoom absolute inset-0 h-full w-full object-cover object-[60%_35%]"
                    />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/60 to-ink/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />

                <div className="shell relative flex min-h-[100svh] flex-col justify-end pt-36 pb-20 md:pb-24">
                    <div className="fade-in-up max-w-4xl">
                        <div className="flex items-center gap-4">
                            <span className="h-px w-10 bg-gold-light/70" />
                            <p className="text-[10px] tracking-[0.32em] text-ivory/70 uppercase">
                                {value(content, 'hero_eyebrow')}
                            </p>
                        </div>
                        <h1 className="display mt-8 text-[clamp(3.3rem,7.2vw,6.8rem)] text-ivory">
                            {value(content, 'hero_title')}
                            <br />
                            <em className="text-gold-light italic">
                                {value(content, 'hero_emphasis')}
                            </em>
                        </h1>
                        <p className="mt-8 max-w-lg text-[15px] leading-8 font-light text-ivory/70">
                            {value(content, 'hero_subtitle')}
                        </p>
                        <div className="mt-10 flex flex-wrap gap-3">
                            <Link href="/contact" className="btn-light">
                                {value(content, 'hero_cta')}
                            </Link>
                            <Link
                                href="/treatments"
                                className="btn-outline-light"
                            >
                                {value(content, 'hero_cta_secondary')}
                            </Link>
                        </div>
                        <p className="mt-10 text-[9px] tracking-[0.24em] text-ivory/45 uppercase">
                            {value(content, 'hero_note')}
                        </p>
                    </div>

                    <div className="absolute right-6 bottom-24 hidden items-center gap-4 xl:flex">
                        <span className="text-[9px] tracking-[0.34em] text-ivory/45 uppercase [writing-mode:vertical-rl]">
                            Ginza · Tokyo · Est. 2014
                        </span>
                        <span className="h-16 w-px bg-ivory/25" />
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="border-b border-line bg-ivory">
                <div className="shell grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:py-16">
                    {stats.map((stat, index) => (
                        <Reveal
                            key={stat.label}
                            delay={index * 80}
                            className="border-line px-2 text-center md:border-l md:first:border-l-0"
                        >
                            <p className="font-serif text-[clamp(2.4rem,4vw,3.4rem)] leading-none text-ink">
                                {stat.value}
                            </p>
                            <p className="mt-3 text-[9px] tracking-[0.22em] text-stone uppercase">
                                {stat.label}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Introduction */}
            <section className="bg-ivory py-24 md:py-36">
                <div className="shell grid items-center gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                        <Reveal>
                            <div className="relative">
                                <div className="absolute -top-5 -left-5 hidden h-full w-full border border-gold/30 sm:block" />
                                {value(content, 'intro_image') ? (
                                    <img
                                        src={value(content, 'intro_image')}
                                        alt="Inside the clinic"
                                        loading="lazy"
                                        className="relative aspect-[4/5] w-full object-cover"
                                    />
                                ) : null}
                                <div className="absolute right-5 bottom-5 bg-ivory/95 px-6 py-5 text-center backdrop-blur">
                                    <p className="font-serif text-2xl text-gold">
                                        Est. 2014
                                    </p>
                                    <p className="mt-1 text-[8px] tracking-[0.26em] text-stone uppercase">
                                        Ginza, Tokyo
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-8">
                        <Reveal delay={100}>
                            <p className="eyebrow">
                                {value(content, 'intro_eyebrow')}
                            </p>
                            <h2 className="display mt-5 text-[clamp(2.7rem,4.4vw,4rem)]">
                                {value(content, 'intro_title')}
                                <br />
                                <em className="text-gold italic">
                                    {value(content, 'intro_emphasis')}
                                </em>
                            </h2>
                            <div className="mt-8 space-y-5 text-[14.5px] leading-8 font-light text-stone">
                                <p>{value(content, 'intro_text')}</p>
                                <p>{value(content, 'intro_secondary')}</p>
                            </div>
                            <div className="mt-9 flex items-center gap-5">
                                <span className="h-px w-10 bg-gold/60" />
                                <div>
                                    <p className="font-serif text-lg text-ink italic">
                                        {value(content, 'intro_signature')}
                                    </p>
                                    <p className="mt-0.5 text-[8.5px] tracking-[0.22em] text-stone uppercase">
                                        {value(content, 'intro_signature_role')}
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/about"
                                className="group mt-9 inline-flex items-center gap-3 border-b border-ink/25 pb-1.5 text-[10px] tracking-[0.24em] uppercase transition hover:border-gold hover:text-gold"
                            >
                                {value(content, 'intro_cta')}
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                    aria-hidden
                                >
                                    <path
                                        d="M4 12h15M13 6l6 6-6 6"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                    />
                                </svg>
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Treatments */}
            <section id="treatments" className="bg-ivory-deep py-24 md:py-32">
                <div className="shell">
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <Reveal>
                            <SectionHeading
                                eyebrow={value(content, 'treatments_eyebrow')}
                                title={value(content, 'treatments_title')}
                                emphasis={value(content, 'treatments_emphasis')}
                            />
                        </Reveal>
                        <Reveal delay={120}>
                            <div className="max-w-sm md:text-right">
                                <p className="text-[14px] leading-7 font-light text-stone">
                                    {value(content, 'treatments_intro')}
                                </p>
                                <Link
                                    href="/treatments"
                                    className="mt-6 inline-flex items-center gap-3 border-b border-ink/25 pb-1.5 text-[10px] tracking-[0.24em] uppercase transition hover:border-gold hover:text-gold"
                                >
                                    View all treatments
                                    <svg
                                        width="13"
                                        height="13"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden
                                    >
                                        <path
                                            d="M6 18L18 6M18 6H9M18 6v9"
                                            stroke="currentColor"
                                            strokeWidth="1.2"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </Reveal>
                    </div>

                    <div className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                        {treatments.slice(0, 6).map((treatment, index) => (
                            <Reveal key={treatment.id} delay={(index % 3) * 90}>
                                <TreatmentCard
                                    treatment={treatment}
                                    index={index}
                                />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Philosophy */}
            <section className="relative overflow-hidden bg-ink py-24 text-ivory md:py-36">
                <div className="shell grid gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <div className="relative">
                                {value(content, 'philosophy_image') ? (
                                    <img
                                        src={value(content, 'philosophy_image')}
                                        alt=""
                                        loading="lazy"
                                        className="aspect-[4/5] w-full object-cover opacity-90"
                                    />
                                ) : null}
                                <div className="absolute inset-0 border border-ivory/10" />
                            </div>
                        </Reveal>
                    </div>
                    <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
                        <Reveal delay={100}>
                            <p className="eyebrow text-gold-light">
                                {value(content, 'philosophy_eyebrow')}
                            </p>
                            <h2 className="display mt-5 text-[clamp(2.8rem,4.6vw,4.4rem)] text-ivory">
                                {value(content, 'philosophy_title')}
                            </h2>
                            <p className="mt-7 max-w-lg text-[15px] leading-8 font-light text-ivory/60">
                                {value(content, 'philosophy_text')}
                            </p>

                            <blockquote className="mt-10 border-l border-gold/50 pl-6">
                                <p className="font-serif text-[clamp(1.5rem,2.2vw,2rem)] leading-snug text-ivory/90 italic">
                                    “{value(content, 'philosophy_quote')}”
                                </p>
                                <footer className="mt-3 text-[9px] tracking-[0.24em] text-ivory/40 uppercase">
                                    {value(content, 'philosophy_quote_author')}
                                </footer>
                            </blockquote>

                            <div className="mt-12 space-y-0">
                                {pillars.map((pillar, index) => (
                                    <div
                                        key={pillar.title}
                                        className="grid grid-cols-[38px_1fr] gap-4 border-t border-ivory/12 py-5"
                                    >
                                        <span className="font-serif text-sm text-gold-light">
                                            0{index + 1}
                                        </span>
                                        <div>
                                            <h3 className="text-[11px] tracking-[0.2em] text-ivory uppercase">
                                                {pillar.title}
                                            </h3>
                                            <p className="mt-2 text-[12.5px] leading-6 font-light text-ivory/50">
                                                {pillar.text}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <TeamSection content={content} doctors={doctors} />
            <TestimonialsSection
                content={content}
                testimonials={testimonials}
            />

            {/* FAQ */}
            {faqs.length > 0 ? (
                <section className="bg-ivory py-24 md:py-32">
                    <div className="shell grid gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-32">
                                <Reveal>
                                    <SectionHeading
                                        eyebrow={value(content, 'faq_eyebrow')}
                                        title={value(content, 'faq_title')}
                                        intro={value(content, 'faq_intro')}
                                    />
                                    <Link
                                        href="/contact"
                                        className="mt-8 inline-flex items-center gap-3 border-b border-ink/25 pb-1.5 text-[10px] tracking-[0.24em] uppercase transition hover:border-gold hover:text-gold"
                                    >
                                        Ask our concierge
                                        <svg
                                            width="13"
                                            height="13"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            aria-hidden
                                        >
                                            <path
                                                d="M6 18L18 6M18 6H9M18 6v9"
                                                stroke="currentColor"
                                                strokeWidth="1.2"
                                            />
                                        </svg>
                                    </Link>
                                </Reveal>
                            </div>
                        </div>
                        <div className="lg:col-span-7 lg:col-start-6">
                            <div className="border-t border-line">
                                {faqs.map((faq) => {
                                    const isOpen = openFaq === faq.id;

                                    return (
                                        <div
                                            key={faq.id}
                                            className="border-b border-line"
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenFaq(
                                                        isOpen ? null : faq.id,
                                                    )
                                                }
                                                aria-expanded={isOpen}
                                                className="flex w-full items-center justify-between gap-6 py-6 text-left"
                                            >
                                                <span className="font-serif text-[21px] leading-snug font-light">
                                                    {faq.question}
                                                </span>
                                                <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line">
                                                    <span className="absolute h-px w-2.5 bg-ink" />
                                                    <span
                                                        className={`absolute h-2.5 w-px bg-ink transition-transform duration-300 ${
                                                            isOpen
                                                                ? 'scale-y-0'
                                                                : ''
                                                        }`}
                                                    />
                                                </span>
                                            </button>
                                            <div
                                                className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                                    isOpen
                                                        ? 'grid-rows-[1fr] pb-7 opacity-100'
                                                        : 'grid-rows-[0fr] opacity-0'
                                                }`}
                                            >
                                                <p className="min-h-0 max-w-xl overflow-hidden pr-10 text-[13.5px] leading-7 font-light text-stone">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>
            ) : null}

            <CtaBand content={content} />
        </SiteLayout>
    );
}
