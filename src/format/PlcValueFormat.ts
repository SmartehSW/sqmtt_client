import { Buffer } from "buffer";
import type { LimitsFormat, ValueFormat } from "./FormatTypes";

/**
 * IEC types the Beremiz MQTT client accepts on a plain variable topic.
 * The payload must be the raw little-endian value, and its length must be
 * the C size. TIME, DATE, TOD, DT and the SFC types are rejected by that
 * client, so they are not offered here. STRING is JSON-only on the PLC.
 */
const PLC_RAW = new WeakSet<Buffer>();

export function isPlcPayload(buffer: Buffer): boolean {
    return PLC_RAW.has(buffer);
}

type PlcKind =
    | "bool"
    | "i8"
    | "u8"
    | "i16"
    | "u16"
    | "i32"
    | "u32"
    | "i64"
    | "u64"
    | "f32"
    | "f64";

type PlcSpec = {
    size: number;
    kind: PlcKind;
    min: number;
    max: number;
    step: number;
};

const I64_MIN = -(2n ** 63n);
const I64_MAX = 2n ** 63n - 1n;
const U64_MAX = 2n ** 64n - 1n;

export const PLC_TYPES: Record<string, PlcSpec> = {
    BOOL: { size: 1, kind: "bool", min: 0, max: 1, step: 1 },
    SINT: { size: 1, kind: "i8", min: -128, max: 127, step: 1 },
    USINT: { size: 1, kind: "u8", min: 0, max: 255, step: 1 },
    BYTE: { size: 1, kind: "u8", min: 0, max: 255, step: 1 },
    INT: { size: 2, kind: "i16", min: -32768, max: 32767, step: 1 },
    UINT: { size: 2, kind: "u16", min: 0, max: 65535, step: 1 },
    WORD: { size: 2, kind: "u16", min: 0, max: 65535, step: 1 },
    DINT: { size: 4, kind: "i32", min: -2147483648, max: 2147483647, step: 1 },
    UDINT: { size: 4, kind: "u32", min: 0, max: 4294967295, step: 1 },
    DWORD: { size: 4, kind: "u32", min: 0, max: 4294967295, step: 1 },
    LINT: { size: 8, kind: "i64", min: 0, max: 0, step: 1 },
    ULINT: { size: 8, kind: "u64", min: 0, max: 0, step: 1 },
    LWORD: { size: 8, kind: "u64", min: 0, max: 0, step: 1 },
    REAL: { size: 4, kind: "f32", min: 0, max: 100, step: 0.1 },
    LREAL: { size: 8, kind: "f64", min: 0, max: 100, step: 0.1 },
};

export const PLC_TYPE_NAMES = Object.keys(PLC_TYPES);

function raw(size: number, write: (view: DataView) => void): Buffer {
    const buffer = Buffer.alloc(size);
    write(new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength));
    PLC_RAW.add(buffer);
    return buffer;
}

function viewOf(buffer: Buffer): DataView {
    return new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
}

function parseInteger(text: string, kind: PlcKind): bigint {
    const trimmed = text.trim().toLowerCase();
    if (kind === "bool") {
        if (["1", "true", "on", "yes"].includes(trimmed)) return 1n;
        if (["0", "false", "off", "no", ""].includes(trimmed)) return 0n;
        throw new Error("BOOL expects 0, 1, true or false");
    }
    const hex = trimmed.startsWith("0x") || trimmed.startsWith("0b");
    const value = hex ? BigInt(trimmed) : BigInt(trimmed);
    const limits: Record<string, [bigint, bigint]> = {
        i8: [-128n, 127n],
        u8: [0n, 255n],
        i16: [-32768n, 32767n],
        u16: [0n, 65535n],
        i32: [-2147483648n, 2147483647n],
        u32: [0n, 4294967295n],
        i64: [I64_MIN, I64_MAX],
        u64: [0n, U64_MAX],
    };
    const [min, max] = limits[kind];
    if (value < min || value > max) {
        throw new Error(`Value ${value} is outside ${min}..${max}`);
    }
    return value;
}

function encode(text: string, spec: PlcSpec): Buffer {
    if (spec.kind === "f32" || spec.kind === "f64") {
        const value = Number(text.trim());
        if (!Number.isFinite(value)) throw new Error("Not a number");
        return raw(spec.size, view => {
            if (spec.kind === "f32") view.setFloat32(0, value, true);
            else view.setFloat64(0, value, true);
        });
    }
    const value = parseInteger(text, spec.kind);
    return raw(spec.size, view => {
        switch (spec.kind) {
            case "bool":
            case "u8":
                view.setUint8(0, Number(value));
                break;
            case "i8":
                view.setInt8(0, Number(value));
                break;
            case "u16":
                view.setUint16(0, Number(value), true);
                break;
            case "i16":
                view.setInt16(0, Number(value), true);
                break;
            case "u32":
                view.setUint32(0, Number(value), true);
                break;
            case "i32":
                view.setInt32(0, Number(value), true);
                break;
            case "u64":
                view.setBigUint64(0, value, true);
                break;
            case "i64":
                view.setBigInt64(0, value, true);
                break;
            default:
                break;
        }
    });
}

function decode(buffer: Buffer, spec: PlcSpec): string {
    if (buffer.length !== spec.size) {
        const text = buffer.toString("utf8").trim();
        return text;
    }
    const view = viewOf(buffer);
    switch (spec.kind) {
        case "bool":
            return view.getUint8(0) === 0 ? "0" : "1";
        case "u8":
            return String(view.getUint8(0));
        case "i8":
            return String(view.getInt8(0));
        case "u16":
            return String(view.getUint16(0, true));
        case "i16":
            return String(view.getInt16(0, true));
        case "u32":
            return String(view.getUint32(0, true));
        case "i32":
            return String(view.getInt32(0, true));
        case "u64":
            return view.getBigUint64(0, true).toString();
        case "i64":
            return view.getBigInt64(0, true).toString();
        case "f32":
            return String(view.getFloat32(0, true));
        case "f64":
            return String(view.getFloat64(0, true));
        default:
            return "";
    }
}

function stepValue(current: string, spec: PlcSpec, direction: 1 | -1): string {
    if (spec.kind === "bool") {
        return current === "1" ? "0" : "1";
    }
    if (spec.kind === "f32" || spec.kind === "f64") {
        const next = Number(current || "0") + direction * spec.step;
        return String(next);
    }
    if (spec.kind === "i64" || spec.kind === "u64") {
        return (BigInt(current || "0") + BigInt(direction)).toString();
    }
    const next = Number(current || "0") + direction * spec.step;
    return String(Math.min(spec.max, Math.max(spec.min, next)));
}

export type PlcValueFormat = ValueFormat &
    LimitsFormat & { toIcon: (buffer: Buffer) => string };

/** Encode and decode one Beremiz MQTT IEC type. */
export function PlcValueFormat(typeName: string): PlcValueFormat {
    const spec = PLC_TYPES[typeName];
    if (!spec) throw new Error(`Unsupported PLC type ${typeName}`);
    const show = (buffer: Buffer) => decode(buffer, spec);
    return {
        min: spec.min,
        max: spec.max,
        step: spec.step,
        toDisplay: show,
        toIcon: show,
        fromDisplay: (text: string) => encode(text, spec),
        next: (buffer: Buffer) =>
            encode(stepValue(show(buffer), spec, 1), spec),
        prev: (buffer: Buffer) =>
            encode(stepValue(show(buffer), spec, -1), spec),
        getClassName: () => "",
    };
}
