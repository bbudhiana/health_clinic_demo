import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import type { Content } from '@/types/site';
import { value } from '@/types/site';

interface HeaderProps {
    content: Content;
    solid?: boolean;
}

export function Header({ content, solid = false }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    const isSolid = solid || scrolled || open;
    const navigation = [
        { label: value(content, 'nav_about') || 'The Clinic', href: '/about' },
        {
            label: value(content, 'nav_treatments') || 'Treatments',
            href: '/treatments',
        },
        {
            label: value(content, 'nav_team') || 'Physicians',
            href: '/about#physicians',
        },
        { label: value(content, 'nav_contact') || 'Visit', href: '/contact' },
    ];

    return (
        <>
            <header
                className={cn(
                    'fixed inset-x-0 top-0 z-50 transition-all duration-500',
                    isSolid
                        ? 'border-b border-line/80 bg-ivory/95 backdrop-blur-md'
                        : 'border-b border-transparent bg-transparent',
                )}
            >
                <div
                    className={cn(
                        'shell flex items-center justify-between transition-all duration-500',
                        isSolid ? 'h-[72px]' : 'h-[92px]',
                    )}
                >
                    <Link
                        href="/"
                        className="group flex flex-col leading-none"
                        aria-label="Lumière home"
                    >
                        <span
                            className={cn(
                                "font-serif text-[24px] tracking-[0.38em] transition-colors duration-500",
                                isSolid ? 'text-ink' : 'text-ivory',
                            )}
                        >
                            {value(content, 'site_name').toUpperCase()}
                        </span>
                        <span
                            className={cn(
                                'mt-1.5 pl-0.5 text-[7.5px] tracking-[0.4em] uppercase transition-colors duration-500',
                                isSolid ? 'text-stone' : 'text-ivory/70',
                            )}
                        >
                            Aesthetic Clinic · Ginza
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-10 lg:flex">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'group relative text-[11px] tracking-[0.22em] uppercase transition-colors duration-300',
                                    isSolid
                                        ? 'text-ink-soft hover:text-gold'
                                        : 'text-ivory/85 hover:text-ivory',
                                )}
                            >
                                {item.label}
                                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-400 group-hover:w-full" />
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-7 lg:flex">
                        <a
                            href={`tel:${value(content, 'site_phone').replace(/\s/g, '')}`}
                            className={cn(
                                'text-[11px] tracking-[0.14em] transition-colors',
                                isSolid
                                    ? 'text-stone hover:text-ink'
                                    : 'text-ivory/75 hover:text-ivory',
                            )}
                        >
                            {value(content, 'site_phone')}
                        </a>
                        <Link
                            href="/contact"
                            className={cn(
                                'btn px-6 py-3.5 text-[10px]',
                                isSolid
                                    ? 'bg-ink text-ivory hover:bg-gold'
                                    : 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink',
                            )}
                        >
                            {value(content, 'nav_cta') || 'Book now'}
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen((current) => !current)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        className={cn(
                            'flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden',
                            isSolid ? 'text-ink' : 'text-ivory',
                        )}
                    >
                        <span
                            className={cn(
                                'h-px w-6 bg-current transition-transform duration-300',
                                open && 'translate-y-[4px] rotate-45',
                            )}
                        />
                        <span
                            className={cn(
                                'h-px w-6 bg-current transition-transform duration-300',
                                open && '-translate-y-[4px] -rotate-45',
                            )}
                        />
                    </button>
                </div>
            </header>

            <div
                className={cn(
                    'fixed inset-0 z-40 bg-ivory transition-all duration-500 lg:hidden',
                    open
                        ? 'pointer-events-auto opacity-100'
                        : 'pointer-events-none opacity-0',
                )}
            >
                <div className="shell flex h-full flex-col justify-between pt-32 pb-10">
                    <nav className="flex flex-col">
                        {navigation.map((item, index) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className="flex items-baseline gap-5 border-b border-line py-5"
                            >
                                <span className="text-[9px] tracking-[0.2em] text-gold">
                                    0{index + 1}
                                </span>
                                <span className="font-serif text-4xl font-light">
                                    {item.label}
                                </span>
                            </Link>
                        ))}
                    </nav>
                    <div className="space-y-5">
                        <Link
                            href="/contact"
                            onClick={() => setOpen(false)}
                            className="btn-dark w-full"
                        >
                            {value(content, 'nav_cta') || 'Book now'}
                        </Link>
                        <p className="text-xs leading-6 tracking-wide text-stone">
                            {value(content, 'site_phone')}
                            <br />
                            {value(content, 'site_email')}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
