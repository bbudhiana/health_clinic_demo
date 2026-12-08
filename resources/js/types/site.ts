export type Content = Record<string, string | boolean>;

export interface Treatment {
    id: number;
    title: string;
    slug: string;
    category: string;
    excerpt: string | null;
    description: string | null;
    image: string | null;
    price: string | null;
    duration: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface Doctor {
    id: number;
    name: string;
    role: string;
    credentials: string | null;
    bio: string | null;
    image: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface Testimonial {
    id: number;
    name: string;
    treatment: string | null;
    quote: string;
    rating: number;
    image: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface Faq {
    id: number;
    question: string;
    answer: string;
    sort_order: number;
    is_active: boolean;
}

export interface Appointment {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    treatment: string | null;
    preferred_date: string | null;
    message: string | null;
    status: 'new' | 'contacted' | 'confirmed' | 'closed';
    created_at: string;
}

export interface ChatLine {
    id: number;
    session_id: string;
    role: 'user' | 'assistant';
    message: string;
    created_at: string;
}

export interface ChatSession {
    session_id: string;
    messages: ChatLine[];
    preview: string;
    last_at: string;
}

export interface AdminField {
    name: string;
    label: string;
    type: 'text' | 'textarea' | 'number' | 'toggle' | 'image' | 'select';
    help?: string;
    options?: string[];
    rules?: string;
    section?: string;
    key?: string;
}

export interface AdminResourceConfig {
    label: string;
    singular: string;
    list: string[];
    fields: AdminField[];
}

export interface ContentGroup {
    key: string;
    label: string;
    description: string;
}

export function value(content: Content, key: string): string {
    const item = content[key];

    return typeof item === 'string' ? item : '';
}

export function flag(content: Content, key: string): boolean {
    return content[key] === true || content[key] === '1';
}
