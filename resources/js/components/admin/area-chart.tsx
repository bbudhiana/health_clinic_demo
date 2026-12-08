import { useId } from 'react';

interface AreaChartProps {
    data: { label: string; value: number }[];
}

export function AreaChart({ data }: AreaChartProps) {
    const gradientId = useId().replace(/:/g, '');
    const width = 680;
    const height = 220;
    const padX = 8;
    const padTop = 16;
    const padBottom = 12;
    const max = Math.max(...data.map((item) => item.value), 1);
    const step = data.length > 1 ? (width - padX * 2) / (data.length - 1) : 0;

    const points = data.map((item, index) => ({
        x: padX + index * step,
        y:
            height -
            padBottom -
            (item.value / max) * (height - padTop - padBottom),
        ...item,
    }));

    let path = '';

    points.forEach((point, index) => {
        if (index === 0) {
            path = `M ${point.x} ${point.y}`;
            return;
        }

        const previous = points[index - 1];
        const midX = (previous.x + point.x) / 2;
        path += ` C ${midX} ${previous.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
    });

    const area = `${path} L ${points[points.length - 1]?.x ?? width} ${height - padBottom} L ${points[0]?.x ?? 0} ${height - padBottom} Z`;
    const total = data.reduce((sum, item) => sum + item.value, 0);
    const last = points[points.length - 1];

    return (
        <div>
            <div className="mb-4 flex items-end justify-between">
                <div>
                    <p className="text-[10px] font-medium tracking-[0.1em] text-slate-400 uppercase">
                        Enquiries · last 14 days
                    </p>
                    <p className="mt-1.5 text-[26px] leading-none font-semibold text-slate-800">
                        {total}
                        <span className="ml-2 text-[11px] font-normal text-emerald-600">
                            {total > 0 ? 'received' : 'awaiting first enquiry'}
                        </span>
                    </p>
                </div>
            </div>

            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-auto w-full"
                role="img"
                aria-label="Website enquiries over the last 14 days"
            >
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop
                            offset="0%"
                            stopColor="#3b6de0"
                            stopOpacity="0.22"
                        />
                        <stop
                            offset="100%"
                            stopColor="#3b6de0"
                            stopOpacity="0"
                        />
                    </linearGradient>
                </defs>

                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                    <line
                        key={ratio}
                        x1={padX}
                        x2={width - padX}
                        y1={padTop + ratio * (height - padTop - padBottom)}
                        y2={padTop + ratio * (height - padTop - padBottom)}
                        stroke="#e2e8f0"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                    />
                ))}

                <path d={area} fill={`url(#${gradientId})`} />
                <path
                    d={path}
                    fill="none"
                    stroke="#3b6de0"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                />

                {last ? (
                    <>
                        <circle
                            cx={last.x}
                            cy={last.y}
                            r="6"
                            fill="#3b6de0"
                            opacity="0.15"
                        />
                        <circle
                            cx={last.x}
                            cy={last.y}
                            r="3"
                            fill="#3b6de0"
                            stroke="#fff"
                            strokeWidth="1.5"
                        />
                    </>
                ) : null}
            </svg>

            <div className="mt-2 flex justify-between text-[9px] text-slate-400">
                <span>{data[0]?.label}</span>
                <span className="hidden sm:inline">
                    {data[Math.floor(data.length / 2)]?.label}
                </span>
                <span>{data[data.length - 1]?.label}</span>
            </div>
        </div>
    );
}
