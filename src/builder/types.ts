export type GridSpan = "default" | "double" | "full";

export type BuilderWidget = {
    id: string;
    typeId: WidgetTypeId;
    props: Record<string, unknown>;
    children?: BuilderWidget[];
};

export type BuilderPage = {
    title: string;
    widgets: BuilderWidget[];
};

export type BuilderDocument = {
    pages: BuilderPage[];
};

export type WidgetTypeId =
    | "inputCard"
    | "viewCard"
    | "buttonUnit"
    | "switchUnit"
    | "sliderUnit"
    | "viewUnit"
    | "switchCard"
    | "logTool"
    | "card";

export type ThemeConfig = {
    pageBackground: string;
    cardBackground: string;
    accentColor: string;
    textColor: string;
    borderRadius: number;
    buttonClass: string;
};

export const DEFAULT_THEME: ThemeConfig = {
    pageBackground: "#f5f5f5",
    cardBackground: "#ffffff",
    accentColor: "#1677ff",
    textColor: "#1f1f1f",
    borderRadius: 8,
    buttonClass: "myhButtonCard",
};

export function createWidgetId(): string {
    return `w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function emptyDocument(): BuilderDocument {
    return {
        pages: [
            {
                title: "",
                widgets: [],
            },
        ],
    };
}
