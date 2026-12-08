import { Link } from '@inertiajs/react';

import type { Treatment } from '@/types/site';

export function TreatmentCard({
    treatment,
    index = 0,
}: {
    treatment: Treatment;
    index?: number;
}) {
    return (
        <Link
            href={`/treatments/${treatment.slug}`}
            className="group block"
            aria-label={treatment.title}
        >
            <div className="relative overflow-hidden bg-sand">
                {treatment.image ? (
                    <img
                        src={treatment.image}
                        alt={treatment.title}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                ) : (
                    <div className="flex aspect-[4/5] items-center justify-center bg-sand font-serif text-6xl text-gold/40">
                        {treatment.title.charAt(0)}
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory">
                    <div>
                        <p className="text-[9px] tracking-[0.26em] text-ivory/70 uppercase">
                            {treatment.category}
                        </p>
                        <h3 className="mt-2 font-serif text-[28px] leading-tight">
                            {treatment.title}
                        </h3>
                        {treatment.price ? (
                            <p className="mt-2 text-[10px] tracking-[0.14em] text-ivory/70 uppercase">
                                From {treatment.price}
                            </p>
                        ) : null}
                    </div>
                    <span className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/30 transition duration-500 group-hover:border-gold group-hover:bg-gold">
                        <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden
                        >
                            <path
                                d="M6 18L18 6M18 6H9M18 6v9"
                                stroke="currentColor"
                                strokeWidth="1.2"
                            />
                        </svg>
                    </span>
                </div>
                <span className="absolute top-5 right-5 font-serif text-sm text-ivory/50">
                    {String(index + 1).padStart(2, '0')}
                </span>
            </div>
            {treatment.excerpt ? (
                <p className="mt-5 max-w-sm text-[13px] leading-6 font-light text-stone">
                    {treatment.excerpt}
                </p>
            ) : null}
        </Link>
    );
}
