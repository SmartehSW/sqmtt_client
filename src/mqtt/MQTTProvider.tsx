/*
SmartehMqtt
Copyright (C) 2021-2024 Adrián Romero
GNU GPL v3
*/

import React, { useRef, useState, ReactNode } from "react";
import { Buffer } from "buffer";
import mqtt from "mqtt";
import type { QoS } from "mqtt-packet";
import {
    MqttClient,
    IClientSubscribeOptions,
    IClientPublishOptions,
    IPublishPacket,
} from "mqtt";
import match from "mqtt-match";
import { isPlcPayload } from "../format/PlcValueFormat";
import { resolveMqttUrl, sameOriginMqttUrl } from "./sameOriginSocket";
import { withProjectTopic } from "../smarteh/projectTopic";

import type {
    MQTTStatus,
    MQTTConnectInfo,
    MQTTContextValue,
    MQTTMessage,
    SubscribeHandler,
} from "./MQTTContext";
import { MQTTContext } from "./MQTTContext";

const MQTTProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const connectGen = useRef(0);
    const [state, setState] = useState<{
        status: MQTTStatus;
        error?: Error;
        client?: MqttClient;
        _subscriptions: SubscribeHandler[];
    }>({
        status: "Disconnected",
        _subscriptions: [],
    });

    const pubsubTopic = (topic: string): string => {
        const clientoptions = state.client?.options;
        return withProjectTopic(
            topic
                .replace("$[clientId]", clientoptions?.clientId ?? "$[clientId]")
                .replace("$[username]", clientoptions?.username ?? "$[username]"),
        );
    };

    const disconnect = () => {
        state.client?.end();
        state.client?.removeAllListeners();
        setState(s => ({
            status: "Disconnected",
            _subscriptions: s._subscriptions,
        }));
    };

    const connect = ({ url, options }: MQTTConnectInfo) => {
        const gen = ++connectGen.current;
        disconnect();

        void (async () => {
        const target = resolveMqttUrl(url);
        if (gen !== connectGen.current) return;

        try {
            // No `rejectUnauthorized: false` here. It is a Node-only mqtt.js
            // option: a browser ignores it, so it changed nothing today, but it
            // advertised "we accept any certificate" to anyone reading the
            // code and would take effect if this bundle ever ran in Electron or
            // in a Node harness. TLS trust in the browser comes from the
            // browser's own trust store; a self-signed broker certificate has
            // to be installed there, not disabled here.
            // Console `new WebSocket('wss://…/mqtt-ws',['mqtt'])` returns
            // WS_OK in this Chrome, but mqtt.js opens `wss://host:443/mqtt-ws`
            // and that upgrade fails. Force the exact working URL/socket.
            const wsUrl = sameOriginMqttUrl() ?? target;
            console.info("[mqtt] connect", target, "→", wsUrl);
            const client: MqttClient = mqtt.connect(target, {
                ...options,
                ...(target.includes("/mqtt-ws") ? { path: "/mqtt-ws" } : {}),
                transformWsUrl: () => wsUrl,
                createWebsocket: (_url, protocols) => {
                    const proto = Array.isArray(protocols)
                        ? protocols
                        : ["mqtt"];
                    console.info("[mqtt] websocket", wsUrl, proto);
                    const ws = new WebSocket(wsUrl, proto);
                    ws.addEventListener("close", ev => {
                        console.warn(
                            "[mqtt] ws close",
                            ev.code,
                            ev.reason || "(no reason)",
                            "clean=",
                            ev.wasClean,
                        );
                    });
                    return ws;
                },
            });

            const keepClient = (
                status: MQTTStatus,
            ): void => {
                setState(s =>
                    s.client === client
                        ? {
                              status,
                              client,
                              error: s.error,
                              _subscriptions: s._subscriptions,
                          }
                        : s,
                );
            };

            client.on("connect", () => keepClient("Connected"));

            client.on("error", (err: Error) => {
                setState(s =>
                    s.client === client
                        ? {
                              status: "Error",
                              error:
                                  err instanceof Error
                                      ? err
                                      : new Error("MQTT connection failed"),
                              client,
                              _subscriptions: s._subscriptions,
                          }
                        : s,
                );
            });

            client.on("reconnect", () => keepClient("Reconnecting"));

            client.on("close", () => keepClient("Closed"));

            client.on("offline", () => keepClient("Offline"));

            client.on("disconnect", () => keepClient("Disconnecting"));

            client.on(
                "message",
                (topic: string, message: Buffer, packet: IPublishPacket) => {
                    const raw = message.toString("utf8");

                    let value: string | undefined;
                    let options:
                        | { qos?: QoS; retainValue?: boolean }
                        | undefined;

                    try {
                        const parsed = JSON.parse(raw);
                        if (parsed && typeof parsed === "object") {
                            value =
                                parsed.value !== undefined &&
                                parsed.value !== null
                                    ? String(parsed.value)
                                    : undefined;

                            if (parsed.options) {
                                options = {
                                    qos: parsed.options.qos,
                                    retainValue: parsed.options.retain,
                                };
                            }
                        }
                    } catch {
                        // Not the JSON envelope. Keep the original bytes so a
                        // PLC value (DINT is 4 bytes, not text) can be decoded.
                    }

                    state._subscriptions.forEach(subs => {
                        if (match(subs.topic, topic)) {
                            const legacyMessage =
                                value !== undefined
                                    ? Buffer.from(value, "utf8")
                                    : message;

                            subs.listener({
                                topic,
                                message: legacyMessage,
                                value,
                                options,
                                time: Date.now(),
                                qos: packet.qos,
                                retain: packet.retain,
                                dup: packet.dup,
                            });
                        }
                    });
                },
            );

            setState(s => {
                s._subscriptions.length = 0;
                return {
                    status: "Connecting",
                    client,
                    _subscriptions: s._subscriptions,
                };
            });
        } catch (error) {
            setState(s => ({
                status: "Error",
                error:
                    error instanceof Error
                        ? error
                        : new Error("Unknown MQTT connection error."),
                client: s.client,
                _subscriptions: s._subscriptions,
            }));
        }
        })();
    };

    const subscribe = (
        subtopic: string,
        listener: (mqttmessage: MQTTMessage) => void,
        options?: IClientSubscribeOptions,
    ): SubscribeHandler | null => {
        const topic = pubsubTopic(subtopic);
        if (state.client && topic !== "") {
            const handler = { topic, listener };
            state._subscriptions.push(handler);
            if (
                !state._subscriptions.some(
                    s => s !== handler && s.topic === topic,
                )
            ) {
                state.client.subscribe(topic, options || { qos: 0 });
            }
            return handler;
        }
        return null;
    };

    const unsubscribe = (handler: SubscribeHandler | null) => {
        if (state.client && handler) {
            const inx = state._subscriptions.findIndex(s => s === handler);
            if (inx < 0) throw new Error("Not subscribed");

            state._subscriptions.splice(inx, 1);
            if (!state._subscriptions.some(s => s.topic === handler.topic)) {
                state.client.unsubscribe(handler.topic);
            }
        }
    };

    const publish = (
        pubtopic: string,
        message: Buffer | string,
        options?: IClientPublishOptions,
    ) => {
        const topic = pubsubTopic(pubtopic);
        if (!state.client?.connected || !topic) {
            throw new Error("Not connected");
        }

        const qos = options?.qos ?? 0;
        const retain = options?.retain ?? false;
        if (typeof message !== "string" && isPlcPayload(message)) {
            state.client.publish(topic, message, { qos, retain });
            return;
        }

        const value =
            typeof message === "string" ? message : message.toString("utf8");

        const payload = {
            value,
            options: {
                qos: options?.qos,
                retainValue: retain ? "true" : "false",
            },
        };

        state.client.publish(topic, JSON.stringify(payload), { qos, retain });
    };

    const clientoptions = state.client?.options;

    const contextValue: MQTTContextValue = [
        {
            status: state.status,
            error: state.error,
            ready: !!state.client,
            connected: state.client?.connected || false,
            options: {
                protocol: clientoptions?.protocol,
                hostname: clientoptions?.hostname,
                port: clientoptions?.port,
                path: clientoptions?.path,
                protocolId: clientoptions?.protocolId,
                protocolVersion: clientoptions?.protocolVersion,
                username: clientoptions?.username,
                clientId: clientoptions?.clientId,
            },
        },
        {
            brokerconnect: connect,
            brokerdisconnect: disconnect,
            subscribe,
            unsubscribe,
            publish,
        },
    ];

    return (
        <MQTTContext.Provider value={contextValue}>
            {children}
        </MQTTContext.Provider>
    );
};

export default MQTTProvider;
