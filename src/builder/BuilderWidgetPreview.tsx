import React from "react";
import { Card, Typography } from "antd";
import { createComponentCard } from "../units/ComponentCard";
import InputUnit from "../units/InputUnit";
import ViewUnit from "../units/ViewUnit";
import ButtonUnit from "../units/ButtonUnit";
import SwitchUnit from "../units/SwitchUnit";
import SliderUnit from "../units/SliderUnit";
import LogTool from "../units/LogTool";
import { buildIconFormat, buildLimitsFormat, buildValueFormat } from "./builderFormat";
import type { BuilderWidget } from "./types";
import { useI18n } from "../i18n/LocaleProvider";

const InputCard = createComponentCard(InputUnit);
const ViewCard = createComponentCard(ViewUnit);
const SliderCard = createComponentCard(SliderUnit);
const SwitchCard = createComponentCard(SwitchUnit);

type BuilderWidgetPreviewProps = {
    widget: BuilderWidget;
    className?: string;
};

const BuilderWidgetPreview: React.FC<BuilderWidgetPreviewProps> = ({
    widget,
    className = "",
}) => {
    const { t } = useI18n();
    const p = widget.props;
    const cls = className;

    const retain = p.retain
        ? { puboptions: { retain: true as const } }
        : {};

    switch (widget.typeId) {
        case "inputCard":
            return (
                <InputCard
                    className={cls}
                    title={String(p.title ?? "")}
                    topic={String(p.topic ?? "")}
                    format={buildValueFormat(p)}
                    {...retain}
                />
            );
        case "viewCard":
            return (
                <ViewCard
                    className={cls}
                    title={String(p.title ?? "")}
                    topic={String(p.topic ?? "")}
                    format={buildIconFormat(p)}
                />
            );
        case "sliderUnit":
            return (
                <SliderCard
                    className={cls}
                    title={String(p.title ?? "")}
                    topic={String(p.topic ?? "")}
                    format={buildLimitsFormat(p)}
                    {...retain}
                />
            );
        case "switchUnit":
            return (
                <SwitchUnit
                    className={cls}
                    pubtopic={String(p.topic ?? "")}
                    subtopic={String(p.topic ?? "")}
                    {...retain}
                />
            );
        case "switchCard":
            return (
                <SwitchCard
                    className={cls}
                    title={String(p.title ?? "")}
                    topic={String(p.topic ?? "")}
                    {...retain}
                />
            );
        case "buttonUnit": {
            const btnClass =
                p.buttonClass && String(p.buttonClass).trim()
                    ? String(p.buttonClass)
                    : "myhButtonCard";
            return (
                <ButtonUnit
                    className={[cls, btnClass].filter(Boolean).join(" ")}
                    topic={String(p.topic ?? "")}
                    format={buildValueFormat(p)}
                    icon={String(p.icon ?? "")}
                    {...retain}
                >
                    {String(p.label ?? "Button")}
                </ButtonUnit>
            );
        }
        case "viewUnit":
            return (
                <ViewUnit
                    className={cls}
                    subtopic={String(p.subtopic ?? p.topic ?? "")}
                    format={buildIconFormat(p)}
                />
            );
        case "logTool":
            return (
                <Card className={cls} title={String(p.title ?? "Log")}>
                    <LogTool subtopic={String(p.topic ?? "#")} />
                </Card>
            );
        case "card":
            return (
                <Card className={cls} title={String(p.title ?? "Group")}>
                    {(widget.children ?? []).length === 0 ? (
                        <Typography.Text type="secondary">
                            Add widgets to this group in a future update
                        </Typography.Text>
                    ) : (
                        widget.children?.map(child => (
                            <BuilderWidgetPreview
                                key={child.id}
                                widget={child}
                            />
                        ))
                    )}
                </Card>
            );
        default:
            return (
                <Card className={cls}>
                    <Typography.Text>
                        {t.builder.widgets[widget.typeId]}
                    </Typography.Text>
                </Card>
            );
    }
};

export default BuilderWidgetPreview;
