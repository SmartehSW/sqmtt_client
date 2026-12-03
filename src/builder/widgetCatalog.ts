import type { WidgetTypeId } from "./types";

export type PropFieldType =
    | "text"
    | "topic"
    | "boolean"
    | "select"
    | "number"
    | "format";

export type FieldLabelKey =
    | "title"
    | "topic"
    | "topicPubSub"
    | "subtopic"
    | "formatKind"
    | "retain"
    | "span"
    | "buttonLabel"
    | "iconText";

export type WidgetCategoryKey = "controls" | "display" | "tools" | "layout";

export type CatalogFieldDef = {
    key: string;
    labelKey: FieldLabelKey;
    type: PropFieldType;
    placeholder?: string;
};

export type PropFieldDef = CatalogFieldDef & {
    label: string;
    options?: { value: string; label: string }[];
};

export type CatalogWidgetDef = {
    id: WidgetTypeId;
    categoryKey: WidgetCategoryKey;
    jsxTag: string;
    fields: CatalogFieldDef[];
    supportsChildren?: boolean;
    defaultProps: Record<string, unknown>;
};

export type WidgetTypeDef = Omit<CatalogWidgetDef, "fields"> & {
    label: string;
    category: string;
    fields: PropFieldDef[];
};

export const VALUE_FORMAT_KEYS = [
    "string",
    "celsius",
    "fahrenheit",
    "percent",
    "numeric",
    "switchIconValue",
    "bulbIconValue",
    "moonIconValue",
    "starIconValue",
    "heartIconValue",
    "plcBOOL",
    "plcSINT",
    "plcUSINT",
    "plcBYTE",
    "plcINT",
    "plcUINT",
    "plcWORD",
    "plcDINT",
    "plcUDINT",
    "plcDWORD",
    "plcLINT",
    "plcULINT",
    "plcLWORD",
    "plcREAL",
    "plcLREAL",
] as const;

export const ICON_FORMAT_KEYS = [
    "string",
    "switchIcon",
    "bulbIcon",
    "moonIcon",
    "starIcon",
    "heartIcon",
    "linearGauge",
    "progressGauge",
    "dashboardGauge",
    "circularGauge",
    "simpleGauge",
    "celsius",
    "percent",
    "plcBOOL",
    "plcSINT",
    "plcINT",
    "plcDINT",
    "plcLINT",
    "plcUSINT",
    "plcUINT",
    "plcUDINT",
    "plcULINT",
    "plcREAL",
    "plcLREAL",
    "plcBYTE",
    "plcWORD",
    "plcDWORD",
    "plcLWORD",
] as const;

const RETAIN_FIELD: CatalogFieldDef = {
    key: "retain",
    labelKey: "retain",
    type: "boolean",
};

const SPAN_FIELD: CatalogFieldDef = {
    key: "span",
    labelKey: "span",
    type: "select",
};

const TOPIC_FIELD: CatalogFieldDef = {
    key: "topic",
    labelKey: "topic",
    type: "topic",
};

const TITLE_FIELD: CatalogFieldDef = {
    key: "title",
    labelKey: "title",
    type: "text",
};

const FORMAT_FIELD: CatalogFieldDef = {
    key: "formatKind",
    labelKey: "formatKind",
    type: "format",
};

export const WIDGET_CATALOG: CatalogWidgetDef[] = [
    {
        id: "inputCard",
        categoryKey: "controls",
        jsxTag: "InputCard",
        fields: [TITLE_FIELD, TOPIC_FIELD, FORMAT_FIELD, RETAIN_FIELD, SPAN_FIELD],
        defaultProps: {
            title: "Sensor",
            topic: "SmartehMqtt/value",
            formatKind: "celsius",
            retain: true,
            span: "default",
        },
    },
    {
        id: "viewCard",
        categoryKey: "display",
        jsxTag: "ViewCard",
        fields: [TITLE_FIELD, TOPIC_FIELD, FORMAT_FIELD, SPAN_FIELD],
        defaultProps: {
            title: "Reading",
            topic: "SmartehMqtt/value",
            formatKind: "dashboardGauge",
            span: "default",
        },
    },
    {
        id: "sliderUnit",
        categoryKey: "controls",
        jsxTag: "SliderUnit",
        fields: [TITLE_FIELD, TOPIC_FIELD, FORMAT_FIELD, RETAIN_FIELD, SPAN_FIELD],
        defaultProps: {
            title: "Set value",
            topic: "SmartehMqtt/value",
            formatKind: "numeric",
            formatMin: 0,
            formatMax: 100,
            retain: true,
            span: "default",
        },
    },
    {
        id: "switchUnit",
        categoryKey: "controls",
        jsxTag: "SwitchUnit",
        fields: [
            TITLE_FIELD,
            { key: "topic", labelKey: "topicPubSub", type: "topic" },
            RETAIN_FIELD,
            SPAN_FIELD,
        ],
        defaultProps: {
            title: "Switch",
            topic: "SmartehMqtt/switch",
            retain: true,
            span: "default",
        },
    },
    {
        id: "switchCard",
        categoryKey: "controls",
        jsxTag: "SwitchCard",
        fields: [TITLE_FIELD, TOPIC_FIELD, RETAIN_FIELD, SPAN_FIELD],
        defaultProps: {
            title: "Switch",
            topic: "SmartehMqtt/switch",
            retain: true,
            span: "default",
        },
    },
    {
        id: "buttonUnit",
        categoryKey: "controls",
        jsxTag: "ButtonUnit",
        fields: [
            { key: "label", labelKey: "buttonLabel", type: "text" },
            TOPIC_FIELD,
            FORMAT_FIELD,
            { key: "icon", labelKey: "iconText", type: "text", placeholder: "+" },
            RETAIN_FIELD,
            SPAN_FIELD,
        ],
        defaultProps: {
            label: "Action",
            topic: "SmartehMqtt/action",
            formatKind: "switchIconValue",
            icon: "",
            retain: true,
            span: "default",
            buttonClass: "myhButtonCard",
        },
    },
    {
        id: "viewUnit",
        categoryKey: "display",
        jsxTag: "ViewUnit",
        fields: [
            { key: "subtopic", labelKey: "subtopic", type: "topic" },
            FORMAT_FIELD,
            SPAN_FIELD,
        ],
        defaultProps: {
            subtopic: "SmartehMqtt/status",
            formatKind: "bulbIcon",
            span: "default",
        },
    },
    {
        id: "logTool",
        categoryKey: "tools",
        jsxTag: "LogTool",
        fields: [TITLE_FIELD, TOPIC_FIELD, SPAN_FIELD],
        defaultProps: {
            title: "Log",
            topic: "SmartehMqtt/#",
            span: "full",
        },
    },
    {
        id: "card",
        categoryKey: "layout",
        jsxTag: "Card",
        fields: [TITLE_FIELD, SPAN_FIELD],
        supportsChildren: true,
        defaultProps: {
            title: "Group",
            span: "full",
        },
    },
];

export function getWidgetDef(typeId: WidgetTypeId): CatalogWidgetDef {
    const def = WIDGET_CATALOG.find(w => w.id === typeId);
    if (!def) throw new Error(`Unknown widget type: ${typeId}`);
    return def;
}
