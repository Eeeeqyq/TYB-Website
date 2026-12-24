import type { MetadataRoute } from 'next';

const ROUTES = ['', '/about', '/businesses', '/relationships', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
    return ROUTES.map((route) => ({ url: `https://tybholdings.com${route || '/'}` }));
}
