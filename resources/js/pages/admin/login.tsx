import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

export default function AdminLogin() {
    const form = useForm({
        email: 'admin@lumiere.test',
        password: '',
        remember: false,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/login');
    }

    return (
        <>
            <Head title="Studio access · Lumière" />

            <div className="grid min-h-screen bg-ivory lg:grid-cols-2">
                <div className="relative hidden overflow-hidden bg-ink lg:block">
                    <img
                        src="/images/hero.jpg"
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
                    <div className="relative flex h-full flex-col justify-between p-12 text-ivory">
                        <Link
                            href="/"
                            className="font-serif text-[22px] tracking-[0.38em]"
                        >
                            LUMIÈRE
                        </Link>

                        <div className="max-w-md">
                            <p className="text-[9px] tracking-[0.3em] text-gold-light uppercase">
                                Clinic studio
                            </p>
                            <p className="display mt-5 text-[42px] leading-[1.12]">
                                The art of beauty,
                                <br />
                                <em className="text-gold-light italic">
                                    quietly managed.
                                </em>
                            </p>
                            <p className="mt-6 text-[12px] leading-6 font-light text-ivory/50">
                                Everything the website shows — copy, images,
                                treatments and enquiries — lives behind this
                                door.
                            </p>
                        </div>

                        <p className="text-[9px] tracking-[0.22em] text-ivory/30 uppercase">
                            Ginza, Tokyo · Private access
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-center px-6 py-12">
                    <div className="w-full max-w-sm">
                        <Link
                            href="/"
                            className="font-serif text-[20px] tracking-[0.36em] text-ink lg:hidden"
                        >
                            LUMIÈRE
                        </Link>

                        <div className="mt-10 lg:mt-0">
                            <p className="text-[9px] tracking-[0.26em] text-gold uppercase">
                                Welcome back
                            </p>
                            <h1 className="mt-4 font-serif text-[38px] leading-tight">
                                Studio access
                            </h1>
                            <p className="mt-3 text-[12px] leading-6 font-light text-stone">
                                Sign in to manage the clinic website, enquiries
                                and AI concierge.
                            </p>
                        </div>

                        <form onSubmit={submit} className="mt-9 space-y-5">
                            <label className="block">
                                <span className="field-label">Email</span>
                                <input
                                    type="email"
                                    value={form.data.email}
                                    onChange={(event) =>
                                        form.setData(
                                            'email',
                                            event.target.value,
                                        )
                                    }
                                    autoComplete="email"
                                    required
                                    className="field"
                                    placeholder="you@clinic.jp"
                                />
                                {form.errors.email ? (
                                    <span className="mt-1 block text-[10px] text-red-700">
                                        {form.errors.email}
                                    </span>
                                ) : null}
                            </label>

                            <label className="block">
                                <span className="field-label">Password</span>
                                <input
                                    type="password"
                                    value={form.data.password}
                                    onChange={(event) =>
                                        form.setData(
                                            'password',
                                            event.target.value,
                                        )
                                    }
                                    autoComplete="current-password"
                                    required
                                    className="field"
                                    placeholder="••••••••"
                                />
                                {form.errors.password ? (
                                    <span className="mt-1 block text-[10px] text-red-700">
                                        {form.errors.password}
                                    </span>
                                ) : null}
                            </label>

                            <label className="flex items-center gap-2.5 text-[11px] text-stone">
                                <input
                                    type="checkbox"
                                    checked={form.data.remember}
                                    onChange={(event) =>
                                        form.setData(
                                            'remember',
                                            event.target.checked,
                                        )
                                    }
                                    className="h-3.5 w-3.5 accent-[#a38256]"
                                />
                                Keep me signed in
                            </label>

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="btn-dark w-full disabled:opacity-50"
                            >
                                {form.processing ? 'Signing in…' : 'Sign in'}
                            </button>
                        </form>

                        <div className="mt-8 border-t border-line pt-6">
                            <p className="text-[9px] tracking-[0.18em] text-stone/70 uppercase">
                                Demo access
                            </p>
                            <p className="mt-2 text-[11px] leading-5 text-stone">
                                admin@lumiere.test · Lumiere2026!
                            </p>
                        </div>

                        <Link
                            href="/"
                            className="mt-8 inline-block border-b border-ink/20 pb-1 text-[9px] tracking-[0.22em] text-stone uppercase transition hover:border-gold hover:text-gold"
                        >
                            Back to website
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
