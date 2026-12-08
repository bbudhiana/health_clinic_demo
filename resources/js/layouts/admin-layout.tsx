import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';

import {
    IconBell,
    IconDashboard,
    IconExternal,
    IconGear,
    IconHelp,
    IconInbox,
    IconInfo,
    IconLeaf,
    IconLogout,
    IconMenu,
    IconPage,
    IconPin,
    IconSparkle,
    IconStar,
    IconUsers,
} from '@/components/admin/icons';
import { cn } from '@/lib/utils';

interface AdminLayoutProps {
    active: string;
    title: string;
    subtitle?: string;
    icon?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
}

interface NavItem {
    key: string;
    label: string;
    href: string;
    icon: ReactNode;
    badge?: number;
}

export function AdminLayout({
    active,
    title,
    subtitle,
    icon,
    actions,
    children,
}: AdminLayoutProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [userOpen, setUserOpen] = useState(false);
    const [toast, setToast] = useState<string | null>(null);

    const page = usePage();
    const props = page.props as unknown as {
        auth?: { user?: { name: string; email: string } | null };
        flash?: { success?: string | null };
        admin?: { newEnquiries?: number };
    };

    const user = props.auth?.user;
    const newEnquiries = props.admin?.newEnquiries ?? 0;

    useEffect(() => {
        if (props.flash?.success) {
            setToast(props.flash.success);
            const timer = window.setTimeout(() => setToast(null), 4200);

            return () => window.clearTimeout(timer);
        }
    }, [props.flash?.success]);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    const groups: { label: string; items: NavItem[] }[] = [
        {
            label: 'Menu',
            items: [
                {
                    key: 'dashboard',
                    label: 'Dashboard',
                    href: '/admin',
                    icon: <IconDashboard />,
                },
            ],
        },
        {
            label: 'Content',
            items: [
                {
                    key: 'content:home',
                    label: 'Homepage',
                    href: '/admin/content/home',
                    icon: <IconPage />,
                },
                {
                    key: 'content:about',
                    label: 'About page',
                    href: '/admin/content/about',
                    icon: <IconInfo />,
                },
                {
                    key: 'content:contact',
                    label: 'Contact & visit',
                    href: '/admin/content/contact',
                    icon: <IconPin />,
                },
                {
                    key: 'content:general',
                    label: 'Site settings',
                    href: '/admin/content/general',
                    icon: <IconGear />,
                },
                {
                    key: 'content:chatbot',
                    label: 'AI concierge',
                    href: '/admin/content/chatbot',
                    icon: <IconSparkle />,
                },
            ],
        },
        {
            label: 'Collections',
            items: [
                {
                    key: 'resources:treatments',
                    label: 'Treatments',
                    href: '/admin/treatments',
                    icon: <IconLeaf />,
                },
                {
                    key: 'resources:doctors',
                    label: 'Physicians',
                    href: '/admin/doctors',
                    icon: <IconUsers />,
                },
                {
                    key: 'resources:testimonials',
                    label: 'Testimonials',
                    href: '/admin/testimonials',
                    icon: <IconStar />,
                },
                {
                    key: 'resources:faqs',
                    label: 'FAQs',
                    href: '/admin/faqs',
                    icon: <IconHelp />,
                },
            ],
        },
        {
            label: 'Inbox',
            items: [
                {
                    key: 'inbox',
                    label: 'Enquiries',
                    href: '/admin/inbox',
                    icon: <IconInbox />,
                    badge: newEnquiries,
                },
            ],
        },
    ];

    const sidebar = (
        <div className="flex h-full flex-col bg-white">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 px-5">
                <Link href="/admin" className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-serif text-[15px] text-ivory">
                        L
                    </span>
                    <span>
                        <span className="block font-serif text-[17px] leading-none tracking-[0.18em] text-slate-800">
                            LUMIÈRE
                        </span>
                        <span className="mt-1 block text-[8px] tracking-[0.18em] text-slate-400 uppercase">
                            Clinic studio
                        </span>
                    </span>
                </Link>
                <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
                    aria-label="Close menu"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            strokeWidth="1.6"
                        />
                    </svg>
                </button>
            </div>

            <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-5">
                {groups.map((group) => (
                    <div key={group.label} className="mb-6 last:mb-0">
                        <p className="px-3 pb-2 text-[9.5px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
                            {group.label}
                        </p>
                        <div className="space-y-0.5">
                            {group.items.map((item) => {
                                const isActive = active === item.key;

                                return (
                                    <Link
                                        key={item.key}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={cn(
                                            'group flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-[12.5px] transition',
                                            isActive
                                                ? 'border-azure-500 bg-azure-50 font-medium text-azure-700'
                                                : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'flex h-[18px] w-[18px] items-center justify-center',
                                                isActive
                                                    ? 'text-azure-600'
                                                    : 'text-slate-400 group-hover:text-slate-500',
                                            )}
                                        >
                                            {item.icon}
                                        </span>
                                        <span className="flex-1">
                                            {item.label}
                                        </span>
                                        {item.badge ? (
                                            <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] leading-none font-semibold text-white">
                                                {item.badge}
                                            </span>
                                        ) : null}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="shrink-0 border-t border-slate-200/80 p-3">
                <a
                    href="/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12.5px] text-slate-600 transition hover:bg-slate-50"
                >
                    <IconExternal size={17} className="text-slate-400" />
                    View website
                </a>
                <div className="mt-2 rounded-lg bg-slate-50 p-3">
                    <p className="text-[11px] font-medium text-slate-700">
                        Need a hand?
                    </p>
                    <p className="mt-1 text-[10.5px] leading-4 text-slate-500">
                        Every word and image on the site is editable here.
                    </p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f4f6fb] font-sans text-slate-800">
            <aside className="fixed inset-y-0 left-0 z-50 hidden w-[252px] border-r border-slate-200/80 lg:block">
                {sidebar}
            </aside>

            {mobileOpen ? (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Close menu"
                        onClick={() => setMobileOpen(false)}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                    />
                    <aside className="relative h-full w-[270px] border-r border-slate-200/80 shadow-2xl">
                        {sidebar}
                    </aside>
                </div>
            ) : null}

            <div className="lg:pl-[252px]">
                <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
                    <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-8">
                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setMobileOpen(true)}
                                className="rounded-md p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                                aria-label="Open menu"
                            >
                                <IconMenu />
                            </button>
                            <div className="hidden items-center gap-2 text-[11px] text-slate-400 sm:flex">
                                <span>Studio</span>
                                <span className="text-slate-300">/</span>
                                <span className="font-medium text-slate-600">
                                    {title}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2">
                            <Link
                                href="/admin/inbox"
                                aria-label="Enquiries inbox"
                                className="relative rounded-lg p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                            >
                                <IconBell size={19} />
                                {newEnquiries > 0 ? (
                                    <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[8px] font-semibold text-white">
                                        {newEnquiries}
                                    </span>
                                ) : null}
                            </Link>

                            <div className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" />

                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setUserOpen((current) => !current)
                                    }
                                    className="flex items-center gap-2.5 rounded-lg p-1.5 pr-2 transition hover:bg-slate-100"
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-azure-100 text-[11px] font-semibold text-azure-700">
                                        {(user?.name ?? 'A')
                                            .split(' ')
                                            .map((part) => part.charAt(0))
                                            .slice(0, 2)
                                            .join('')}
                                    </span>
                                    <span className="hidden text-left md:block">
                                        <span className="block text-[11.5px] leading-tight font-medium text-slate-700">
                                            {user?.name ?? 'Administrator'}
                                        </span>
                                        <span className="mt-0.5 block text-[9.5px] text-slate-400">
                                            Clinic administrator
                                        </span>
                                    </span>
                                </button>

                                {userOpen ? (
                                    <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-xl">
                                        <div className="border-b border-slate-100 px-4 py-2.5">
                                            <p className="truncate text-[11px] text-slate-500">
                                                {user?.email}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.post('/admin/logout')
                                            }
                                            className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-[12px] text-slate-600 transition hover:bg-slate-50"
                                        >
                                            <IconLogout size={15} />
                                            Sign out
                                        </button>
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="px-4 py-6 md:px-8 md:py-8">
                    <div className="mx-auto max-w-[1220px]">
                        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-azure-100 bg-azure-50 text-azure-600 sm:flex">
                                    {icon ?? <IconDashboard size={20} />}
                                </span>
                                <div>
                                    <h1 className="text-[21px] leading-tight font-semibold tracking-[-0.01em] text-slate-800">
                                        {title}
                                    </h1>
                                    {subtitle ? (
                                        <p className="mt-1.5 max-w-2xl text-[11.5px] leading-5 text-slate-500">
                                            {subtitle}
                                        </p>
                                    ) : null}
                                </div>
                            </div>
                            {actions ? (
                                <div className="flex flex-wrap items-center gap-2">
                                    {actions}
                                </div>
                            ) : null}
                        </div>

                        {children}
                    </div>
                </main>
            </div>

            {toast ? (
                <div className="fixed top-20 right-4 z-[60] flex items-center gap-3 rounded-lg border border-emerald-200 bg-white px-4 py-3 text-[12px] text-slate-700 shadow-lg md:right-8">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M5 12.5l4.5 4.5L19 7.5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                    {toast}
                </div>
            ) : null}
        </div>
    );
}
