import type { ReactNode } from 'react';

import type { Metadata } from 'next';
import localFont from 'next/font/local';

import { ThemeProvider } from 'next-themes';

import NavigationBar from '@/app/(delete-this-and-modify-page.tsx)/NavigationBar';
import '@/app/globals.css';
import { Toaster } from '@/registry/new-york-v4/ui/sonner';

const geistSans = localFont({
    src: './fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900'
});
const geistMono = localFont({
    src: './fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900'
});

export const metadata: Metadata = {
    title: 'Abhay Gupta - Full Stack Developer | React, Node.js, TypeScript Expert',
    description: 'Full Stack Developer with 4+ years of experience in React, Node.js, TypeScript, and modern cloud technologies. Specialized in building scalable web applications and AI/ML integrations.',
    keywords: [
        'Abhay Gupta',
        'Full Stack Developer',
        'React Developer',
        'Node.js Developer',
        'TypeScript',
        'Next.js',
        'Web Developer',
        'Software Engineer',
        'JavaScript',
        'Python',
        'AI/ML',
        'Cloud Computing',
        'AWS',
        'PostgreSQL',
        'MongoDB',
        'Frontend Developer',
        'Backend Developer',
        'Dehradun Developer',
        'India Developer'
    ],
    authors: [{ name: 'Abhay Gupta', url: 'https://github.com/Hackyabhay007' }],
    creator: 'Abhay Gupta',
    publisher: 'Abhay Gupta',
    metadataBase: new URL('https://hackyabhay.vercel.app'),
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://hackyabhay.vercel.app',
        title: 'Abhay Gupta - Full Stack Developer',
        description: 'Full Stack Developer with 4+ years of experience specializing in React, Node.js, TypeScript, and modern web technologies.',
        siteName: 'Abhay Gupta Portfolio',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'Abhay Gupta - Full Stack Developer',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Abhay Gupta - Full Stack Developer',
        description: 'Full Stack Developer with 4+ years of experience in React, Node.js, TypeScript, and modern cloud technologies.',
        images: ['/og-image.png'],
        creator: '@hackyabhay',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    verification: {
        google: 'your-google-verification-code', // Add your Google Search Console verification code
    },
};

const Layout = ({ children }: Readonly<{ children: ReactNode }>) => {
    return (
        // ? https://github.com/pacocoursey/next-themes?tab=readme-ov-file#with-app
        // ? https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
        <html suppressHydrationWarning lang='en'>
            <body
                className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground overscroll-none antialiased`}>
                <ThemeProvider attribute='class'>

                    {children}

                </ThemeProvider>
            </body>
        </html>
    );
};

export default Layout;
