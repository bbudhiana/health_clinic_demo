import { Link } from '@inertiajs/react';

import { Reveal } from '@/components/site/reveal';
import type { Content } from '@/types/site';
import { value } from '@/types/site';

export function CtaBand({ content }: { content: Content }) {
    return (
        <section className="relative overflow-hidden bg-ink text-ivory">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 80% 10%, rgba(163,130,86,0.35), transparent 50%)',
                }}
            />
            <div className="shell relative grid gap-14 py-24 md:py-32 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <Reveal>
                        <p className="eyebrow text-gold-light">
                            {value(content, 'cta_eyebrow')}
                        </p>
                        <h2 className="display mt-6 text-[clamp(2.8rem,5.2vw,4.8rem)]">
                            {value(content, 'cta_title')}
                            <br />
                            <em className="italic text-gold-light">
                                {value(content, 'cta_emphasis')}
                            </em>
                        </h2>
                    </Reveal>
                </div>
                <div className="flex flex-col justify-end lg:col-span-5">
                    <Reveal delay={120}>
                        <p className="max-w-md text-[15px] leading-8 font-light text-ivory/60">
                            {value(content, 'cta_text')}
                        </p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link href="/contact" className="btn-light">
                                Book a consultation
                            </Link>
                            <a
                                href={`tel:${value(content, 'contact_phone').replace(/\s/g, '')}`}
                                className="btn-outline-light"
                            >
                                {value(content, 'contact_phone')}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
