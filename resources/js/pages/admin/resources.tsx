import { router, useForm } from '@inertiajs/react';
import { useMemo, useState, type FormEvent } from 'react';

import { AdminFieldInput } from '@/components/admin/field';
import {
    IconEdit,
    IconExternal,
    IconHelp,
    IconLeaf,
    IconPlus,
    IconStar,
    IconTrash,
    IconUsers,
} from '@/components/admin/icons';
import { AdminLayout } from '@/layouts/admin-layout';
import type { AdminField, AdminResourceConfig } from '@/types/site';

type Row = Record<string, unknown>;

function text(value: unknown, fallback = ''): string {
    if (typeof value === 'string') {
        return value;
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
    }

    return fallback;
}

interface ResourcePageProps {
    resource: string;
    config: AdminResourceConfig;
    items: Row[];
}

const headings: Record<string, string> = {
    is_active: 'Status',
    sort_order: 'Order',
    title: 'Treatment',
    question: 'Question',
    name: 'Name',
    category: 'Category',
    price: 'From',
    rating: 'Rating',
    role: 'Role',
    treatment: 'Treatment',
};

const icons: Record<string, React.ReactNode> = {
    treatments: <IconLeaf size={20} />,
    doctors: <IconUsers size={20} />,
    testimonials: <IconStar size={20} />,
    faqs: <IconHelp size={20} />,
};

export default function ResourcePage({
    resource,
    config,
    items,
}: ResourcePageProps) {
    const [search, setSearch] = useState('');
    const [drawer, setDrawer] = useState<Row | 'new' | null>(null);

    const visible = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) {
            return items;
        }

        return items.filter((item) =>
            [item.title, item.name, item.question, item.email]
                .filter(Boolean)
                .some((field) => String(field).toLowerCase().includes(term)),
        );
    }, [items, search]);

    function remove(item: Row) {
        if (!window.confirm('Delete this item? This cannot be undone.')) {
            return;
        }

        router.delete(`/admin/${resource}/${String(item.id)}`, {
            preserveScroll: true,
        });
    }

    return (
        <AdminLayout
            active={`resources:${resource}`}
            title={config.label}
            subtitle={`Create, edit and arrange the ${config.label.toLowerCase()} shown on the website.`}
            icon={icons[resource]}
            actions={
                <>
                    <a
                        href={
                            resource === 'treatments' ? '/treatments' : '/about'
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-800"
                    >
                        <IconExternal size={14} />
                        View website
                    </a>
                    <button
                        type="button"
                        onClick={() => setDrawer('new')}
                        className="inline-flex items-center gap-2 rounded-lg bg-azure-500 px-4 py-2 text-[11.5px] font-medium text-white shadow-sm transition hover:bg-azure-600"
                    >
                        <IconPlus size={14} />
                        New {config.singular}
                    </button>
                </>
            }
        >
            <section className="admin-card overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                    <div className="flex items-center gap-3">
                        <h2 className="text-[13px] font-semibold text-slate-800">
                            All {config.label.toLowerCase()}
                        </h2>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9.5px] font-medium text-slate-500">
                            {items.length}
                        </span>
                    </div>
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search…"
                        className="focus:border-azure-400 h-8 w-full rounded-lg border border-slate-200 px-3 text-[11.5px] text-slate-600 transition outline-none focus:ring-4 focus:ring-azure-500/10 sm:w-56"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/60 text-[9px] tracking-[0.1em] text-slate-400 uppercase">
                                {config.list.map((column) => (
                                    <th
                                        key={column}
                                        className="px-5 py-2.5 font-medium"
                                    >
                                        {headings[column] ??
                                            column.replace(/_/g, ' ')}
                                    </th>
                                ))}
                                <th className="px-5 py-2.5 text-right font-medium">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {visible.map((item) => (
                                <tr
                                    key={String(item.id)}
                                    className="text-[11.5px] transition hover:bg-slate-50/60"
                                >
                                    {config.list.map((column) => (
                                        <td
                                            key={column}
                                            className="max-w-[280px] px-5 py-3.5"
                                        >
                                            {column === 'is_active' ? (
                                                <span
                                                    className={`rounded-full px-2 py-1 text-[9px] font-medium ${
                                                        item.is_active
                                                            ? 'bg-emerald-50 text-emerald-600'
                                                            : 'bg-slate-100 text-slate-400'
                                                    }`}
                                                >
                                                    {item.is_active
                                                        ? 'Visible'
                                                        : 'Hidden'}
                                                </span>
                                            ) : column === 'rating' ? (
                                                <span className="text-amber-500">
                                                    {'★'.repeat(
                                                        Number(item.rating) ||
                                                            0,
                                                    )}
                                                </span>
                                            ) : column === 'name' ||
                                              column === 'title' ||
                                              column === 'question' ? (
                                                <span className="font-medium text-slate-700">
                                                    {text(item[column], '—')}
                                                </span>
                                            ) : (
                                                <span className="text-slate-500">
                                                    {item[column] === null ||
                                                    item[column] ===
                                                        undefined ||
                                                    item[column] === ''
                                                        ? '—'
                                                        : text(item[column])}
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center justify-end gap-1">
                                            <button
                                                type="button"
                                                onClick={() => setDrawer(item)}
                                                aria-label="Edit"
                                                className="rounded-md p-1.5 text-slate-400 transition hover:bg-azure-50 hover:text-azure-600"
                                            >
                                                <IconEdit size={15} />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => remove(item)}
                                                aria-label="Delete"
                                                className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                                            >
                                                <IconTrash size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {visible.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <p className="text-[12px] font-medium text-slate-600">
                                {search
                                    ? 'Nothing matches your search.'
                                    : `No ${config.label.toLowerCase()} yet.`}
                            </p>
                            {!search ? (
                                <button
                                    type="button"
                                    onClick={() => setDrawer('new')}
                                    className="mt-3 text-[11px] font-medium text-azure-600 hover:underline"
                                >
                                    Create the first one
                                </button>
                            ) : null}
                        </div>
                    ) : null}
                </div>
            </section>

            {drawer ? (
                <ResourceDrawer
                    key={drawer === 'new' ? 'new' : String(drawer.id)}
                    resource={resource}
                    config={config}
                    item={drawer === 'new' ? null : drawer}
                    onClose={() => setDrawer(null)}
                />
            ) : null}
        </AdminLayout>
    );
}

interface ResourceDrawerProps {
    resource: string;
    config: AdminResourceConfig;
    item: Row | null;
    onClose: () => void;
}

function ResourceDrawer({
    resource,
    config,
    item,
    onClose,
}: ResourceDrawerProps) {
    const initial: Record<string, string | number | boolean | File | null> = {};

    config.fields.forEach((field) => {
        const current = item?.[field.name];

        if (field.type === 'toggle') {
            initial[field.name] =
                current === undefined ? true : Boolean(current);
        } else if (field.type === 'number') {
            initial[field.name] =
                current === undefined || current === null
                    ? field.name === 'rating'
                        ? 5
                        : 0
                    : Number(current);
        } else if (field.type === 'image') {
            initial[field.name] = current ? text(current) : '';
            initial[`${field.name}_file`] = null;
        } else if (field.type === 'select') {
            initial[field.name] = current
                ? text(current)
                : (field.options?.[0] ?? '');
        } else {
            initial[field.name] = current ? text(current) : '';
        }
    });

    const form = useForm(initial);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (item) {
            form.transform((data) => ({ ...data, _method: 'patch' }));
            form.post(`/admin/${resource}/${String(item.id)}`, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: onClose,
            });

            return;
        }

        form.post(`/admin/${resource}`, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: onClose,
        });
    }

    function update(
        name: string,
        value: string | boolean | File | number | null,
    ) {
        form.setData(name as keyof typeof form.data, value as never);
    }

    return (
        <div className="fixed inset-0 z-50 flex justify-end">
            <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px]"
            />

            <div className="relative flex h-full w-full max-w-[540px] flex-col bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <div>
                        <p className="text-[9px] font-medium tracking-[0.12em] text-azure-600 uppercase">
                            {item ? 'Edit' : 'Create'}
                        </p>
                        <h2 className="mt-1 text-[16px] font-semibold text-slate-800">
                            {item
                                ? text(
                                      item.title ?? item.name ?? item.question,
                                      config.singular,
                                  )
                                : `New ${config.singular}`}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-md p-2 text-slate-400 transition hover:bg-slate-100"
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

                <form
                    onSubmit={submit}
                    className="flex-1 overflow-y-auto"
                    id="resource-form"
                >
                    <div className="grid gap-x-5 gap-y-5 p-5 sm:grid-cols-2">
                        {config.fields.map((field: AdminField) => (
                            <div
                                key={field.name}
                                className={
                                    field.type === 'textarea' ||
                                    field.type === 'image'
                                        ? 'sm:col-span-2'
                                        : ''
                                }
                            >
                                <AdminFieldInput
                                    field={field}
                                    value={
                                        (form.data[field.name] as
                                            | string
                                            | number
                                            | boolean
                                            | null) ?? ''
                                    }
                                    fileValue={
                                        (form.data[
                                            `${field.name}_file`
                                        ] as File | null) ?? null
                                    }
                                    error={
                                        form.errors[
                                            field.name as keyof typeof form.errors
                                        ]
                                    }
                                    onChange={update}
                                />
                            </div>
                        ))}
                    </div>
                </form>

                <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-slate-200 px-4 py-2 text-[11.5px] font-medium text-slate-600 transition hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="resource-form"
                        disabled={form.processing}
                        className="rounded-lg bg-azure-500 px-5 py-2 text-[11.5px] font-medium text-white shadow-sm transition hover:bg-azure-600 disabled:opacity-50"
                    >
                        {form.processing
                            ? 'Saving…'
                            : item
                              ? 'Save changes'
                              : `Create ${config.singular}`}
                    </button>
                </div>
            </div>
        </div>
    );
}
