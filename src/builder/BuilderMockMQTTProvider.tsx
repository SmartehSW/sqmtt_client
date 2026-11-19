import React, { useCallback, useMemo, useRef, type ReactNode } from "react";
import type { IClientPublishOptions, IClientSubscribeOptions } from "mqtt";
import {
    MQTTContext,
    type MQTTContextValue,
    type MQTTMessage,
    type SubscribeHandler,
} from "../mqtt/MQTTContext";
import { demoPayloadBuffer } from "./builderFormat";
import type { BuilderWidget } from "./types";

type BuilderMockMQTTProviderProps = {
    widgets: BuilderWidget[];
    children: ReactNode;
};

const BuilderMockMQTTProvider: React.FC<BuilderMockMQTTProviderProps> = ({
    widgets,
    children,
}) => {
    const widgetsRef = useRef(widgets);
    widgetsRef.current = widgets;

    const subscribe = useCallback(
        (
            topic: string,
            callback: (mqttmessage: MQTTMessage) => void,
            _options?: IClientSubscribeOptions,
        ): SubscribeHandler | null => {
            const handler: SubscribeHandler = { topic, listener: callback };
            const matchWidget = widgetsRef.current.find(w => {
                const t = String(w.props.topic ?? w.props.subtopic ?? "");
                return t && topic === t;
            });
            const props = matchWidget?.props ?? { formatKind: "string" };
            const message = demoPayloadBuffer(props);
            const payload: MQTTMessage = {
                topic,
                message,
                time: Date.now(),
                value: message.toString("utf8"),
            };
            window.setTimeout(() => callback(payload), 0);
            return handler;
        },
        [],
    );

    const contextValue = useMemo<MQTTContextValue>(
        () => [
            {
                status: "Connected",
                ready: true,
                connected: true,
                options: { clientId: "builder-preview" },
            },
            {
                brokerconnect: () => {},
                brokerdisconnect: () => {},
                subscribe,
                unsubscribe: () => {},
                publish: (
                    _topic: string,
                    _message: Buffer | string,
                    _options?: IClientPublishOptions,
                ) => {},
            },
        ],
        [subscribe],
    );

    return (
        <MQTTContext.Provider value={contextValue}>{children}</MQTTContext.Provider>
    );
};

export default BuilderMockMQTTProvider;
