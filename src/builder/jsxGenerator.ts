import type { BuilderDocument, BuilderWidget, GridSpan } from "./types";
import { getWidgetDef } from "./widgetCatalog";

function escapeJsxString(s: string): string {
    return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function spanClassName(span: unknown): string | undefined {
    const s = span as GridSpan;
    if (s === "full") return "span-all";
    if (s === "double") return "span-double";
    return undefined;
}

function emitFormat(props: Record<string, unknown>, forGauge = false): string {
    const kind = String(props.formatKind ?? "string");
    const min = props.formatMin ?? 0;
    const max = props.formatMax ?? 100;
    const step = props.formatStep;

    const unitSpread = (): string => {
        switch (kind) {
            case "celsius":
                return "Celsius()";
            case "fahrenheit":
                return "Fahrenheit()";
            case "percent":
                return "Percent()";
            case "numeric": {
                const parts = [`min: ${min}`, `max: ${max}`];
                if (step !== undefined && step !== "") {
                    parts.push(`step: ${step}`);
                }
                return `Numeric({ ${parts.join(", ")} })`;
            }
            default:
                return "Numeric()";
        }
    };

    switch (kind) {
        case "string":
            return forGauge ? "StringIconFormat()" : "StringValueFormat()";
        case "switchIcon":
            return "SwitchIconFormat()";
        case "bulbIcon":
            return "BulbIconFormat()";
        case "moonIcon":
            return "MoonIconFormat()";
        case "starIcon":
            return "StarIconFormat()";
        case "heartIcon":
            return "HeartIconFormat()";
        case "switchIconValue":
            return "SwitchIconValueFormat()";
        case "bulbIconValue":
            return "BulbIconValueFormat()";
        case "moonIconValue":
            return "MoonIconValueFormat()";
        case "starIconValue":
            return "StarIconValueFormat()";
        case "heartIconValue":
            return "HeartIconValueFormat()";
        case "linearGauge":
            return `LinearIconFormat({ title: "${escapeJsxString(String(props.title ?? "Gauge"))}", ...${unitSpread()} })`;
        case "progressGauge":
            return `ProgressIconFormat({ title: "${escapeJsxString(String(props.title ?? "Gauge"))}", ...${unitSpread()} })`;
        case "dashboardGauge":
            return `DashboardIconFormat({ title: "${escapeJsxString(String(props.title ?? "Gauge"))}", ...${unitSpread()} })`;
        case "circularGauge":
            return `CircularIconFormat({ title: "${escapeJsxString(String(props.title ?? "Gauge"))}", ...${unitSpread()} })`;
        case "simpleGauge":
            return `SimpleIconFormat({ title: "${escapeJsxString(String(props.title ?? "Gauge"))}", ...${unitSpread()} })`;
        case "celsius":
        case "fahrenheit":
        case "percent":
        case "numeric":
            return unitSpread();
        default:
            return "StringValueFormat()";
    }
}

function emitProps(
    props: Record<string, unknown>,
    options: {
        includeTitle?: boolean;
        includeFormat?: boolean;
        topicAsPubSub?: boolean;
    },
): string[] {
    const lines: string[] = [];
    const span = spanClassName(props.span);
    const btnClass =
        props.buttonClass && String(props.buttonClass).trim()
            ? String(props.buttonClass).trim()
            : "";
    if (btnClass) {
        lines.push(`className="${escapeJsxString(btnClass)}"`);
    } else if (span) {
        lines.push(`className="${span}"`);
    }
    if (options.includeTitle && props.title) {
        lines.push(`title="${escapeJsxString(String(props.title))}"`);
    }
    const topic = String(props.topic ?? "").trim();
    const subtopic = String(props.subtopic ?? "").trim();
    if (subtopic) {
        lines.push(`subtopic="${escapeJsxString(subtopic)}"`);
    } else if (topic) {
        if (options.topicAsPubSub) {
            lines.push(`pubtopic="${escapeJsxString(topic)}"`);
            lines.push(`subtopic="${escapeJsxString(topic)}"`);
        } else {
            lines.push(`topic="${escapeJsxString(topic)}"`);
        }
    }
    if (props.retain) {
        lines.push("puboptions={{ retain: true }}");
    }
    if (options.includeFormat && props.formatKind) {
        const gauge = String(props.formatKind).includes("Gauge");
        lines.push(`format={${emitFormat(props, gauge)}}`);
    }
    if (props.icon !== undefined && String(props.icon) !== "") {
        lines.push(`icon="${escapeJsxString(String(props.icon))}"`);
    }
    return lines;
}

function indentBlock(text: string, spaces: number): string {
    const pad = " ".repeat(spaces);
    return text
        .split("\n")
        .map(line => (line ? pad + line : line))
        .join("\n");
}

function emitWidget(widget: BuilderWidget, depth = 2): string {
    const def = getWidgetDef(widget.typeId);
    const p = widget.props;
    const pad = " ".repeat(depth);

    if (def.supportsChildren) {
        const propLines = emitProps(p, { includeTitle: true });
        const childJsx =
            widget.children?.map(c => emitWidget(c, depth + 2)).join("\n") ??
            "";
        return `${pad}<Card\n${propLines.map(l => `${pad}  ${l}`).join("\n")}\n${pad}>\n${childJsx}\n${pad}</Card>`;
    }

    const propLines = emitProps(p, {
        includeTitle: def.jsxTag.endsWith("Card"),
        includeFormat: !["switchUnit", "switchCard", "logTool"].includes(
            widget.typeId,
        ),
        topicAsPubSub: widget.typeId === "switchUnit",
    });

    if (widget.typeId === "buttonUnit") {
        const label = escapeJsxString(String(p.label ?? "Button"));
        return `${pad}<${def.jsxTag}\n${propLines.map(l => `${pad}  ${l}`).join("\n")}\n${pad}>${label}</${def.jsxTag}>`;
    }

    if (widget.typeId === "viewUnit") {
        const propLinesView = emitProps(p, { includeFormat: true });
        return `${pad}<${def.jsxTag}\n${propLinesView.map(l => `${pad}  ${l}`).join("\n")}\n${pad}/>`;
    }

    return `${pad}<${def.jsxTag}\n${propLines.map(l => `${pad}  ${l}`).join("\n")}\n${pad}/>`;
}

export function generateJsx(
    doc: BuilderDocument,
    defaultPageTitle = "My dashboard",
): string {
    const page = doc.pages[0];
    if (!page) {
        const t = escapeJsxString(defaultPageTitle);
        return `{/* Visual dashboard builder */}\n<DashboardPage title="${t}">\n</DashboardPage>`;
    }

    const widgets = page.widgets.map(w => emitWidget(w)).join("\n");
    const title = escapeJsxString(page.title?.trim() || defaultPageTitle);

    return `{/* Visual dashboard builder — edit in builder or switch to Advanced JSX */}\n\n<DashboardPage title="${title}">\n${widgets}\n</DashboardPage>`;
}

export function fileInfoFromBuilder(
    doc: BuilderDocument,
    defaultPageTitle = "My dashboard",
): {
    name: string;
    type: string;
    data: string;
} {
    return {
        name: "dashboard.jsx",
        type: "text/jsx",
        data: generateJsx(doc, defaultPageTitle),
    };
}
