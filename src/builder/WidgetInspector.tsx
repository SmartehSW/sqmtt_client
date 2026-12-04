import React from "react";
import { Form, Input, InputNumber, Select, Switch, Typography } from "antd";
import type { BuilderWidget } from "./types";
import type { BuilderMessages } from "../i18n/builderMessages";
import {
    getIconFormatOptions,
    getLocalizedWidgetDef,
    getValueFormatOptions,
} from "./builderI18n";
import ProjectTopicInput from "../smarteh/ProjectTopicInput";
import { topicSuffix } from "../smarteh/projectTopic";

type WidgetInspectorProps = {
    widget: BuilderWidget | null;
    onChange: (widget: BuilderWidget) => void;
    labels: BuilderMessages;
};

const WidgetInspector: React.FC<WidgetInspectorProps> = ({
    widget,
    onChange,
    labels,
}) => {
    if (!widget) {
        return (
            <Typography.Text type="secondary">{labels.selectWidgetHint}</Typography.Text>
        );
    }

    const def = getLocalizedWidgetDef(labels, widget.typeId);
    const formatOptions =
        widget.typeId === "viewCard" || widget.typeId === "viewUnit"
            ? getIconFormatOptions(labels)
            : getValueFormatOptions(labels);
    const patch = (key: string, value: unknown) => {
        onChange({
            ...widget,
            props: { ...widget.props, [key]: value },
        });
    };

    return (
        <Form layout="vertical" size="small">
            <Typography.Title level={5} style={{ marginTop: 0 }}>
                {labels.propertiesTitle}: {def.label}
            </Typography.Title>
            {def.fields.map(field => (
                <Form.Item key={field.key} label={field.label}>
                    {field.type === "boolean" ? (
                        <Switch
                            checked={Boolean(widget.props[field.key])}
                            onChange={checked => patch(field.key, checked)}
                        />
                    ) : field.type === "select" ? (
                        <Select
                            value={String(
                                widget.props[field.key] ??
                                    field.options?.[0]?.value ??
                                    "",
                            )}
                            options={field.options}
                            onChange={v => patch(field.key, v)}
                            style={{ width: "100%" }}
                        />
                    ) : field.type === "format" ? (
                        <Select
                            value={String(widget.props[field.key] ?? "string")}
                            options={formatOptions}
                            onChange={v => patch(field.key, v)}
                            style={{ width: "100%" }}
                        />
                    ) : field.type === "topic" ? (
                        <ProjectTopicInput
                            value={topicSuffix(String(widget.props[field.key] ?? ""))}
                            placeholder={field.placeholder}
                            onChange={e => patch(field.key, e.target.value)}
                        />
                    ) : (
                        <Input
                            value={String(widget.props[field.key] ?? "")}
                            placeholder={field.placeholder}
                            onChange={e => patch(field.key, e.target.value)}
                        />
                    )}
                </Form.Item>
            ))}
            {widget.props.formatKind === "numeric" && (
                <div>
                    <Form.Item label={labels.formatMin}>
                        <InputNumber
                            value={widget.props.formatMin as number}
                            onChange={v => patch("formatMin", v ?? 0)}
                            style={{ width: "100%" }}
                        />
                    </Form.Item>
                    <Form.Item label={labels.formatMax}>
                        <InputNumber
                            value={widget.props.formatMax as number}
                            onChange={v => patch("formatMax", v ?? 100)}
                            style={{ width: "100%" }}
                        />
                    </Form.Item>
                    <Form.Item label={labels.formatStep}>
                        <InputNumber
                            value={widget.props.formatStep as number}
                            onChange={v => patch("formatStep", v)}
                            style={{ width: "100%" }}
                        />
                    </Form.Item>
                </div>
            )}
        </Form>
    );
};

export default WidgetInspector;
