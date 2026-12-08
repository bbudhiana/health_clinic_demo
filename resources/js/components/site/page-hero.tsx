import { Link } from '@inertiajs/react';

import { Reveal } from '@/components/site/reveal';

interface PageHeroProps {
    eyebrow: string;
    title: string;
    emphasis?: string;
    text?: string;
    image?: string;
    note?: string;
}

export function PageHero({
    eyebrow,
    title,
    emphasis,
    text,
    image,
    note,
}: PageHeroProps) {
    return (
        <section className="relative overflow-hidden bg-ivory pt-32 pb-16 md:pt-40 md:pb-24">
            <div className="shell">
                <div className="grid items-end gap-12 lg:grid-cols-12">
                    <div className={image ? 'lg:col-span-7' : 'lg:col-span-9'}>
                        <Reveal>
                            <p className="eyebrow">{eyebrow}</p>
                            <h1 className="display mt-6 text-[clamp(3.1rem,6vw,5.8rem)]">
                                {title}
                                {emphasis ? (
                                    <>
                                        <br />
                                        <em className="text-gold italic">
                                            {emphasis}
                                        </em>
                                    </>
                                ) : null}
                            </h1>
                            {text ? (
                                <p className="mt-8 max-w-xl text-[15px] leading-8 font-light whitespace-pre-line text-stone">
                                    {text}
                                </p>
                            ) : null}
                            {note ? (
                                <p className="mt-8 text-[10px] tracking-[0.24em] text-stone/70 uppercase">
                                    {note}
                                </p>
                            ) : null}
                        </Reveal>
                    </div>
                    {image ? (
                        <div className="lg:col-span-5">
                            <Reveal delay={150}>
                                <div className="relative">
                                    <div className="absolute -top-4 -left-4 h-full w-full border border-gold/30" />
                                    <img
                                        src={image}
                                        alt=""
                                        loading="eager"
                                        className="relative aspect-[4/5] w-full object-cover grayscale-[15%]"
                                    />
                                </div>
                            </Reveal>
                        </div>
                    ) : null}
                </div>
            </div>
        </section>
    );
}

export function Breadcrumb({ label }: { label: string }) {
    return (
        <div className="flex items-center gap-3 text-[9px] tracking-[0.24em] text-stone/60 uppercase">
            <Link href="/" className="transition hover:text-ink">
                Home
            </Link>
            <span>/</span>
            <span className="text-ink/70">{label}</span>
        </div>
    );
}
