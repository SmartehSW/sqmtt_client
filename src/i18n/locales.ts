export const SUPPORTED_LOCALES = ["en", "si", "it", "fr", "de"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const LOCALE_STORAGE_KEY = "myhelloiot.locale";

export function isSupportedLocale(v: string): v is SupportedLocale {
    return (SUPPORTED_LOCALES as readonly string[]).includes(v);
}

/** From `?lang=`, localStorage, or browser — aligns with SmartehCloud (`si` for Slovenian). */
export function normalizeLocale(tag: string | undefined | null): SupportedLocale {
    if (!tag) return "en";
    const t = tag.trim().toLowerCase();
    if (t === "sl") return "si";
    if (isSupportedLocale(t)) return t;
    const two = t.slice(0, 2);
    if (isSupportedLocale(two)) return two;
    return "en";
}

export function readInitialLocale(): SupportedLocale {
    if (typeof window === "undefined") return "en";
    try {
        const params = new URLSearchParams(window.location.search);
        const q = params.get("lang");
        // Sandboxed embed must not touch localStorage. Chrome's wedged
        // LevelDB (FILE_ERROR_NO_SPACE) rejects those writes asynchronously
        // and then fails WebSockets in the same document.
        if (params.get("smarteh") === "embed") {
            return normalizeLocale(q);
        }
        if (q) return normalizeLocale(q);
    } catch {
        /* ignore */
    }
    try {
        const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
        if (stored) return normalizeLocale(stored);
    } catch {
        /* ignore */
    }
    return normalizeLocale(
        typeof navigator !== "undefined" ? navigator.language : "en",
    );
}
