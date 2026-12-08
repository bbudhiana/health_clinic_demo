import { SectionHeading } from '@/components/site/section-heading';
import { Reveal } from '@/components/site/reveal';
import type { Content, Doctor } from '@/types/site';
import { value } from '@/types/site';

interface TeamSectionProps {
    content: Content;
    doctors: Doctor[];
    compact?: boolean;
}

export function TeamSection({ content, doctors, compact }: TeamSectionProps) {
    if (doctors.length === 0) {
        return null;
    }

    return (
        <section id="physicians" className="bg-ivory py-24 md:py-32">
            <div className="shell">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <SectionHeading
                            eyebrow={value(content, 'doctors_eyebrow')}
                            title={value(content, 'doctors_title')}
                        />
                    </div>
                    <div className="flex items-end lg:col-span-5">
                        <p className="max-w-md text-[15px] leading-7 font-light text-stone">
                            {value(content, 'doctors_intro')}
                        </p>
                    </div>
                </div>

                <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                    {doctors.map((doctor, index) => (
                        <Reveal key={doctor.id} delay={index * 100}>
                            <figure className="group">
                                <div className="relative overflow-hidden bg-sand">
                                    {doctor.image ? (
                                        <img
                                            src={doctor.image}
                                            alt={doctor.name}
                                            loading="lazy"
                                            className="aspect-[4/5] w-full object-cover grayscale-[45%] transition-all duration-[1.2s] group-hover:scale-[1.03] group-hover:grayscale-0"
                                        />
                                    ) : (
                                        <div className="flex aspect-[4/5] items-center justify-center font-serif text-6xl text-gold/40">
                                            {doctor.name.charAt(0)}
                                        </div>
                                    )}
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/40 to-transparent opacity-60" />
                                </div>
                                <figcaption className="pt-6">
                                    <p className="eyebrow text-[9px]">
                                        {doctor.credentials}
                                    </p>
                                    <h3 className="mt-3 font-serif text-[27px] leading-tight">
                                        {doctor.name}
                                    </h3>
                                    <p className="mt-1 text-[11px] tracking-[0.14em] text-stone uppercase">
                                        {doctor.role}
                                    </p>
                                    {!compact && doctor.bio ? (
                                        <p className="mt-4 text-[13px] leading-6 font-light text-stone/90">
                                            {doctor.bio}
                                        </p>
                                    ) : null}
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
