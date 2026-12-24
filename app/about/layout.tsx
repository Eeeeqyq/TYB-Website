import type { Metadata } from 'next';

// The page itself is a client component and cannot export metadata, so it lives here.
export const metadata: Metadata = {
    title: 'About Us',
    description:
        'Learn about TYB Holdings, a Bangkok-based international business group: our story, divisions, core values, timeline and mission.',
    alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
