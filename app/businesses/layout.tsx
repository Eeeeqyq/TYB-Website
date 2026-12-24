import type { Metadata } from 'next';

// The page itself is a client component and cannot export metadata, so it lives here.
export const metadata: Metadata = {
    title: 'Our Businesses',
    description:
        'Explore the businesses of TYB Holdings: international trade in rubber and metals, construction, and brand partnerships in Southeast Asia.',
    alternates: { canonical: '/businesses' },
};

export default function BusinessesLayout({ children }: { children: React.ReactNode }) {
    return children;
}
