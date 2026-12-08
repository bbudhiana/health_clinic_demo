import { Link } from '@inertiajs/react';

import { CtaBand } from '@/components/site/cta-band';
import { Breadcrumb } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { TreatmentCard } from '@/components/site/treatment-card';
import { SiteLayout } from '@/layouts/site-layout';
import type { Content, Treatment } from '@/types/site';
import { value } from '@/types/site';

interface TreatmentPageProps {
    content: Content;
    treatment: Treatment;
    related: Treatment[];
}

export default function TreatmentPage({
    content,
    treatment,
    related,
}: TreatmentPageProps) {
    const paragraphs = (treatment.description || treatment.excerpt || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

    return (
        <SiteLayout
            content={content}
            title={`${treatment.title} · Lumière`}
            description={treatment.excerpt ?? undefined}
            solidHeader
        >
            <section className="bg-ivory pt-32 pb-16 md:pt-36 md:pb-24">
                <div className="shell">
                    <Breadcrumb label={treatment.category} />

                    <div className="mt-10 grid items-start gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                            {treatment.image ? (
                                <Reveal>
                                    <div className="relative">
                                        <div className="absolute -top-4 -left-4 hidden h-full w-full border border-gold/30 sm:block" />
                                        <img
                                            src={treatment.image}
                                            alt={treatment.title}
                                            className="relative aspect-[4/5] w-full object-cover"
                                        />
                                    </div>
                                </Reveal>
                            ) : null}
                        </div>

                        <div className="flex h-full flex-col justify-center lg:col-span-6">
                            <Reveal delay={100}>
                                <p className="eyebrow">{treatment.category}</p>
                                <h1 className="display mt-5 text-[clamp(3rem,5.2vw,4.8rem)]">
                                    {treatment.title}
                                </h1>
                                {treatment.excerpt ? (
                                    <p className="mt-7 max-w-lg text-[15px] leading-8 font-light text-stone">
                                        {treatment.excerpt}
                                    </p>
                                ) : null}

                                <div className="mt-10 grid max-w-md grid-cols-2 border-y border-line py-6">
                                    <div>
                                        <p className="text-[9px] tracking-[0.22em] text-stone uppercase">
                                            From
                                        </p>
                                        <p className="mt-2 font-serif text-2xl">
                                            {treatment.price ||
                                                'On consultation'}
                                        </p>
                                    </div>
                                    <div className="border-l border-line pl-8">
                                        <p className="text-[9px] tracking-[0.22em] text-stone uppercase">
                                            Duration
                                        </p>
                                        <p className="mt-2 font-serif text-2xl">
                                            {treatment.duration || 'Tailored'}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-9 flex flex-wrap gap-3">
                                    <Link href="/contact" className="btn-dark">
                                        Book this treatment
                                    </Link>
                                    <a
                                        href={`tel:${value(content, 'contact_phone').replace(/\s/g, '')}`}
                                        className="btn-outline"
                                    >
                                        Enquire
                                    </a>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-ivory pb-24 md:pb-32">
                <div className="shell grid gap-14 border-t border-line pt-16 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <p className="eyebrow">The treatment</p>
                        <div className="mt-6 space-y-6 text-[15px] leading-8 font-light text-ink-soft/85">
                            {paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                    <div className="lg:col-span-4 lg:col-start-9">
                        <div className="border border-line bg-ivory-deep/60 p-7">
                            <p className="font-serif text-2xl">Care notes</p>
                            <dl className="mt-6 space-y-4 text-[12.5px]">
                                <div className="flex justify-between gap-4 border-b border-line pb-3">
                                    <dt className="text-stone">Consultation</dt>
                                    <dd>Required for new patients</dd>
                                </div>
                                <div className="flex justify-between gap-4 border-b border-line pb-3">
                                    <dt className="text-stone">Physician</dt>
                                    <dd>Led, always</dd>
                                </div>
                                <div className="flex justify-between gap-4 border-b border-line pb-3">
                                    <dt className="text-stone">Languages</dt>
                                    <dd>English · Japanese</dd>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <dt className="text-stone">Location</dt>
                                    <dd>Ginza, Tokyo</dd>
                                </div>
                            </dl>
                            <Link
                                href="/contact"
                                className="btn-dark mt-7 w-full"
                            >
                                Request an appointment
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {related.length > 0 ? (
                <section className="bg-ivory-deep py-24">
                    <div className="shell">
                        <div className="flex items-end justify-between gap-6">
                            <h2 className="display text-[clamp(2.2rem,3.6vw,3.2rem)]">
                                Continue exploring
                            </h2>
                            <Link
                                href="/treatments"
                                className="hidden border-b border-ink/25 pb-1 text-[10px] tracking-[0.22em] uppercase hover:border-gold hover:text-gold sm:block"
                            >
                                All treatments
                            </Link>
                        </div>
                        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {related.map((item, index) => (
                                <TreatmentCard
                                    key={item.id}
                                    treatment={item}
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            <CtaBand content={content} />
        </SiteLayout>
    );
}
