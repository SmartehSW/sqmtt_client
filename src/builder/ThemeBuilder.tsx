import React, { useCallback, useState } from "react";
import { Card, ColorPicker, Form, InputNumber, Select, Tabs, Typography } from "antd";
import type { FileInfo } from "../connection/UploadRaw";
import UploadRaw from "../connection/UploadRaw";
import type { BuilderMessages } from "../i18n/builderMessages";
import { DEFAULT_THEME, type ThemeConfig } from "./types";
import { generateThemeCss, parseThemeFromCss } from "./cssGenerator";

export type ThemeBuilderLabels = BuilderMessages;

type ThemeBuilderProps = {
    value?: FileInfo;
    onChange?: (v?: FileInfo) => void;
    labels: BuilderMessages;
};

const ThemeBuilder: React.FC<ThemeBuilderProps> = ({ value, onChange, labels }) => {
    const [theme, setTheme] = useState<ThemeConfig>(() => {
        const parsed = value?.data ? parseThemeFromCss(value.data) : null;
        return parsed ?? { ...DEFAULT_THEME };
    });
    const [tab, setTab] = useState("visual");

    const applyTheme = useCallback(
        (next: ThemeConfig) => {
            setTheme(next);
            onChange?.({
                name: value?.name ?? "dashboard.css",
                type: "text/css",
                data: generateThemeCss(next),
            });
        },
        [onChange, value?.name],
    );

    const visual = (
        <Card size="small" title={labels.themeTitle}>
            <Form layout="vertical" size="small">
                <Form.Item label={labels.pageBackground}>
                    <ColorPicker
                        value={theme.pageBackground}
                        onChange={c =>
                            applyTheme({
                                ...theme,
                                pageBackground: c.toHexString(),
                            })
                        }
                    />
                </Form.Item>
                <Form.Item label={labels.cardBackground}>
                    <ColorPicker
                        value={theme.cardBackground}
                        onChange={c =>
                            applyTheme({
                                ...theme,
                                cardBackground: c.toHexString(),
                            })
                        }
                    />
                </Form.Item>
                <Form.Item label={labels.accentColor}>
                    <ColorPicker
                        value={theme.accentColor}
                        onChange={c =>
                            applyTheme({
                                ...theme,
                                accentColor: c.toHexString(),
                            })
                        }
                    />
                </Form.Item>
                <Form.Item label={labels.textColor}>
                    <ColorPicker
                        value={theme.textColor}
                        onChange={c =>
                            applyTheme({
                                ...theme,
                                textColor: c.toHexString(),
                            })
                        }
                    />
                </Form.Item>
                <Form.Item label={labels.borderRadius}>
                    <InputNumber
                        min={0}
                        max={24}
                        value={theme.borderRadius}
                        onChange={v =>
                            applyTheme({
                                ...theme,
                                borderRadius: typeof v === "number" ? v : 8,
                            })
                        }
                        style={{ width: "100%" }}
                    />
                </Form.Item>
                <Form.Item label={labels.buttonStyle}>
                    <Select
                        value={theme.buttonClass}
                        onChange={v => applyTheme({ ...theme, buttonClass: v })}
                        options={[
                            {
                                value: "myhButtonCard",
                                label: labels.buttonStyles.standard,
                            },
                            {
                                value: "btn-icontop",
                                label: labels.buttonStyles.iconOnTop,
                            },
                        ]}
                        style={{ width: "100%" }}
                    />
                </Form.Item>
            </Form>
            <Typography.Paragraph type="secondary">{labels.themeHint}</Typography.Paragraph>
        </Card>
    );

    return (
        <Tabs
            activeKey={tab}
            onChange={setTab}
            items={[
                { key: "visual", label: labels.visualTab, children: visual },
                {
                    key: "advanced",
                    label: labels.advancedTab,
                    children: (
                        <UploadRaw
                            accept=".css"
                            value={value}
                            onChange={onChange}
                            className="myhConnectionForm-dashboardcss"
                        />
                    ),
                },
            ]}
        />
    );
};

export default ThemeBuilder;
