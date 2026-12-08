import { Reveal } from '@/components/site/reveal';
import { SectionHeading } from '@/components/site/section-heading';
import type { Content, Testimonial } from '@/types/site';
import { value } from '@/types/site';

interface TestimonialsSectionProps {
    content: Content;
    testimonials: Testimonial[];
}

export function TestimonialsSection({
    content,
    testimonials,
}: TestimonialsSectionProps) {
    if (testimonials.length === 0) {
        return null;
    }

    return (
        <section className="bg-ivory-deep py-24 md:py-32">
            <div className="shell">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <SectionHeading
                            eyebrow={value(content, 'testimonials_eyebrow')}
                            title={value(content, 'testimonials_title')}
                        />
                    </div>
                    <div className="flex items-end lg:col-span-5">
                        <p className="max-w-sm text-[15px] leading-7 font-light text-stone">
                            {value(content, 'testimonials_intro')}
                        </p>
                    </div>
                </div>

                <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
                    {testimonials.map((testimonial, index) => (
                        <Reveal key={testimonial.id} delay={index * 80}>
                            <figure className="border-t border-line pt-8">
                                <div className="flex items-center gap-2 text-gold">
                                    {Array.from({
                                        length: Math.max(
                                            1,
                                            Math.min(5, testimonial.rating),
                                        ),
                                    }).map((_, starIndex) => (
                                        <svg
                                            key={starIndex}
                                            width="11"
                                            height="11"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            aria-hidden
                                        >
                                            <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9L12 2.6z" />
                                        </svg>
                                    ))}
                                </div>
                                <blockquote className="mt-6 font-serif text-[clamp(1.45rem,2vw,1.85rem)] leading-[1.45] font-light text-ink-soft">
                                    “{testimonial.quote}”
                                </blockquote>
                                <figcaption className="mt-7 flex items-center gap-4">
                                    {testimonial.image ? (
                                        <img
                                            src={testimonial.image}
                                            alt=""
                                            loading="lazy"
                                            className="h-10 w-10 rounded-full object-cover grayscale"
                                        />
                                    ) : (
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 font-serif text-sm text-gold">
                                            {testimonial.name.charAt(0)}
                                        </span>
                                    )}
                                    <span>
                                        <span className="block text-[11px] tracking-[0.18em] uppercase">
                                            {testimonial.name}
                                        </span>
                                        <span className="mt-1 block text-[10px] tracking-[0.12em] text-stone uppercase">
                                            {testimonial.treatment}
                                        </span>
                                    </span>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
