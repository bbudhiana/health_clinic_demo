import { Head } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { ChatWidget } from '@/components/site/chat-widget';
import { Footer } from '@/components/site/footer';
import { Header } from '@/components/site/header';
import type { Content } from '@/types/site';
import { value } from '@/types/site';

interface SiteLayoutProps {
    content: Content;
    title?: string;
    description?: string;
    solidHeader?: boolean;
    children: ReactNode;
}

export function SiteLayout({
    content,
    title,
    description,
    solidHeader = false,
    children,
}: SiteLayoutProps) {
    const pageTitle = title || value(content, 'seo_title');
    const pageDescription = description || value(content, 'seo_description');

    return (
        <>
            <Head title={pageTitle}>
                <meta name="description" content={pageDescription} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
            </Head>

            <div className="flex min-h-screen flex-col bg-ivory">
                <Header content={content} solid={solidHeader} />
                <main className="flex-1">{children}</main>
                <Footer content={content} />
                <ChatWidget content={content} />
            </div>
        </>
    );
}
