import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size: number) {
    return {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
        'aria-hidden': true,
    };
}

export function IconDashboard({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <rect x="3" y="3" width="7" height="7" rx="1.4" />
            <rect x="14" y="3" width="7" height="7" rx="1.4" />
            <rect x="3" y="14" width="7" height="7" rx="1.4" />
            <rect x="14" y="14" width="7" height="7" rx="1.4" />
        </svg>
    );
}

export function IconPage({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M6 3h8l4 4v14H6z" />
            <path d="M14 3v4h4M9 12h6M9 16h4" />
        </svg>
    );
}

export function IconInfo({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
        </svg>
    );
}

export function IconPin({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.4" />
        </svg>
    );
}

export function IconSparkle({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M12 3c.6 4.2 2 5.6 6.2 6.2C14 9.8 12.6 11.2 12 15.4c-.6-4.2-2-5.6-6.2-6.2C10 8.6 11.4 7.2 12 3Z" />
            <path d="M18.5 15c.3 2.1 1 2.8 3.1 3.1-2.1.3-2.8 1-3.1 3.1-.3-2.1-1-2.8-3.1-3.1 2.1-.3 2.8-1 3.1-3.1Z" />
        </svg>
    );
}

export function IconLeaf({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M4 20c0-8 5-14 16-15 1 10-5 16-13 16H4Z" />
            <path d="M4 20c3-5 7-8 12-10" />
        </svg>
    );
}

export function IconUsers({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <circle cx="9" cy="8" r="3.2" />
            <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
            <path d="M16 5.2a3.2 3.2 0 0 1 0 6M17.5 14.4c2.1.7 3.5 2.6 3.5 5.6" />
        </svg>
    );
}

export function IconStar({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M12 3.4l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.5l5.8-.8L12 3.4Z" />
        </svg>
    );
}

export function IconHelp({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <circle cx="12" cy="12" r="9" />
            <path d="M9.4 9a2.7 2.7 0 1 1 4.2 2.3c-.9.6-1.6 1.1-1.6 2.2M12 17h.01" />
        </svg>
    );
}

export function IconInbox({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M3 13h5l1.5 2h5L16 13h5" />
            <path d="M4.6 5h14.8L21 13v6H3v-6L4.6 5Z" />
        </svg>
    );
}

export function IconGear({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
        </svg>
    );
}

export function IconBell({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5 1.5 6h-15C4.5 14 6 13 6 9Z" />
            <path d="M10 18a2 2 0 0 0 4 0" />
        </svg>
    );
}

export function IconMenu({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
    );
}

export function IconPlus({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M12 5v14M5 12h14" />
        </svg>
    );
}

export function IconExternal({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M14 4h6v6M20 4l-8 8" />
            <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </svg>
    );
}

export function IconLogout({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4" />
            <path d="M16 17l5-5-5-5M21 12H9" />
        </svg>
    );
}

export function IconArrowUpRight({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M7 17 17 7M8 7h9v9" />
        </svg>
    );
}

export function IconTrash({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v5M14 11v5" />
        </svg>
    );
}

export function IconEdit({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M4 20h4l11-11-4-4L4 16v4Z" />
            <path d="M13.5 6.5l4 4" />
        </svg>
    );
}

export function IconCalendar({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M8 3v4M16 3v4M3 10h18" />
        </svg>
    );
}

export function IconChat({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M4 5h16v11H9l-5 4V5Z" />
            <path d="M8 9h8M8 12h5" />
        </svg>
    );
}

export function IconMail({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3.5 6.5 12 13l8.5-6.5" />
        </svg>
    );
}

export function IconPhone({ size = 18, ...props }: IconProps) {
    return (
        <svg {...base(size)} {...props}>
            <path d="M5 3h3l1.6 4-2 1.5a12 12 0 0 0 5.9 5.9l1.5-2 4 1.6v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 3 5a2 2 0 0 1 2-2Z" />
        </svg>
    );
}
