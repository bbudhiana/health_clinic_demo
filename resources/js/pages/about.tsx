import { CtaBand } from '@/components/site/cta-band';
import { PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { SectionHeading } from '@/components/site/section-heading';
import { TeamSection } from '@/components/site/team-section';
import { TestimonialsSection } from '@/components/site/testimonials-section';
import { SiteLayout } from '@/layouts/site-layout';
import type { Content, Doctor, Testimonial } from '@/types/site';
import { value } from '@/types/site';

interface AboutProps {
    content: Content;
    doctors: Doctor[];
    testimonials: Testimonial[];
}

export default function About({ content, doctors, testimonials }: AboutProps) {
    const values = [1, 2, 3].map((index) => ({
        title: value(content, `value_${index}_title`),
        text: value(content, `value_${index}_text`),
    }));

    return (
        <SiteLayout
            content={content}
            title="The Clinic · Lumière"
            description={value(content, 'about_text')}
            solidHeader
        >
            <PageHero
                eyebrow={value(content, 'about_eyebrow')}
                title={value(content, 'about_title')}
                emphasis={value(content, 'about_emphasis')}
                text={value(content, 'about_text')}
                image={value(content, 'about_image')}
                note="Ginza, Tokyo · Founded 2014"
            />

            <section className="bg-ivory py-20 md:py-28">
                <div className="shell grid items-center gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <p className="eyebrow">Our story</p>
                            <h2 className="display mt-5 text-[clamp(2.5rem,4vw,3.6rem)]">
                                {value(content, 'story_title')}
                            </h2>
                        </Reveal>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <Reveal delay={100}>
                            <div className="space-y-5 text-[15px] leading-8 font-light text-stone">
                                <p>{value(content, 'story_text')}</p>
                                <p>{value(content, 'story_text_secondary')}</p>
                            </div>
                            {value(content, 'story_image') ? (
                                <img
                                    src={value(content, 'story_image')}
                                    alt="The clinic"
                                    loading="lazy"
                                    className="mt-10 aspect-[16/10] w-full object-cover"
                                />
                            ) : null}
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="bg-ivory-deep py-24 md:py-32">
                <div className="shell">
                    <Reveal>
                        <SectionHeading
                            eyebrow="What guides us"
                            title="Three quiet"
                            emphasis="convictions"
                            align="center"
                        />
                    </Reveal>
                    <div className="mt-16 grid gap-10 md:grid-cols-3">
                        {values.map((item, index) => (
                            <Reveal key={item.title} delay={index * 100}>
                                <div className="border-t border-line pt-7">
                                    <span className="font-serif text-sm text-gold">
                                        0{index + 1}
                                    </span>
                                    <h3 className="mt-5 font-serif text-[28px] leading-tight">
                                        {item.title}
                                    </h3>
                                    <p className="mt-4 text-[13.5px] leading-7 font-light text-stone">
                                        {item.text}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <TeamSection content={content} doctors={doctors} />

            <section className="relative overflow-hidden bg-ink py-24 text-ivory md:py-32">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 20% 80%, rgba(163,130,86,0.4), transparent 55%)',
                    }}
                />
                <div className="shell relative max-w-4xl text-center">
                    <Reveal>
                        <p className="eyebrow text-gold-light">
                            A note from our founder
                        </p>
                        <blockquote className="display mt-7 text-[clamp(2rem,4vw,3.4rem)] leading-[1.18] text-ivory">
                            “{value(content, 'about_quote')}”
                        </blockquote>
                        <p className="mt-8 text-[10px] tracking-[0.26em] text-ivory/45 uppercase">
                            {value(content, 'about_quote_author')}
                        </p>
                    </Reveal>
                </div>
            </section>

            <TestimonialsSection
                content={content}
                testimonials={testimonials}
            />
            <CtaBand content={content} />
        </SiteLayout>
    );
}
