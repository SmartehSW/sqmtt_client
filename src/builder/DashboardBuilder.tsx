import React, { useCallback, useMemo, useState } from "react";
import { Button, Card, Col, Input, Row, Tabs, Typography } from "antd";
import type { FileInfo } from "../connection/UploadRaw";
import UploadRaw from "../connection/UploadRaw";
import { localizeWidgetCatalog } from "./builderI18n";
import type { BuilderMessages } from "../i18n/builderMessages";
import { getWidgetDef } from "./widgetCatalog";
import {
    type BuilderDocument,
    type BuilderWidget,
    createWidgetId,
    emptyDocument,
} from "./types";
import { fileInfoFromBuilder } from "./jsxGenerator";
import { displayPageTitle, storedPageTitle } from "./pageTitle";
import WidgetInspector from "./WidgetInspector";
import BuilderGridCanvas from "./BuilderGridCanvas";
import "./DashboardBuilder.css";

export type DashboardBuilderLabels = BuilderMessages;

type DashboardBuilderProps = {
    value?: FileInfo;
    onChange?: (v?: FileInfo) => void;
    labels: BuilderMessages;
};

function createWidget(typeId: BuilderWidget["typeId"]): BuilderWidget {
    const def = getWidgetDef(typeId);
    return {
        id: createWidgetId(),
        typeId,
        props: { ...def.defaultProps },
        children: def.supportsChildren ? [] : undefined,
    };
}


const BASIC_TEMPLATE_WIDGETS: BuilderWidget[] = [
    createWidget("inputCard"),
    createWidget("viewCard"),
];

/** Stable reference so an empty page does not rebuild the memo below. */
const NO_WIDGETS: BuilderWidget[] = [];

const DashboardBuilder: React.FC<DashboardBuilderProps> = ({
    value,
    onChange,
    labels,
}) => {
    const [doc, setDoc] = useState<BuilderDocument>(() => emptyDocument());
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [editorTab, setEditorTab] = useState("visual");

    const page = doc.pages[0];
    const widgets = page?.widgets ?? NO_WIDGETS;

    const selectedWidget = useMemo(
        () => widgets.find(w => w.id === selectedId) ?? null,
        [widgets, selectedId],
    );

    const pushDoc = useCallback(
        (next: BuilderDocument) => {
            setDoc(next);
            onChange?.(fileInfoFromBuilder(next, labels.defaultPageTitle));
        },
        [labels.defaultPageTitle, onChange],
    );

    const pageTitleStored = storedPageTitle(page?.title, labels);

    const updateWidgets = useCallback(
        (nextWidgets: BuilderWidget[]) => {
            pushDoc({
                pages: [{ title: pageTitleStored, widgets: nextWidgets }],
            });
        },
        [pageTitleStored, pushDoc],
    );

    const addWidget = (typeId: BuilderWidget["typeId"]) => {
        const w = createWidget(typeId);
        updateWidgets([...widgets, w]);
        setSelectedId(w.id);
    };

    const loadBasicTemplate = () => {
        const next = BASIC_TEMPLATE_WIDGETS.map(w => ({
            ...w,
            id: createWidgetId(),
        }));
        pushDoc({
            pages: [{ title: labels.basicTemplateTitle, widgets: next }],
        });
        setSelectedId(next[0]?.id ?? null);
    };

    const catalog = useMemo(
        () => localizeWidgetCatalog(labels),
        [labels],
    );

    const categories = useMemo(() => {
        const map = new Map<string, typeof catalog>();
        for (const w of catalog) {
            const list = map.get(w.category) ?? [];
            list.push(w);
            map.set(w.category, list);
        }
        return map;
    }, [catalog]);

    const visualPanel = (
        <Row gutter={[12, 12]} className="myh-builder-layout">
            <Col xs={24} lg={5}>
                <Card size="small" title={labels.paletteTitle} className="myh-builder-palette-card">
                    <div className="myh-builder-palette">
                        <Button block onClick={loadBasicTemplate}>
                            {labels.loadBasicTemplate}
                        </Button>
                        {[...categories.entries()].map(([cat, items]) => (
                            <div key={cat} className="myh-builder-palette-category">
                                <Typography.Text
                                    type="secondary"
                                    className="myh-builder-palette-category-title"
                                >
                                    {cat}
                                </Typography.Text>
                                <div className="myh-builder-palette-buttons">
                                    {items.map(item => (
                                        <Button
                                            key={item.id}
                                            size="small"
                                            onClick={() => addWidget(item.id)}
                                        >
                                            + {item.label}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </Col>
            <Col xs={24} lg={12}>
                <Card
                    size="small"
                    title={labels.canvasTitle}
                    extra={
                        <Input
                            size="small"
                            style={{ width: 160 }}
                            value={pageTitleStored}
                            placeholder={labels.pageTitle}
                            onChange={e =>
                                pushDoc({
                                    pages: [
                                        {
                                            title: e.target.value,
                                            widgets,
                                        },
                                    ],
                                })
                            }
                        />
                    }
                >
                    <BuilderGridCanvas
                        pageTitle={displayPageTitle(page?.title, labels)}
                        widgets={widgets}
                        selectedId={selectedId}
                        labels={labels}
                        onSelect={setSelectedId}
                        onReorder={updateWidgets}
                        onDelete={id => {
                            updateWidgets(widgets.filter(x => x.id !== id));
                            if (selectedId === id) setSelectedId(null);
                        }}
                        onDuplicate={id => {
                            const src = widgets.find(w => w.id === id);
                            if (!src) return;
                            const copy: BuilderWidget = {
                                ...src,
                                id: createWidgetId(),
                                props: { ...src.props },
                            };
                            updateWidgets([...widgets, copy]);
                            setSelectedId(copy.id);
                        }}
                    />
                    <p className="myh-builder-hint">{labels.generatedHint}</p>
                </Card>
            </Col>
            <Col xs={24} lg={7}>
                <Card size="small">
                    <WidgetInspector
                        widget={selectedWidget}
                        labels={labels}
                        onChange={updated => {
                            updateWidgets(
                                widgets.map(w =>
                                    w.id === updated.id ? updated : w,
                                ),
                            );
                        }}
                    />
                </Card>
            </Col>
        </Row>
    );

    return (
        <Tabs
            activeKey={editorTab}
            onChange={setEditorTab}
            items={[
                {
                    key: "visual",
                    label: labels.visualTab,
                    children: visualPanel,
                },
                {
                    key: "advanced",
                    label: labels.advancedTab,
                    children: (
                        <UploadRaw
                            accept=".jsx"
                            value={value}
                            onChange={onChange}
                            className="myhConnectionForm-dashboard"
                        />
                    ),
                },
            ]}
        />
    );
};

export default DashboardBuilder;
