import { useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { SiteLayout } from '@/layouts/site-layout';
import type { Content, Treatment } from '@/types/site';
import { value } from '@/types/site';

interface ContactProps {
    content: Content;
    treatments: Treatment[];
}

export default function Contact({ content, treatments }: ContactProps) {
    const page = usePage();
    const flash = (
        page.props as unknown as { flash?: { success?: string | null } }
    ).flash;

    const form = useForm({
        name: '',
        email: '',
        phone: '',
        treatment: '',
        preferred_date: '',
        message: '',
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/appointments', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <SiteLayout
            content={content}
            title="Visit & Book · Lumière"
            description={value(content, 'contact_text')}
            solidHeader
        >
            <PageHero
                eyebrow={value(content, 'contact_eyebrow')}
                title={value(content, 'contact_title')}
                text={value(content, 'contact_text')}
                note={`${value(content, 'contact_phone')} · ${value(content, 'contact_email')}`}
            />

            <section className="bg-ivory pb-24 md:pb-32">
                <div className="shell grid gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <Reveal>
                            <div className="space-y-10 border-t border-line pt-10">
                                <div>
                                    <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                                        Address
                                    </p>
                                    <address className="mt-4 text-[14.5px] leading-7 font-light whitespace-pre-line text-ink-soft not-italic">
                                        {value(content, 'contact_address')}
                                    </address>
                                    <p className="mt-3 max-w-sm text-[12.5px] leading-6 font-light text-stone">
                                        {value(content, 'contact_directions')}
                                    </p>
                                </div>

                                <div className="grid gap-8 sm:grid-cols-2">
                                    <div>
                                        <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                                            Telephone
                                        </p>
                                        <a
                                            href={`tel:${value(content, 'contact_phone').replace(/\s/g, '')}`}
                                            className="mt-4 block text-[14px] font-light hover:text-gold"
                                        >
                                            {value(content, 'contact_phone')}
                                        </a>
                                    </div>
                                    <div>
                                        <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                                            Email
                                        </p>
                                        <a
                                            href={`mailto:${value(content, 'contact_email')}`}
                                            className="mt-4 block text-[14px] font-light break-all hover:text-gold"
                                        >
                                            {value(content, 'contact_email')}
                                        </a>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                                        Hours
                                    </p>
                                    <ul className="mt-4 space-y-2 text-[13px] font-light text-ink-soft">
                                        <li>
                                            {value(content, 'hours_weekday')}
                                        </li>
                                        <li>
                                            {value(content, 'hours_saturday')}
                                        </li>
                                        <li className="text-stone">
                                            {value(content, 'hours_sunday')}
                                        </li>
                                    </ul>
                                </div>

                                {value(content, 'contact_map_url') ? (
                                    <div className="overflow-hidden border border-line">
                                        <iframe
                                            title="Clinic location map"
                                            src={value(
                                                content,
                                                'contact_map_url',
                                            )}
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            className="h-64 w-full grayscale-[35%]"
                                        />
                                    </div>
                                ) : null}
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-7">
                        <Reveal delay={100}>
                            <div className="border border-line bg-white/55 p-7 md:p-10">
                                <p className="eyebrow">
                                    Request an appointment
                                </p>
                                <h2 className="mt-4 font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-tight">
                                    Tell us a little about you
                                </h2>
                                <p className="mt-3 text-[12.5px] leading-6 font-light text-stone">
                                    {value(content, 'contact_response_time')}
                                </p>

                                {flash?.success ? (
                                    <div className="mt-6 border-l-2 border-gold bg-ivory-deep px-5 py-4 text-[12.5px] leading-6 text-ink-soft">
                                        {flash.success}
                                    </div>
                                ) : null}

                                <form
                                    onSubmit={submit}
                                    className="mt-8 grid gap-5 sm:grid-cols-2"
                                >
                                    <label className="block">
                                        <span className="field-label">
                                            Full name *
                                        </span>
                                        <input
                                            value={form.data.name}
                                            onChange={(event) =>
                                                form.setData(
                                                    'name',
                                                    event.target.value,
                                                )
                                            }
                                            className="field"
                                            placeholder="Your name"
                                            required
                                        />
                                        {form.errors.name ? (
                                            <span className="mt-1 block text-[10px] text-red-700">
                                                {form.errors.name}
                                            </span>
                                        ) : null}
                                    </label>

                                    <label className="block">
                                        <span className="field-label">
                                            Email *
                                        </span>
                                        <input
                                            type="email"
                                            value={form.data.email}
                                            onChange={(event) =>
                                                form.setData(
                                                    'email',
                                                    event.target.value,
                                                )
                                            }
                                            className="field"
                                            placeholder="you@example.com"
                                            required
                                        />
                                        {form.errors.email ? (
                                            <span className="mt-1 block text-[10px] text-red-700">
                                                {form.errors.email}
                                            </span>
                                        ) : null}
                                    </label>

                                    <label className="block">
                                        <span className="field-label">
                                            Phone
                                        </span>
                                        <input
                                            value={form.data.phone}
                                            onChange={(event) =>
                                                form.setData(
                                                    'phone',
                                                    event.target.value,
                                                )
                                            }
                                            className="field"
                                            placeholder="+81"
                                        />
                                    </label>

                                    <label className="block">
                                        <span className="field-label">
                                            Preferred date
                                        </span>
                                        <input
                                            type="date"
                                            value={form.data.preferred_date}
                                            min={new Date()
                                                .toISOString()
                                                .slice(0, 10)}
                                            onChange={(event) =>
                                                form.setData(
                                                    'preferred_date',
                                                    event.target.value,
                                                )
                                            }
                                            className="field"
                                        />
                                    </label>

                                    <label className="block sm:col-span-2">
                                        <span className="field-label">
                                            Treatment of interest
                                        </span>
                                        <select
                                            value={form.data.treatment}
                                            onChange={(event) =>
                                                form.setData(
                                                    'treatment',
                                                    event.target.value,
                                                )
                                            }
                                            className="field"
                                        >
                                            <option value="">
                                                Not sure yet
                                            </option>
                                            {treatments.map((treatment) => (
                                                <option
                                                    key={treatment.id}
                                                    value={treatment.title}
                                                >
                                                    {treatment.title}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label className="block sm:col-span-2">
                                        <span className="field-label">
                                            Message
                                        </span>
                                        <textarea
                                            value={form.data.message}
                                            onChange={(event) =>
                                                form.setData(
                                                    'message',
                                                    event.target.value,
                                                )
                                            }
                                            rows={4}
                                            className="field resize-none"
                                            placeholder="Anything we should know before we meet?"
                                        />
                                    </label>

                                    <div className="sm:col-span-2">
                                        <button
                                            type="submit"
                                            disabled={form.processing}
                                            className="btn-dark w-full disabled:opacity-50"
                                        >
                                            {form.processing
                                                ? 'Sending…'
                                                : 'Request consultation'}
                                        </button>
                                        <p className="mt-4 text-center text-[9px] tracking-[0.1em] text-stone/70">
                                            {value(
                                                content,
                                                'contact_form_note',
                                            )}
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
}
