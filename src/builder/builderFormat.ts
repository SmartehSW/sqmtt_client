import { Buffer } from "buffer";
import {
    BulbIconFormat,
    HeartIconFormat,
    MoonIconFormat,
    StarIconFormat,
    StringIconFormat,
    SwitchIconFormat,
} from "../format/IconFormat";
import {
    BulbIconValueFormat,
    Celsius,
    Fahrenheit,
    HeartIconValueFormat,
    MoonIconValueFormat,
    Numeric,
    Percent,
    StarIconValueFormat,
    StringIconValueFormat,
    SwitchIconValueFormat,
} from "../format/IconValueFormat";
import {
    CircularIconFormat,
    DashboardIconFormat,
    LinearIconFormat,
    ProgressIconFormat,
    SimpleIconFormat,
} from "../format/GaugeFormat";
import { StringValueFormat } from "../format/ValueFormat";
import { PlcValueFormat } from "../format/PlcValueFormat";
import type { GridSpan } from "./types";

export function gridSpanClass(span: unknown): string | undefined {
    const s = span as GridSpan;
    if (s === "full") return "span-all";
    if (s === "double") return "span-double";
    return undefined;
}

function unitLimits(props: Record<string, unknown>) {
    return {
        min: Number(props.formatMin ?? 0),
        max: Number(props.formatMax ?? 100),
        step: Number(props.formatStep ?? 1),
    };
}

function plcTypeName(kind: string): string | undefined {
    return kind.startsWith("plc") ? kind.slice(3) : undefined;
}

function unitSpread(props: Record<string, unknown>) {
    const kind = String(props.formatKind ?? "string");
    const limits = unitLimits(props);
    switch (kind) {
        case "celsius":
            return Celsius(limits);
        case "fahrenheit":
            return Fahrenheit(limits);
        case "percent":
            return Percent(limits);
        case "numeric":
            return Numeric(limits);
        default:
            return Numeric(limits);
    }
}

/** Value format for Input / Slider / Button publish. */
export function buildValueFormat(props: Record<string, unknown>) {
    const kind = String(props.formatKind ?? "string");
    const plc = plcTypeName(kind);
    if (plc) return PlcValueFormat(plc);
    if (kind === "string") return StringValueFormat();
    if (
        kind === "switchIconValue" ||
        kind === "bulbIconValue" ||
        kind === "moonIconValue" ||
        kind === "starIconValue" ||
        kind === "heartIconValue"
    ) {
        return buildIconValueFormat(props);
    }
    return unitSpread(props);
}

/** Limits-aware format for SliderUnit, which reads min/max/step directly. */
export function buildLimitsFormat(props: Record<string, unknown>) {
    const plc = plcTypeName(String(props.formatKind ?? ""));
    if (plc) return PlcValueFormat(plc);
    return unitSpread(props);
}

export function buildIconValueFormat(props: Record<string, unknown>) {
    const kind = String(props.formatKind ?? "string");
    switch (kind) {
        case "switchIconValue":
            return SwitchIconValueFormat();
        case "bulbIconValue":
            return BulbIconValueFormat();
        case "moonIconValue":
            return MoonIconValueFormat();
        case "starIconValue":
            return StarIconValueFormat();
        case "heartIconValue":
            return HeartIconValueFormat();
        case "string":
            return StringIconValueFormat();
        default:
            return StringIconValueFormat();
    }
}

/** Icon / gauge format for ViewUnit / ViewCard. */
export function buildIconFormat(props: Record<string, unknown>) {
    const kind = String(props.formatKind ?? "string");
    const title = String(props.title ?? "Gauge");
    const spread = unitSpread(props);

    const plc = plcTypeName(kind);
    if (plc) return PlcValueFormat(plc);

    switch (kind) {
        case "switchIcon":
            return SwitchIconFormat();
        case "bulbIcon":
            return BulbIconFormat();
        case "moonIcon":
            return MoonIconFormat();
        case "starIcon":
            return StarIconFormat();
        case "heartIcon":
            return HeartIconFormat();
        case "linearGauge":
            return LinearIconFormat({ title, ...spread });
        case "progressGauge":
            return ProgressIconFormat({ title, ...spread });
        case "dashboardGauge":
            return DashboardIconFormat({ title, ...spread });
        case "circularGauge":
            return CircularIconFormat({ title, ...spread });
        case "simpleGauge":
            return SimpleIconFormat({ title, ...spread });
        case "string":
            return StringIconFormat();
        case "celsius":
        case "fahrenheit":
        case "percent":
        case "numeric":
            return DashboardIconFormat({ title, ...spread });
        default:
            return StringIconFormat();
    }
}

export function demoPayloadBuffer(props: Record<string, unknown>): Buffer {
    const kind = String(props.formatKind ?? "string");
    if (
        kind.includes("switch") ||
        kind.includes("bulb") ||
        kind === "moonIcon" ||
        kind === "starIcon" ||
        kind === "heartIcon"
    ) {
        return Buffer.from("1");
    }
    if (kind.startsWith("plc")) {
        return PlcValueFormat(kind.slice(3)).fromDisplay("0");
    }
    if (
        kind.includes("Gauge") ||
        kind === "celsius" ||
        kind === "fahrenheit" ||
        kind === "percent" ||
        kind === "numeric"
    ) {
        return Buffer.from("22.5");
    }
    return Buffer.from("demo");
}
