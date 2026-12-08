import { Link } from '@inertiajs/react';

import { AreaChart } from '@/components/admin/area-chart';
import {
    IconArrowUpRight,
    IconChat,
    IconExternal,
    IconInbox,
    IconLeaf,
    IconPlus,
    IconStar,
} from '@/components/admin/icons';
import { AdminLayout } from '@/layouts/admin-layout';
import type { Appointment, ChatSession } from '@/types/site';

interface DashboardProps {
    stats: {
        new_enquiries: number;
        treatments: number;
        testimonials: number;
        conversations: number;
    };
    chart: { label: string; value: number }[];
    appointments: Appointment[];
    chats: ChatSession[];
}

const statusStyles: Record<Appointment['status'], string> = {
    new: 'bg-azure-50 text-azure-700',
    contacted: 'bg-amber-50 text-amber-700',
    confirmed: 'bg-emerald-50 text-emerald-700',
    closed: 'bg-slate-100 text-slate-500',
};

const statusDots: Record<Appointment['status'], string> = {
    new: 'border-azure-500 bg-white',
    contacted: 'border-amber-500 bg-amber-500',
    confirmed: 'border-emerald-500 bg-emerald-500',
    closed: 'border-slate-300 bg-slate-300',
};

function formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default function Dashboard({
    stats,
    chart,
    appointments,
    chats,
}: DashboardProps) {
    const metrics = [
        {
            label: 'New enquiries',
            value: stats.new_enquiries,
            note: 'Awaiting a reply',
            icon: <IconInbox size={20} />,
            tone: 'bg-azure-50 text-azure-600',
        },
        {
            label: 'AI conversations',
            value: stats.conversations,
            note: 'Concierge chats',
            icon: <IconChat size={20} />,
            tone: 'bg-rose-50 text-rose-500',
        },
        {
            label: 'Active treatments',
            value: stats.treatments,
            note: 'Published on site',
            icon: <IconLeaf size={20} />,
            tone: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Testimonials',
            value: stats.testimonials,
            note: 'Visible reviews',
            icon: <IconStar size={20} />,
            tone: 'bg-amber-50 text-amber-600',
        },
    ];

    return (
        <AdminLayout
            active="dashboard"
            title="Analytics dashboard"
            subtitle="A quiet overview of the clinic's enquiries, content and AI concierge."
            icon={<IconInbox size={20} />}
            actions={
                <>
                    <a
                        href="/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-800"
                    >
                        <IconExternal size={14} />
                        View website
                    </a>
                    <Link
                        href="/admin/treatments"
                        className="inline-flex items-center gap-2 rounded-lg bg-azure-500 px-3.5 py-2 text-[11.5px] font-medium text-white shadow-sm transition hover:bg-azure-600"
                    >
                        <IconPlus size={14} />
                        Manage treatments
                    </Link>
                </>
            }
        >
            <div className="mb-5 flex gap-1 border-b border-slate-200">
                <span className="-mb-px border-b-2 border-azure-500 px-3 py-2.5 text-[11.5px] font-medium text-azure-600">
                    Overview
                </span>
                <Link
                    href="/admin/inbox"
                    className="-mb-px border-b-2 border-transparent px-3 py-2.5 text-[11.5px] text-slate-500 transition hover:text-slate-700"
                >
                    Enquiries
                </Link>
                <Link
                    href="/admin/content/home"
                    className="-mb-px border-b-2 border-transparent px-3 py-2.5 text-[11.5px] text-slate-500 transition hover:text-slate-700"
                >
                    Content
                </Link>
            </div>

            <section className="admin-card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                    <div>
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            Clinic performance
                        </h2>
                        <p className="mt-0.5 text-[10.5px] text-slate-400">
                            Live figures from the website
                        </p>
                    </div>
                    <Link
                        href="/admin/inbox"
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1.5 text-[10.5px] font-medium text-slate-600 transition hover:border-azure-200 hover:text-azure-600"
                    >
                        View all
                        <IconArrowUpRight size={12} />
                    </Link>
                </div>

                <div className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                    {metrics.map((metric) => (
                        <div
                            key={metric.label}
                            className="flex items-start gap-3.5 px-5 py-6"
                        >
                            <span
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${metric.tone}`}
                            >
                                {metric.icon}
                            </span>
                            <div className="min-w-0">
                                <p className="text-[10.5px] font-medium text-slate-400">
                                    {metric.label}
                                </p>
                                <p className="mt-1 text-[25px] leading-none font-semibold text-slate-800">
                                    {metric.value}
                                </p>
                                <p className="mt-1.5 text-[9.5px] text-slate-400">
                                    {metric.note}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center border-t border-slate-100 px-5 py-3.5">
                    <Link
                        href="/admin/inbox"
                        className="inline-flex items-center gap-2 rounded-full bg-azure-500 px-5 py-2 text-[10.5px] font-medium text-white shadow-sm transition hover:bg-azure-600"
                    >
                        View complete report
                        <IconArrowUpRight size={12} />
                    </Link>
                </div>
            </section>

            <div className="mt-5 grid gap-5 lg:grid-cols-12">
                <section className="admin-card p-5 lg:col-span-8">
                    <div className="mb-2 flex items-center justify-between">
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            Website enquiries
                        </h2>
                        <span className="rounded-md bg-slate-50 px-2 py-1 text-[9.5px] text-slate-400">
                            Last 14 days
                        </span>
                    </div>
                    <AreaChart data={chart} />
                </section>

                <section className="admin-card p-5 lg:col-span-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            Latest activity
                        </h2>
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </div>
                    {appointments.length > 0 ? (
                        <ul className="mt-5 space-y-0">
                            {appointments.map((appointment, index) => (
                                <li
                                    key={appointment.id}
                                    className="relative flex gap-3 pb-5 last:pb-0"
                                >
                                    {index < appointments.length - 1 ? (
                                        <span className="absolute top-4 left-[5px] h-full w-px bg-slate-100" />
                                    ) : null}
                                    <span
                                        className={`relative mt-1 h-[11px] w-[11px] shrink-0 rounded-full border-2 ${statusDots[appointment.status]}`}
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-[11.5px] font-medium text-slate-700">
                                            {appointment.name}
                                        </p>
                                        <p className="mt-0.5 truncate text-[10px] text-slate-400">
                                            {appointment.treatment ||
                                                'General enquiry'}
                                        </p>
                                        <p className="mt-1 text-[9px] text-slate-300">
                                            {formatDate(appointment.created_at)}
                                        </p>
                                    </div>
                                    <span
                                        className={`mt-0.5 h-fit rounded-full px-2 py-0.5 text-[8.5px] font-medium capitalize ${statusStyles[appointment.status]}`}
                                    >
                                        {appointment.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-8 text-[11.5px] text-slate-400">
                            No activity yet. New enquiries will appear here.
                        </p>
                    )}
                    <Link
                        href="/admin/inbox"
                        className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-[10.5px] font-medium text-slate-500 transition hover:text-azure-600"
                    >
                        Open inbox
                    </Link>
                </section>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-12">
                <section className="admin-card overflow-hidden lg:col-span-8">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            Recent enquiries
                        </h2>
                        <Link
                            href="/admin/inbox"
                            className="text-[10.5px] font-medium text-azure-600 hover:text-azure-700"
                        >
                            See all
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50/60 text-[9px] tracking-[0.1em] text-slate-400 uppercase">
                                    <th className="px-5 py-2.5 font-medium">
                                        Patient
                                    </th>
                                    <th className="px-5 py-2.5 font-medium">
                                        Treatment
                                    </th>
                                    <th className="px-5 py-2.5 font-medium">
                                        Status
                                    </th>
                                    <th className="px-5 py-2.5 text-right font-medium">
                                        Received
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {appointments.slice(0, 5).map((appointment) => (
                                    <tr
                                        key={appointment.id}
                                        className="text-[11.5px] transition hover:bg-slate-50/60"
                                    >
                                        <td className="px-5 py-3.5">
                                            <p className="font-medium text-slate-700">
                                                {appointment.name}
                                            </p>
                                            <p className="mt-0.5 text-[10px] text-slate-400">
                                                {appointment.email}
                                            </p>
                                        </td>
                                        <td className="px-5 py-3.5 text-slate-500">
                                            {appointment.treatment || '—'}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span
                                                className={`rounded-full px-2 py-1 text-[9px] font-medium capitalize ${statusStyles[appointment.status]}`}
                                            >
                                                {appointment.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-right text-[10.5px] text-slate-400">
                                            {new Date(
                                                appointment.created_at,
                                            ).toLocaleDateString('en-GB', {
                                                day: 'numeric',
                                                month: 'short',
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {appointments.length === 0 ? (
                            <p className="px-5 py-10 text-center text-[11.5px] text-slate-400">
                                No enquiries yet.
                            </p>
                        ) : null}
                    </div>
                </section>

                <section className="admin-card overflow-hidden lg:col-span-4">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            AI concierge
                        </h2>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-medium text-emerald-600">
                            Online
                        </span>
                    </div>
                    <div className="px-5 py-3">
                        {chats.length > 0 ? (
                            chats.map((chat) => (
                                <div
                                    key={chat.session_id}
                                    className="border-b border-slate-100 py-3 last:border-0"
                                >
                                    <p className="line-clamp-2 text-[11px] leading-5 text-slate-600">
                                        {chat.preview || 'Conversation'}
                                    </p>
                                    <p className="mt-1.5 text-[9px] text-slate-400">
                                        {chat.messages.length} messages ·{' '}
                                        {formatDate(chat.last_at)}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="py-8 text-center text-[11px] text-slate-400">
                                No conversations yet.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
