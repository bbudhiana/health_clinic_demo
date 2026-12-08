import { useMemo } from 'react';

import type { AdminField } from '@/types/site';

interface AdminFieldInputProps {
    field: AdminField;
    value: string | number | boolean | null;
    fileValue?: File | null;
    error?: string;
    onChange: (name: string, value: string | number | boolean | File | null) => void;
}

export function AdminFieldInput({
    field,
    value,
    fileValue,
    error,
    onChange,
}: AdminFieldInputProps) {
    const preview = useMemo(() => {
        if (fileValue) {
            return URL.createObjectURL(fileValue);
        }

        return typeof value === 'string' ? value : '';
    }, [fileValue, value]);

    const stringValue = typeof value === 'string' ? value : '';

    return (
        <div>
            <label className="admin-label" htmlFor={`field-${field.name}`}>
                {field.label}
            </label>

            {field.type === 'textarea' ? (
                <textarea
                    id={`field-${field.name}`}
                    value={stringValue}
                    onChange={(event) =>
                        onChange(field.name, event.target.value)
                    }
                    rows={field.name === 'description' ? 8 : 4}
                    className="admin-input resize-y"
                />
            ) : null}

            {field.type === 'text' ? (
                <input
                    id={`field-${field.name}`}
                    type="text"
                    value={stringValue}
                    onChange={(event) =>
                        onChange(field.name, event.target.value)
                    }
                    className="admin-input"
                />
            ) : null}

            {field.type === 'number' ? (
                <input
                    id={`field-${field.name}`}
                    type="number"
                    min={0}
                    value={
                        typeof value === 'number'
                            ? value
                            : stringValue || 0
                    }
                    onChange={(event) =>
                        onChange(field.name, event.target.value)
                    }
                    className="admin-input"
                />
            ) : null}

            {field.type === 'select' ? (
                <select
                    id={`field-${field.name}`}
                    value={stringValue}
                    onChange={(event) =>
                        onChange(field.name, event.target.value)
                    }
                    className="admin-input"
                >
                    {(field.options ?? []).map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            ) : null}

            {field.type === 'toggle' ? (
                <div className="flex items-center gap-3 pt-1">
                    <button
                        type="button"
                        role="switch"
                        aria-checked={value === true}
                        onClick={() => onChange(field.name, value !== true)}
                        className={`relative h-6 w-11 rounded-full transition-colors ${
                            value === true ? 'bg-azure-500' : 'bg-slate-200'
                        }`}
                    >
                        <span
                            className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                                value === true ? 'translate-x-5' : ''
                            }`}
                        />
                    </button>
                    <span className="text-[12px] text-slate-600">
                        {value === true ? 'Visible on website' : 'Hidden'}
                    </span>
                </div>
            ) : null}

            {field.type === 'image' ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-slate-300">
                        {preview ? (
                            <img
                                src={preview}
                                alt=""
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <rect
                                    x="3"
                                    y="4"
                                    width="18"
                                    height="16"
                                    rx="2"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                />
                                <path
                                    d="M3 16l5-5 4 4 3-3 6 6"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                />
                            </svg>
                        )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                        <input
                            type="text"
                            value={stringValue}
                            onChange={(event) =>
                                onChange(field.name, event.target.value)
                            }
                            placeholder="/images/photo.jpg or https://…"
                            className="admin-input text-[12px]"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 transition hover:border-azure-300 hover:text-azure-600">
                            Upload new image
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(event) => {
                                    const file =
                                        event.target.files?.[0] ?? null;
                                    onChange(`${field.name}_file`, file);
                                }}
                            />
                        </label>
                        {fileValue ? (
                            <p className="truncate text-[10.5px] text-emerald-600">
                                {fileValue.name} will replace the current image.
                            </p>
                        ) : null}
                    </div>
                </div>
            ) : null}

            {field.help ? (
                <p className="mt-1.5 text-[10.5px] leading-4 text-slate-400">
                    {field.help}
                </p>
            ) : null}

            {error ? (
                <p className="mt-1.5 text-[10.5px] text-red-600">{error}</p>
            ) : null}
        </div>
    );
}
