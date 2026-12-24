import type { Metadata } from 'next';

// The page itself is a client component and cannot export metadata, so it lives here.
export const metadata: Metadata = {
    title: 'Our Relationships',
    description:
        'Meet the backers and trade partners TYB Holdings works with across Southeast Asia and international markets.',
    alternates: { canonical: '/relationships' },
};

export default function RelationshipsLayout({ children }: { children: React.ReactNode }) {
    return children;
}
