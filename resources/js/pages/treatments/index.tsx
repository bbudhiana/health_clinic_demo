import { Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import { Breadcrumb, PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { TreatmentCard } from '@/components/site/treatment-card';
import { SiteLayout } from '@/layouts/site-layout';
import type { Content, Treatment } from '@/types/site';
import { value } from '@/types/site';

interface TreatmentsProps {
    content: Content;
    treatments: Treatment[];
}

export default function Treatments({ content, treatments }: TreatmentsProps) {
    const [filter, setFilter] = useState('All');
    const categories = useMemo(
        () => ['All', ...new Set(treatments.map((item) => item.category))],
        [treatments],
    );

    const visible = useMemo(
        () =>
            filter === 'All'
                ? treatments
                : treatments.filter((item) => item.category === filter),
        [filter, treatments],
    );

    return (
        <SiteLayout
            content={content}
            title="Treatments · Lumière Aesthetic Clinic"
            description={value(content, 'treatments_intro')}
            solidHeader
        >
            <PageHero
                eyebrow={value(content, 'treatments_eyebrow')}
                title={value(content, 'treatments_title')}
                emphasis={value(content, 'treatments_emphasis')}
                text={value(content, 'treatments_intro')}
                note="Physician-led · Personalised protocols · Ginza, Tokyo"
            />

            <section className="bg-ivory pb-24 md:pb-36">
                <div className="shell">
                    <div className="mb-12">
                        <Breadcrumb label="Treatments" />
                    </div>

                    <div className="flex flex-wrap gap-2 border-y border-line py-5">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setFilter(category)}
                                className={`px-4 py-2 text-[10px] tracking-[0.18em] uppercase transition ${
                                    filter === category
                                        ? 'bg-ink text-ivory'
                                        : 'text-stone hover:text-ink'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                        <span className="ml-auto hidden items-center text-[9px] tracking-[0.2em] text-stone/60 uppercase sm:flex">
                            {visible.length} treatments
                        </span>
                    </div>

                    {visible.length > 0 ? (
                        <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                            {visible.map((treatment, index) => (
                                <Reveal
                                    key={treatment.id}
                                    delay={(index % 3) * 80}
                                >
                                    <TreatmentCard
                                        treatment={treatment}
                                        index={index}
                                    />
                                </Reveal>
                            ))}
                        </div>
                    ) : (
                        <div className="py-24 text-center">
                            <p className="font-serif text-3xl text-stone">
                                No treatments in this category yet.
                            </p>
                        </div>
                    )}

                    <div className="mt-20 flex flex-col items-center gap-5 border-t border-line pt-14 text-center">
                        <p className="font-serif text-3xl">
                            Not sure where to begin?
                        </p>
                        <p className="max-w-md text-sm leading-7 font-light text-stone">
                            Our physicians will listen first, then recommend
                            only what is right for you.
                        </p>
                        <Link href="/contact" className="btn-dark mt-2">
                            Book a consultation
                        </Link>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
