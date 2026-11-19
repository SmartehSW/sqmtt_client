import React from "react";
import {
    DndContext,
    DragOverlay,
    KeyboardSensor,
    PointerSensor,
    closestCenter,
    useSensor,
    useSensors,
    type DragEndEvent,
    type DragStartEvent,
} from "@dnd-kit/core";
import {
    SortableContext,
    arrayMove,
    rectSortingStrategy,
    sortableKeyboardCoordinates,
    useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button, Card, Space, Typography } from "antd";
import "../dashboard/Dashboard.css";
import BuilderMockMQTTProvider from "./BuilderMockMQTTProvider";
import BuilderWidgetPreview from "./BuilderWidgetPreview";
import { gridSpanClass } from "./builderFormat";
import type { BuilderWidget } from "./types";
import type { DashboardBuilderLabels } from "./DashboardBuilder";

type BuilderGridCanvasProps = {
    pageTitle: string;
    widgets: BuilderWidget[];
    selectedId: string | null;
    labels: DashboardBuilderLabels;
    onSelect: (id: string) => void;
    onReorder: (widgets: BuilderWidget[]) => void;
    onDelete: (id: string) => void;
    onDuplicate: (id: string) => void;
};

function SortableGridItem({
    widget,
    selected,
    onSelect,
    onDelete,
    onDuplicate,
    labels,
}: {
    widget: BuilderWidget;
    selected: boolean;
    onSelect: () => void;
    onDelete: (e: React.MouseEvent) => void;
    onDuplicate: (e: React.MouseEvent) => void;
    labels: DashboardBuilderLabels;
}) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
        useSortable({ id: widget.id });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
    };

    const span = gridSpanClass(widget.props.span);

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={[
                "myh-builder-grid-item",
                span,
                selected ? "myh-builder-grid-item--selected" : "",
            ]
                .filter(Boolean)
                .join(" ")}
            onClick={e => {
                e.stopPropagation();
                onSelect();
            }}
        >
            <div className="myh-builder-grid-item-toolbar">
                <button
                    type="button"
                    className="myh-builder-drag-handle"
                    {...attributes}
                    {...listeners}
                    onClick={e => e.stopPropagation()}
                    title={labels.dragToReorder}
                >
                    ⋮⋮
                </button>
                <Space size={4} onClick={e => e.stopPropagation()}>
                    <Button size="small" onClick={onDuplicate}>
                        {labels.duplicateWidget}
                    </Button>
                    <Button size="small" danger onClick={onDelete}>
                        {labels.deleteWidget}
                    </Button>
                </Space>
            </div>
            <div className="myh-builder-grid-item-preview">
                <BuilderWidgetPreview widget={widget} />
            </div>
        </div>
    );
}

const BuilderGridCanvas: React.FC<BuilderGridCanvasProps> = ({
    pageTitle,
    widgets,
    selectedId,
    labels,
    onSelect,
    onReorder,
    onDelete,
    onDuplicate,
}) => {
    const [activeDragId, setActiveDragId] = React.useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveDragId(String(event.active.id));
    };

    const handleDragEnd = (event: DragEndEvent) => {
        setActiveDragId(null);
        const { active, over } = event;
        if (!over || active.id === over.id) return;
        const oldIndex = widgets.findIndex(w => w.id === active.id);
        const newIndex = widgets.findIndex(w => w.id === over.id);
        if (oldIndex < 0 || newIndex < 0) return;
        onReorder(arrayMove(widgets, oldIndex, newIndex));
    };

    const activeWidget = activeDragId
        ? widgets.find(w => w.id === activeDragId)
        : null;

    return (
        <BuilderMockMQTTProvider widgets={widgets}>
            <div className="myh-builder-canvas">
                <Typography.Title level={4} className="myh-builder-page-title">
                    {pageTitle}
                </Typography.Title>
                <Typography.Text type="secondary" className="myh-builder-grid-hint">
                    {labels.gridHint}
                </Typography.Text>
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={widgets.map(w => w.id)}
                        strategy={rectSortingStrategy}
                    >
                        <div className="myhDashboardPage myh-builder-grid-surface">
                            {widgets.length === 0 ? (
                                <div className="myh-builder-empty span-all">
                                    <Typography.Text type="secondary">
                                        {labels.emptyCanvas}
                                    </Typography.Text>
                                </div>
                            ) : (
                                widgets.map(w => (
                                    <SortableGridItem
                                        key={w.id}
                                        widget={w}
                                        selected={w.id === selectedId}
                                        labels={labels}
                                        onSelect={() => onSelect(w.id)}
                                        onDelete={e => {
                                            e.stopPropagation();
                                            onDelete(w.id);
                                        }}
                                        onDuplicate={e => {
                                            e.stopPropagation();
                                            onDuplicate(w.id);
                                        }}
                                    />
                                ))
                            )}
                        </div>
                    </SortableContext>
                    <DragOverlay dropAnimation={null}>
                        {activeWidget ? (
                            <Card size="small" className="myh-builder-drag-overlay">
                                <BuilderWidgetPreview widget={activeWidget} />
                            </Card>
                        ) : null}
                    </DragOverlay>
                </DndContext>
            </div>
        </BuilderMockMQTTProvider>
    );
};

export default BuilderGridCanvas;
