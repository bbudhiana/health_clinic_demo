import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';

import {
    IconCalendar,
    IconChat,
    IconExternal,
    IconInbox,
    IconMail,
    IconPhone,
    IconTrash,
} from '@/components/admin/icons';
import { AdminLayout } from '@/layouts/admin-layout';
import type { Appointment, ChatSession } from '@/types/site';

interface InboxProps {
    appointments: Appointment[];
    chats: ChatSession[];
    statuses: Appointment['status'][];
}

const statusStyles: Record<Appointment['status'], string> = {
    new: 'bg-azure-50 text-azure-700',
    contacted: 'bg-amber-50 text-amber-700',
    confirmed: 'bg-emerald-50 text-emerald-700',
    closed: 'bg-slate-100 text-slate-500',
};

function formatDate(date: string) {
    return new Date(date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export default function Inbox({ appointments, chats, statuses }: InboxProps) {
    const [tab, setTab] = useState<'enquiries' | 'chats'>('enquiries');
    const [selected, setSelected] = useState<Appointment | null>(null);
    const [filter, setFilter] = useState<'all' | Appointment['status']>('all');
    const [activeSession, setActiveSession] = useState<string | null>(
        chats[0]?.session_id ?? null,
    );

    const visible = useMemo(
        () =>
            filter === 'all'
                ? appointments
                : appointments.filter((item) => item.status === filter),
        [appointments, filter],
    );

    const session = chats.find((item) => item.session_id === activeSession);

    function updateStatus(appointment: Appointment, status: string) {
        router.post(
            `/admin/inbox/${appointment.id}/status`,
            { status },
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    }

    function remove(appointment: Appointment) {
        if (!window.confirm('Delete this enquiry permanently?')) {
            return;
        }

        router.delete(`/admin/inbox/${appointment.id}`, {
            preserveScroll: true,
            onSuccess: () => setSelected(null),
        });
    }

    const newCount = appointments.filter(
        (item) => item.status === 'new',
    ).length;

    return (
        <AdminLayout
            active="inbox"
            title="Enquiries & conversations"
            subtitle="Every consultation request and AI concierge conversation, in one place."
            icon={<IconInbox size={20} />}
            actions={
                <>
                    <button
                        type="button"
                        onClick={() => router.reload()}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-800"
                    >
                        Refresh
                    </button>
                    <a
                        href="/contact"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-800"
                    >
                        <IconExternal size={14} />
                        Booking form
                    </a>
                </>
            }
        >
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
                <div className="admin-card flex items-center gap-3 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-azure-50 text-azure-600">
                        <IconInbox size={17} />
                    </span>
                    <div>
                        <p className="text-[19px] leading-none font-semibold text-slate-800">
                            {newCount}
                        </p>
                        <p className="mt-1 text-[9.5px] tracking-[0.08em] text-slate-400 uppercase">
                            New enquiries
                        </p>
                    </div>
                </div>
                <div className="admin-card flex items-center gap-3 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <IconCalendar size={17} />
                    </span>
                    <div>
                        <p className="text-[19px] leading-none font-semibold text-slate-800">
                            {
                                appointments.filter(
                                    (item) => item.status === 'confirmed',
                                ).length
                            }
                        </p>
                        <p className="mt-1 text-[9.5px] tracking-[0.08em] text-slate-400 uppercase">
                            Confirmed
                        </p>
                    </div>
                </div>
                <div className="admin-card flex items-center gap-3 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                        <IconChat size={17} />
                    </span>
                    <div>
                        <p className="text-[19px] leading-none font-semibold text-slate-800">
                            {chats.length}
                        </p>
                        <p className="mt-1 text-[9.5px] tracking-[0.08em] text-slate-400 uppercase">
                            AI conversations
                        </p>
                    </div>
                </div>
            </div>

            <div className="mb-5 flex gap-1 border-b border-slate-200">
                <button
                    type="button"
                    onClick={() => setTab('enquiries')}
                    className={`-mb-px border-b-2 px-3 py-2.5 text-[11.5px] font-medium transition ${
                        tab === 'enquiries'
                            ? 'border-azure-500 text-azure-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                    }`}
                >
                    Enquiries
                    <span className="ml-2 rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-500">
                        {appointments.length}
                    </span>
                </button>
                <button
                    type="button"
                    onClick={() => setTab('chats')}
                    className={`-mb-px border-b-2 px-3 py-2.5 text-[11.5px] font-medium transition ${
                        tab === 'chats'
                            ? 'border-azure-500 text-azure-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700'
                    }`}
                >
                    AI conversations
                    <span className="ml-2 rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-500">
                        {chats.length}
                    </span>
                </button>
            </div>

            {tab === 'enquiries' ? (
                <section className="admin-card overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            Consultation requests
                        </h2>
                        <div className="flex flex-wrap gap-1.5">
                            {(['all', ...statuses] as const).map((status) => (
                                <button
                                    key={status}
                                    type="button"
                                    onClick={() => setFilter(status)}
                                    className={`rounded-md px-2.5 py-1 text-[10px] font-medium capitalize transition ${
                                        filter === status
                                            ? 'bg-azure-500 text-white'
                                            : 'bg-slate-50 text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] text-left">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50/60 text-[9px] tracking-[0.1em] text-slate-400 uppercase">
                                    <th className="px-5 py-2.5 font-medium">
                                        Patient
                                    </th>
                                    <th className="px-5 py-2.5 font-medium">
                                        Treatment
                                    </th>
                                    <th className="px-5 py-2.5 font-medium">
                                        Preferred
                                    </th>
                                    <th className="px-5 py-2.5 font-medium">
                                        Status
                                    </th>
                                    <th className="px-5 py-2.5 text-right font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {visible.map((appointment) => (
                                    <tr
                                        key={appointment.id}
                                        className="cursor-pointer text-[11.5px] transition hover:bg-slate-50/60"
                                        onClick={() => setSelected(appointment)}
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
                                        <td className="px-5 py-3.5 text-slate-500">
                                            {appointment.preferred_date
                                                ? new Date(
                                                      appointment.preferred_date,
                                                  ).toLocaleDateString(
                                                      'en-GB',
                                                      {
                                                          day: 'numeric',
                                                          month: 'short',
                                                      },
                                                  )
                                                : '—'}
                                        </td>
                                        <td
                                            className="px-5 py-3.5"
                                            onClick={(event) =>
                                                event.stopPropagation()
                                            }
                                        >
                                            <select
                                                value={appointment.status}
                                                onChange={(event) =>
                                                    updateStatus(
                                                        appointment,
                                                        event.target.value,
                                                    )
                                                }
                                                className={`cursor-pointer appearance-none rounded-full px-2.5 py-1 text-[9.5px] font-medium capitalize outline-none ${statusStyles[appointment.status]}`}
                                            >
                                                {statuses.map((status) => (
                                                    <option
                                                        key={status}
                                                        value={status}
                                                    >
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <div
                                                className="flex justify-end gap-1"
                                                onClick={(event) =>
                                                    event.stopPropagation()
                                                }
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelected(appointment)
                                                    }
                                                    className="rounded-md border border-slate-200 px-2 py-1 text-[9.5px] font-medium text-slate-500 transition hover:border-azure-200 hover:text-azure-600"
                                                >
                                                    Open
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        remove(appointment)
                                                    }
                                                    aria-label="Delete enquiry"
                                                    className="rounded-md p-1.5 text-slate-300 transition hover:bg-red-50 hover:text-red-500"
                                                >
                                                    <IconTrash size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {visible.length === 0 ? (
                            <div className="px-5 py-16 text-center text-[11.5px] text-slate-400">
                                No enquiries in this view.
                            </div>
                        ) : null}
                    </div>
                </section>
            ) : (
                <section className="admin-card grid min-h-[520px] overflow-hidden lg:grid-cols-[300px_1fr]">
                    <div className="border-b border-slate-100 lg:border-r lg:border-b-0">
                        <div className="border-b border-slate-100 px-4 py-3.5">
                            <h2 className="text-[12px] font-semibold text-slate-800">
                                Conversations
                            </h2>
                            <p className="mt-0.5 text-[9.5px] text-slate-400">
                                Latest {chats.length} sessions
                            </p>
                        </div>
                        <div className="max-h-[520px] overflow-y-auto">
                            {chats.map((chat) => (
                                <button
                                    key={chat.session_id}
                                    type="button"
                                    onClick={() =>
                                        setActiveSession(chat.session_id)
                                    }
                                    className={`w-full border-b border-slate-100 px-4 py-3.5 text-left transition ${
                                        activeSession === chat.session_id
                                            ? 'bg-azure-50/60'
                                            : 'hover:bg-slate-50'
                                    }`}
                                >
                                    <p className="line-clamp-2 text-[11px] leading-5 text-slate-600">
                                        {chat.preview || 'Conversation'}
                                    </p>
                                    <p className="mt-1.5 text-[9px] text-slate-400">
                                        {chat.messages.length} messages ·{' '}
                                        {formatDate(chat.last_at)}
                                    </p>
                                </button>
                            ))}
                            {chats.length === 0 ? (
                                <p className="px-4 py-10 text-center text-[11px] text-slate-400">
                                    No conversations yet.
                                </p>
                            ) : null}
                        </div>
                    </div>

                    <div className="flex min-h-[420px] flex-col bg-slate-50/40">
                        {session ? (
                            <>
                                <div className="border-b border-slate-100 bg-white px-5 py-3.5">
                                    <p className="text-[12px] font-medium text-slate-700">
                                        Session {session.session_id.slice(0, 8)}
                                        …
                                    </p>
                                    <p className="mt-0.5 text-[9.5px] text-slate-400">
                                        Started{' '}
                                        {formatDate(
                                            session.messages[0]?.created_at ??
                                                session.last_at,
                                        )}
                                    </p>
                                </div>
                                <div className="flex-1 space-y-3 overflow-y-auto p-5">
                                    {session.messages.map((line) => (
                                        <div
                                            key={line.id}
                                            className={`max-w-[78%] px-4 py-2.5 text-[11.5px] leading-5 whitespace-pre-line ${
                                                line.role === 'user'
                                                    ? 'ml-auto rounded-2xl rounded-br-sm bg-azure-500 text-white'
                                                    : 'rounded-2xl rounded-bl-sm border border-slate-200 bg-white text-slate-600'
                                            }`}
                                        >
                                            {line.message}
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-1 items-center justify-center text-[11.5px] text-slate-400">
                                Select a conversation to read it.
                            </div>
                        )}
                    </div>
                </section>
            )}

            {selected ? (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <button
                        type="button"
                        onClick={() => setSelected(null)}
                        aria-label="Close enquiry"
                        className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
                    />
                    <div className="relative h-full w-full max-w-[460px] overflow-y-auto bg-white shadow-2xl">
                        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
                            <div>
                                <p className="text-[9px] font-medium tracking-[0.12em] text-azure-600 uppercase">
                                    Consultation request
                                </p>
                                <h2 className="mt-1 text-[18px] font-semibold text-slate-800">
                                    {selected.name}
                                </h2>
                                <p className="mt-1 text-[10.5px] text-slate-400">
                                    Received {formatDate(selected.created_at)}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                aria-label="Close"
                                className="rounded-md p-2 text-slate-400 hover:bg-slate-100"
                            >
                                <svg
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <path
                                        d="M6 6l12 12M18 6L6 18"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-6 p-5">
                            <div className="flex flex-wrap gap-2">
                                {statuses.map((status) => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() =>
                                            updateStatus(selected, status)
                                        }
                                        className={`rounded-full px-3 py-1.5 text-[10px] font-medium capitalize transition ${
                                            selected.status === status
                                                ? statusStyles[status] +
                                                  ' ring-1 ring-current/20'
                                                : 'bg-slate-50 text-slate-400 hover:text-slate-600'
                                        }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-3">
                                <a
                                    href={`mailto:${selected.email}`}
                                    className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-[11.5px] text-slate-600 transition hover:border-azure-200 hover:text-azure-600"
                                >
                                    <IconMail size={16} />
                                    {selected.email}
                                </a>
                                {selected.phone ? (
                                    <a
                                        href={`tel:${selected.phone}`}
                                        className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-[11.5px] text-slate-600 transition hover:border-azure-200 hover:text-azure-600"
                                    >
                                        <IconPhone size={16} />
                                        {selected.phone}
                                    </a>
                                ) : null}
                            </div>

                            <dl className="divide-y divide-slate-100 rounded-lg border border-slate-200">
                                <div className="flex justify-between gap-4 px-4 py-3">
                                    <dt className="text-[10.5px] text-slate-400">
                                        Treatment
                                    </dt>
                                    <dd className="text-right text-[11.5px] text-slate-700">
                                        {selected.treatment || 'Not specified'}
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-4 px-4 py-3">
                                    <dt className="text-[10.5px] text-slate-400">
                                        Preferred date
                                    </dt>
                                    <dd className="text-right text-[11.5px] text-slate-700">
                                        {selected.preferred_date
                                            ? new Date(
                                                  selected.preferred_date,
                                              ).toLocaleDateString('en-GB', {
                                                  day: 'numeric',
                                                  month: 'long',
                                                  year: 'numeric',
                                              })
                                            : 'Flexible'}
                                    </dd>
                                </div>
                            </dl>

                            <div>
                                <p className="text-[9px] font-medium tracking-[0.1em] text-slate-400 uppercase">
                                    Message
                                </p>
                                <p className="mt-2 rounded-lg bg-slate-50 p-4 text-[11.5px] leading-6 whitespace-pre-line text-slate-600">
                                    {selected.message || 'No message provided.'}
                                </p>
                            </div>

                            <div className="flex gap-2 border-t border-slate-100 pt-5">
                                <a
                                    href={`mailto:${selected.email}?subject=Your%20consultation%20at%20Lumi%C3%A8re`}
                                    className="flex-1 rounded-lg bg-azure-500 px-4 py-2.5 text-center text-[11.5px] font-medium text-white transition hover:bg-azure-600"
                                >
                                    Reply by email
                                </a>
                                <button
                                    type="button"
                                    onClick={() => remove(selected)}
                                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-[11.5px] font-medium text-slate-500 transition hover:border-red-200 hover:text-red-500"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </AdminLayout>
    );
}
