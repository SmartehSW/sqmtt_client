import type { BuilderMessages } from "../i18n/builderMessages";

const LEGACY_DEFAULT_PAGE_TITLE = "My dashboard";

export function displayPageTitle(
    stored: string | undefined,
    labels: BuilderMessages,
): string {
    const t = stored?.trim();
    if (!t || t === LEGACY_DEFAULT_PAGE_TITLE) {
        return labels.defaultPageTitle;
    }
    return t;
}

export function storedPageTitle(
    stored: string | undefined,
    _labels: BuilderMessages,
): string {
    const t = stored?.trim();
    if (!t || t === LEGACY_DEFAULT_PAGE_TITLE) {
        return "";
    }
    return t;
}
