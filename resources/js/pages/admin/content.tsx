import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { AdminFieldInput } from '@/components/admin/field';
import { IconExternal, IconPage } from '@/components/admin/icons';
import { AdminLayout } from '@/layouts/admin-layout';
import type { AdminField } from '@/types/site';

interface ContentGroup {
    key: string;
    label: string;
    description: string;
}

interface ContentPageProps {
    group: ContentGroup;
    fields: AdminField[];
    values: Record<string, string | boolean>;
}

export default function ContentPage({
    group,
    fields,
    values,
}: ContentPageProps) {
    const initial: Record<string, string | boolean | File | null> = {};

    fields.forEach((field) => {
        initial[field.name || field.key || ''] =
            values[field.key ?? field.name] ??
            (field.type === 'toggle' ? true : '');

        if (field.type === 'image') {
            initial[`${field.name || field.key}_file`] = null;
        }
    });

    const form = useForm(initial);

    const sections = fields.reduce<Record<string, AdminField[]>>(
        (carry, field) => {
            const section = field.section || 'Content';
            carry[section] = [...(carry[section] ?? []), field];

            return carry;
        },
        {},
    );

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post(`/admin/content/${group.key}`, {
            preserveScroll: true,
            forceFormData: true,
        });
    }

    function update(
        name: string,
        value: string | boolean | File | number | null,
    ) {
        form.setData(name as keyof typeof form.data, value as never);
    }

    return (
        <AdminLayout
            active={`content:${group.key}`}
            title={group.label}
            subtitle={group.description}
            icon={<IconPage size={20} />}
            actions={
                <>
                    <Link
                        href="/"
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-800"
                    >
                        <IconExternal size={14} />
                        Preview site
                    </Link>
                    <button
                        type="submit"
                        form="content-form"
                        disabled={form.processing}
                        className="inline-flex items-center gap-2 rounded-lg bg-azure-500 px-4 py-2 text-[11.5px] font-medium text-white shadow-sm transition hover:bg-azure-600 disabled:opacity-50"
                    >
                        {form.processing ? 'Saving…' : 'Save changes'}
                    </button>
                </>
            }
        >
            <form
                id="content-form"
                onSubmit={submit}
                className="space-y-5 pb-10"
            >
                {Object.entries(sections).map(([section, sectionFields]) => (
                    <section key={section} className="admin-card">
                        <div className="border-b border-slate-100 px-5 py-4">
                            <h2 className="text-[13px] font-semibold text-slate-800">
                                {section}
                            </h2>
                            <p className="mt-0.5 text-[10.5px] text-slate-400">
                                Changes are published immediately after saving.
                            </p>
                        </div>
                        <div className="grid gap-x-6 gap-y-5 p-5 sm:grid-cols-2">
                            {sectionFields.map((field) => {
                                const name = field.name || field.key || '';
                                const key = field.key ?? name;

                                return (
                                    <div
                                        key={key}
                                        className={
                                            field.type === 'textarea' ||
                                            field.type === 'image'
                                                ? 'sm:col-span-2'
                                                : ''
                                        }
                                    >
                                        <AdminFieldInput
                                            field={{ ...field, name }}
                                            value={
                                                (form.data[name] as
                                                    | string
                                                    | boolean
                                                    | null) ?? ''
                                            }
                                            fileValue={
                                                (form.data[
                                                    `${name}_file`
                                                ] as File | null) ?? null
                                            }
                                            error={
                                                form.errors[
                                                    name as keyof typeof form.errors
                                                ]
                                            }
                                            onChange={update}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4">
                    <p className="text-[11px] text-slate-400">
                        All copy and imagery on this page can be edited above.
                    </p>
                    <div className="flex gap-2">
                        <Link
                            href="/admin"
                            className="rounded-lg border border-slate-200 px-4 py-2 text-[11.5px] font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Back to dashboard
                        </Link>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-lg bg-azure-500 px-4 py-2 text-[11.5px] font-medium text-white shadow-sm transition hover:bg-azure-600 disabled:opacity-50"
                        >
                            {form.processing ? 'Saving…' : 'Save changes'}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
