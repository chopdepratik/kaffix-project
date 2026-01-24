export const STRAPI_URL = import.meta.env.MODE === 'development'
    ? ''
    : (import.meta.env.VITE_STRAPI_URL || 'https://faithful-health-d9958ed665.strapiapp.com');

export const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http')) return url;
    return `${STRAPI_URL}${url}`;
};
