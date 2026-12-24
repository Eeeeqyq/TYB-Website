import type { Metadata } from 'next';

// The page itself is a client component and cannot export metadata, so it lives here.
export const metadata: Metadata = {
    title: 'Contact Us',
    description:
        'Contact TYB Holdings in Huai Khwang, Bangkok, Thailand for trade, construction and partnership enquiries.',
    alternates: { canonical: '/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
