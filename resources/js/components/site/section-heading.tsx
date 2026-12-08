import { cn } from '@/lib/utils';

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    emphasis?: string;
    intro?: string;
    align?: 'left' | 'center';
    light?: boolean;
    className?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    emphasis,
    intro,
    align = 'left',
    light = false,
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                'max-w-3xl',
                align === 'center' && 'mx-auto text-center',
                className,
            )}
        >
            {eyebrow ? (
                <p className={cn('eyebrow', light && 'text-gold-light')}>
                    {eyebrow}
                </p>
            ) : null}
            <h2
                className={cn(
                    'display mt-5 text-[clamp(2.6rem,4.6vw,4.2rem)]',
                    light ? 'text-ivory' : 'text-ink',
                )}
            >
                {title}
                {emphasis ? (
                    <>
                        {' '}
                        <em className="font-light text-gold italic">
                            {emphasis}
                        </em>
                    </>
                ) : null}
            </h2>
            {intro ? (
                <p
                    className={cn(
                        'mt-6 max-w-xl text-[15px] leading-7 font-light',
                        align === 'center' && 'mx-auto',
                        light ? 'text-ivory/65' : 'text-stone',
                    )}
                >
                    {intro}
                </p>
            ) : null}
        </div>
    );
}
