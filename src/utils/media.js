/**
 * Safe media and URL helpers so blank, placeholder ("#"), or malformed links
 * never produce broken buttons or iframes.
 */

export const isValidUrl = (url) => {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed || trimmed === "#") return false;
    return /^https?:\/\//i.test(trimmed);
};

export const getYouTubeId = (url) => {
    if (!isValidUrl(url)) return null;
    const match = url.match(/(?:\/embed\/|youtu\.be\/|[?&]v=)([^?&/]+)/);
    return match ? match[1] : null;
};

export const getYouTubeEmbedUrl = (url) => {
    if (!isValidUrl(url)) return "";
    return url.includes("?") ? `${url}&autoplay=1` : `${url}?autoplay=1`;
};
