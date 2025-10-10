import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://hackyabhay.vercel.app';
    const currentDate = new Date();

    return [
        {
            url: baseUrl,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 1.0
        },
        {
            url: `${baseUrl}#about`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.8
        },
        {
            url: `${baseUrl}#education`,
            lastModified: currentDate,
            changeFrequency: 'yearly',
            priority: 0.7
        },
        {
            url: `${baseUrl}#experience`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.9
        },
        {
            url: `${baseUrl}#projects`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.9
        },
        {
            url: `${baseUrl}#skills`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.8
        },
        {
            url: `${baseUrl}#achievements`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.7
        },
        {
            url: `${baseUrl}#contact`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority: 0.8
        }
    ];
}
