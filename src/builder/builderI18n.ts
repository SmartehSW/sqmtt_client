import type { BuilderMessages } from "../i18n/builderMessages";
import {
    ICON_FORMAT_KEYS,
    VALUE_FORMAT_KEYS,
    WIDGET_CATALOG,
    type CatalogFieldDef,
    type PropFieldDef,
    type WidgetCategoryKey,
    type WidgetTypeDef,
} from "./widgetCatalog";

function fieldLabel(b: BuilderMessages, field: CatalogFieldDef): string {
    return b.fields[field.labelKey];
}

function spanOptions(b: BuilderMessages): PropFieldDef["options"] {
    return [
        { value: "default", label: b.spanOptions.default },
        { value: "double", label: b.spanOptions.double },
        { value: "full", label: b.spanOptions.full },
    ];
}

function formatOptions(
    b: BuilderMessages,
    keys: readonly string[],
): { value: string; label: string }[] {
    const fm = b.formats as Record<string, string>;
    return keys.map(value => ({ value, label: fm[value] ?? value }));
}

export function localizeWidgetCatalog(b: BuilderMessages): WidgetTypeDef[] {
    return WIDGET_CATALOG.map(w => ({
        ...w,
        label: b.widgets[w.id],
        category: b.categories[w.categoryKey],
        fields: w.fields.map(field => {
            const localized: PropFieldDef = {
                ...field,
                label: fieldLabel(b, field),
                placeholder:
                    field.labelKey === "topic"
                        ? b.fields.topicPlaceholder
                        : field.placeholder,
            };
            if (field.type === "select" && field.labelKey === "span") {
                localized.options = spanOptions(b);
            }
            return localized;
        }),
    }));
}

export function getLocalizedWidgetDef(
    b: BuilderMessages,
    typeId: WidgetTypeDef["id"],
): WidgetTypeDef {
    const def = localizeWidgetCatalog(b).find(w => w.id === typeId);
    if (!def) throw new Error(`Unknown widget type: ${typeId}`);
    return def;
}

export function getValueFormatOptions(b: BuilderMessages) {
    return formatOptions(b, VALUE_FORMAT_KEYS);
}

export function getIconFormatOptions(b: BuilderMessages) {
    return formatOptions(b, ICON_FORMAT_KEYS);
}

export function getCategoryLabel(
    b: BuilderMessages,
    key: WidgetCategoryKey,
): string {
    return b.categories[key];
}
