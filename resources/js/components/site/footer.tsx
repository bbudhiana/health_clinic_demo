import { Link } from '@inertiajs/react';

import type { Content } from '@/types/site';
import { value } from '@/types/site';

export function Footer({ content }: { content: Content }) {
    const socials = [
        { label: 'Instagram', href: value(content, 'instagram_url') },
        { label: 'Facebook', href: value(content, 'facebook_url') },
        { label: 'LINE', href: value(content, 'line_url') },
    ].filter((item) => item.href);

    return (
        <footer className="bg-ink text-ivory">
            <div className="shell pt-20 pb-10">
                <div className="grid gap-14 border-b border-ivory/12 pb-16 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <p className="font-serif text-[34px] tracking-[0.34em]">
                            {value(content, 'site_name').toUpperCase()}
                        </p>
                        <p className="mt-3 text-[9px] tracking-[0.36em] text-ivory/45 uppercase">
                            {value(content, 'site_tagline')}
                        </p>
                        <p className="mt-8 max-w-sm text-sm leading-7 font-light text-ivory/55">
                            {value(content, 'footer_text')}
                        </p>
                        <div className="mt-8 flex gap-5">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="border-b border-ivory/25 pb-1 text-[9px] tracking-[0.24em] text-ivory/60 uppercase transition hover:border-gold hover:text-gold"
                                >
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-2 lg:col-start-7">
                        <p className="text-[9px] tracking-[0.28em] text-gold uppercase">
                            Explore
                        </p>
                        <ul className="mt-6 space-y-3.5 text-sm font-light text-ivory/60">
                            <li>
                                <Link
                                    href="/about"
                                    className="hover:text-ivory"
                                >
                                    The clinic
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/treatments"
                                    className="hover:text-ivory"
                                >
                                    Treatments
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about#physicians"
                                    className="hover:text-ivory"
                                >
                                    Physicians
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="hover:text-ivory"
                                >
                                    Visit & book
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="lg:col-span-4">
                        <p className="text-[9px] tracking-[0.28em] text-gold uppercase">
                            Visit
                        </p>
                        <address className="mt-6 text-sm leading-7 font-light whitespace-pre-line text-ivory/60 not-italic">
                            {value(content, 'contact_address')}
                        </address>
                        <div className="mt-5 space-y-1.5 text-sm font-light text-ivory/60">
                            <p>
                                <a
                                    href={`tel:${value(content, 'contact_phone').replace(/\s/g, '')}`}
                                    className="hover:text-ivory"
                                >
                                    {value(content, 'contact_phone')}
                                </a>
                            </p>
                            <p>
                                <a
                                    href={`mailto:${value(content, 'contact_email')}`}
                                    className="hover:text-ivory"
                                >
                                    {value(content, 'contact_email')}
                                </a>
                            </p>
                        </div>
                        <div className="mt-5 space-y-1 text-xs leading-6 text-ivory/40">
                            <p>{value(content, 'hours_weekday')}</p>
                            <p>{value(content, 'hours_saturday')}</p>
                            <p>{value(content, 'hours_sunday')}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4 pt-8 text-[10px] tracking-[0.16em] text-ivory/30 uppercase md:flex-row md:items-center md:justify-between">
                    <p>{value(content, 'footer_copyright')}</p>
                    <div className="flex gap-6">
                        <Link
                            href="/admin/login"
                            className="hover:text-ivory/70"
                        >
                            Studio access
                        </Link>
                        <span>Privacy · Terms</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
