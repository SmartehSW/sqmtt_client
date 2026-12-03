/*
MYHELLOIOT
Copyright (C) 2021-2024 Adrián Romero
This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

import React, { createElement, Fragment, useEffect, useState } from "react";
import { Card } from "antd";
import {
    faUpload,
    faDownload,
    faCodeBranch,
    faBars,
    faImage,
    faBolt,
    faLightbulb,
    faStar,
    faPaperPlane,
    faTurnDown,
    faCircleXmark,
    faPlay,
    faPause,
    faBan,
    faPencil,
    faCircleExclamation,
    faPowerOff,
    faSpinner,
} from "@fortawesome/free-solid-svg-icons";

import { Buffer } from "buffer";
import DashboardPage from "./dashboard/DashboardPage";
import Dashboard from "./dashboard/Dashboard";
import DashboardContent from "./dashboard/DashboardContent";
import InputUnit from "./units/InputUnit";
import { createComponentCard } from "./units/ComponentCard";
import LogUnit from "./units/LogUnit";
import LogTool from "./units/LogTool";
import Publisher from "./units/Publisher";
import ButtonUnit from "./units/ButtonUnit";
import SwitchUnit from "./units/SwitchUnit";
import ViewUnit from "./units/ViewUnit";
import SliderUnit from "./units/SliderUnit";
import SoundUnit from "./units/SoundUnit";
import NotifyUnit from "./units/NotifyUnit";
import KeypadUnit from "./units/KeypadUnit";
import DisconnectUnit from "./units/DisconnectUnit";
import SoundAlarmUnit from "./units/SoundAlarmUnit";
import ModalUnit from "./units/ModalUnit";
import { ToIconFormat, ToIconValueFormat } from "./format/FormatTypes";
import { ONOFFNumber, ONOFFStr } from "./format/FormatConstants";
import {
    MessageValueFormat,
    StringValueFormat,
    JSONValueFormat,
    HEXValueFormat,
    Base64ValueFormat,
    SwitchValueFormat,
    NumberValueFormat,
} from "./format/ValueFormat";
import { PlcValueFormat } from "./format/PlcValueFormat";
import {
    DimIconFormat,
    SwitchIconFormat,
    BulbIconFormat,
    MoonIconFormat,
    StarIconFormat,
    HeartIconFormat,
    StringIconFormat,
    NumberIconFormat,
    MapIconFormat,
    MapJSONBuffer,
    MapJSONIconFormat,
} from "./format/IconFormat";
import {
    SwitchIconValueFormat,
    BulbIconValueFormat,
    MoonIconValueFormat,
    StarIconValueFormat,
    HeartIconValueFormat,
    StringIconValueFormat,
    NumberIconValueFormat,
    Numeric,
    Celsius,
    Fahrenheit,
    KilometerPerHour,
    Percent,
} from "./format/IconValueFormat";
import {
    DashboardIconFormat,
    LinearIconFormat,
    SimpleIconFormat,
    CircularIconFormat,
    MetroIconFormat,
    ProgressIconFormat,
    SpaceIconFormat,
    LiquidIconFormat,
    DialIconFormat,
    FuelIconFormat,
    ControlIconFormat,
} from "./format/GaugeFormat";
import { ChartIconFormat } from "./format/ChartFormat";
import { ImageIconFormat } from "./format/ImageFormat";
import { GaugeFormat } from "./gauge/GaugeTypes";
import { JSONConvert, Shelly2Convert } from "./format/ConvertTypes";
import AppError from "./AppError";
import { createComponentLabeled } from "./units/ComponentLabeled";

const JSXCONTEXT = {
    //React JSX
    createElement,
    Fragment,

    //NodeObject
    Buffer,

    // Antd Components
    Card,

    // HelloIOT Components
    Dashboard,
    DashboardContent,
    DashboardPage,
    InputUnit,
    InputCard: createComponentCard(InputUnit),
    InputLabel: createComponentLabeled(InputUnit, "baselined"),
    Publisher,
    ButtonUnit,
    ButtonCard: createComponentCard(ButtonUnit),
    ButtonLabel: createComponentLabeled(ButtonUnit, "baselined"),
    SwitchUnit,
    SwitchCard: createComponentCard(SwitchUnit),
    SwitchLabel: createComponentLabeled(SwitchUnit, "centeredunit"),
    ViewUnit,
    ViewCard: createComponentCard(ViewUnit),
    ViewLabel: createComponentLabeled(ViewUnit, "baselined"),
    SliderUnit,
    SliderCard: createComponentCard(SliderUnit),
    SliderLabel: createComponentLabeled(SliderUnit),
    SoundUnit,
    LogUnit,
    LogTool,
    NotifyUnit,
    KeypadUnit,
    DisconnectUnit,
    SoundAlarmUnit,
    ModalUnit,

    // Icons
    faUpload,
    faDownload,
    faCodeBranch,
    faBars,
    faImage,
    faBolt,
    faLightbulb,
    faStar,
    faPaperPlane,
    faTurnDown,
    faCircleXmark,
    faPlay,
    faPause,
    faBan,
    faPencil,
    faCircleExclamation,
    faPowerOff,
    faSpinner,

    // Format types
    ToIconFormat,
    ToIconValueFormat,
    ONOFFNumber,
    ONOFFStr,

    // ValueFormats
    MessageValueFormat,
    StringValueFormat,
    JSONValueFormat,
    HEXValueFormat,
    Base64ValueFormat,
    SwitchValueFormat,
    NumberValueFormat,
    PlcValueFormat,

    // Units
    Numeric,
    Celsius,
    Fahrenheit,
    KilometerPerHour,
    Percent,

    // IconFormats
    DimIconFormat,
    SwitchIconFormat,
    BulbIconFormat,
    MoonIconFormat,
    StarIconFormat,
    HeartIconFormat,
    StringIconFormat,
    NumberIconFormat,
    MapIconFormat,
    MapJSONBuffer,
    MapJSONIconFormat,

    // IconFormats Gauges
    DashboardIconFormat,
    LinearIconFormat,
    SimpleIconFormat,
    CircularIconFormat,
    MetroIconFormat,
    ProgressIconFormat,
    SpaceIconFormat,
    LiquidIconFormat,
    DialIconFormat,
    FuelIconFormat,
    ControlIconFormat,
    GaugeFormat,

    // IconFormats Chart
    ChartIconFormat,

    // IconFormats Image
    ImageIconFormat,

    // IconValueFormats
    SwitchIconValueFormat,
    BulbIconValueFormat,
    MoonIconValueFormat,
    StarIconValueFormat,
    HeartIconValueFormat,
    StringIconValueFormat,
    NumberIconValueFormat,

    // Converters
    JSONConvert,
    Shelly2Convert,
};

const JSXCONTEXTKEYS: string[] = [];
const JSXCONTEXTVALUES: object[] = [];
for (const [key, value] of Object.entries(JSXCONTEXT)) {
    JSXCONTEXTKEYS.push(key);
    JSXCONTEXTVALUES.push(value);
}

const getErrorMessage = (error: unknown, msg: string = "Unknown error") => {
    if (error instanceof Error) {
        return error.message;
    }
    return msg;
};

type JsxCompileResult =
    | { status: "loading" }
    | { status: "compile-error"; message: string }
    | { status: "execute-error"; message: string }
    | { status: "ready"; output: string };

/**
 * `@babel/standalone` is ~3 MB and is only needed to compile a custom JSX
 * dashboard, which is an authoring action, not a page load. It is imported on
 * demand so the embedded client's first paint stays small (`vite.config.ts`
 * keeps it in its own chunk and out of the service-worker precache).
 */
async function compileJsx(jsx: string): Promise<string> {
    const Babel = await import("@babel/standalone");
    const result = Babel.transform(jsx, {
        presets: [
            [
                "react",
                {
                    pragma: "createElement",
                    pragmaFrag: "Fragment",
                },
            ],
        ],
    });
    return result.code ?? "";
}

const JSXRender: React.FC<{ jsx: string }> = ({ jsx }) => {
    const [result, setResult] = useState<JsxCompileResult>({ status: "loading" });

    useEffect(() => {
        if (!jsx || !jsx.trim()) {
            setResult({ status: "compile-error", message: "JSX code is empty." });
            return;
        }

        let cancelled = false;
        setResult({ status: "loading" });

        compileJsx(jsx)
            .then((output) => {
                if (cancelled) return;
                if (!output) {
                    setResult({
                        status: "execute-error",
                        message: "JSX compiled code is empty",
                    });
                    return;
                }
                setResult({ status: "ready", output });
            })
            .catch((error: unknown) => {
                if (cancelled) return;
                setResult({
                    status: "compile-error",
                    message: getErrorMessage(error, "Unknown compilation error"),
                });
            });

        return () => {
            cancelled = true;
        };
    }, [jsx]);

    if (result.status === "loading") {
        return (
            <Card loading style={{ minHeight: 120 }}>
                {null}
            </Card>
        );
    }

    if (result.status === "compile-error") {
        return (
            <AppError
                title="Failed to compile JSX code"
                errorMessage={result.message}
                jsx={jsx}
            />
        );
    }

    if (result.status === "execute-error") {
        return (
            <AppError
                title="Failed to execute JSX code"
                errorMessage={result.message}
                jsx={jsx}
            />
        );
    }

    const output = result.output;

    let fn;
    try {
        fn = new Function(...JSXCONTEXTKEYS, "output", "return eval(output);");
    } catch (error) {
        return (
            <AppError
                title="Failed to execute JSX code"
                errorMessage={getErrorMessage(
                    error,
                    "Unknown JSX evaluation error",
                )}
                jsx={jsx}
            />
        );
    }

    try {
        return fn(...JSXCONTEXTVALUES, output);
    } catch (error) {
        return (
            <AppError
                title="Failed to execute JSX code"
                errorMessage={getErrorMessage(
                    error,
                    "Unknown JSX execution error",
                )}
                jsx={jsx}
            />
        );
    }
};

const AppDashboard: React.FC<{ jsx: string; css?: string }> = React.memo(
    ({ jsx, css }) => (
        <>
            {css && (
                <link
                    rel="stylesheet"
                    type="text/css"
                    href={`data:text/css;base64,${btoa(css)}`} //Buffer.from(data).toString('base64');
                ></link>
            )}
            <JSXRender jsx={jsx} />
        </>
    ),
);
export default AppDashboard;
