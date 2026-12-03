/*
SmartehMqtt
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

import React, { useEffect, useRef, useState } from "react";
import { App as AntApp } from "antd";
import { Provider } from "react-redux";
import { Buffer } from "buffer";
import { store } from "./app/store";
import { LocaleProvider } from "./i18n/LocaleProvider";
import { useI18n } from "./i18n/LocaleProvider";
import ConnectStored from "./connection/ConnectStored";
import ConnectRemote from "./connection/ConnectRemote";
import AppDashboard from "./AppDashboard";
import {
    ConnectInfo,
    loadStoreConnectInfo,
    loadStoreConnectCredentials,
    loadStoreConnected,
    loadResourceConnectInfo,
    ConnectCredentials,
    ConnectedStatus,
} from "./connection/ConnectionInfo";
import { isSmartehHosted, loadSmartehSso } from "./smarteh/SmartehSso";
import { useMQTTContext } from "./mqtt/MQTTHooks";
import MQTTProvider from "./mqtt/MQTTProvider";
import { useAppSelector, useAppDispatch } from "./app/hooks";
import { selectStatus, statusError } from "./app/sliceConnection";
import { statusLoading, statusReady } from "./app/sliceConnection";
import type { StatusReady } from "./app/sliceConnection";
import {
    disconnect,
    loadConnectionCredentials,
} from "./app/sliceConnection";
import AppError from "./AppError";
import "antd/dist/reset.css";
import "./assets/main.css";
import AppLoading from "./AppLoading";
import AppErrorLoad from "./AppErrorLoad";

enum AppMode {
    DASHBOARD,
    STANDARD,
}
const appmodekeys = Object.keys(AppMode);

const appmode = import.meta.env.VITE_MYH_APPMODE as keyof typeof AppMode;

let APPMODE: AppMode;
if (appmodekeys.includes(appmode)) {
    APPMODE = AppMode[appmode] as unknown as AppMode;
} else {
    APPMODE = AppMode.STANDARD;
}

/** Broker options shared by the initial connect and the SSO ticket refresh. */
function brokerOptions(status: StatusReady, password: string) {
    const {
        clientId,
        keepalive,
        protocolVersion,
        clean,
        connectTimeout,
        reconnectPeriod,
        will,
        willtopic,
        willqos,
        willretain,
        willpayload,
    } = status.connectInfo;

    return {
        username: status.connectCredentials.username,
        password,
        clientId,
        keepalive,
        protocolId: protocolVersion === 3 ? ("MQIsdp" as const) : ("MQTT" as const),
        protocolVersion,
        clean,
        connectTimeout,
        reconnectPeriod,
        will: will
            ? {
                  topic: willtopic,
                  qos: willqos,
                  retain: willretain,
                  payload: Buffer.from(willpayload || ""),
              }
            : undefined,
    };
}

const App: React.FC = () => (
    <LocaleProvider>
        <AntApp>
            <MQTTProvider>
                <Provider store={store}>
                    <MQTTApp />
                </Provider>
            </MQTTProvider>
        </AntApp>
    </LocaleProvider>
);

const MQTTApp: React.FC = () => {
    const { t } = useI18n();
    const [{ error }, { brokerconnect, brokerdisconnect }] = useMQTTContext();
    const dispatch = useAppDispatch();
    const status = useAppSelector(selectStatus);
    const ssoFallback = useRef(false);
    /** Lifetime of the dashboard ticket that is currently in use. */
    const ssoTicket = useRef<{ expiresIn: number; password: string }>({
        expiresIn: 0,
        password: "",
    });
    /** Latest `status`, read by the refresh timer without re-arming it. */
    const statusRef = useRef(status);
    statusRef.current = status;
    /** Bumped after a ticket refresh so the next one gets scheduled. */
    const [ssoTick, setSsoTick] = useState(0);

    useEffect(() => {
        if (status.name === "READY") {
            if (status.connected === ConnectedStatus.CONNECTED) {
                brokerconnect({
                    url: status.connectInfo.url,
                    options: brokerOptions(
                        status,
                        status.connectCredentials.password,
                    ),
                });
            } else {
                // ConnectedStatus.DISCONNECTED;
                brokerdisconnect();
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status.name, status.name === "READY" ? status.connected : null]);

    useEffect(() => {
        if (status.name === "INITIAL") {
            dispatch(statusLoading());
            const loadConfiguration = async (): Promise<void> => {
                // Hosted by SmartehCloud: SSO first, zero localStorage / sample
                // fetches. Those writes hit FILE_ERROR_NO_SPACE in Chrome and
                // then the same-origin WebSocket upgrade fails even though a
                // manual `new WebSocket(...)` from the console can succeed.
                if (isSmartehHosted()) {
                    const sso = await loadSmartehSso();
                    if (sso) {
                        ssoTicket.current = {
                            expiresIn: sso.expiresIn,
                            password: sso.password,
                        };
                        const connectInfo: ConnectInfo = {
                            clientId: "",
                            url:
                                sso.url ??
                                "wss://cloud.smarteh.com/mqtt-ws",
                            keepalive: 60,
                            protocolVersion: 5,
                            clean: true,
                            connectTimeout: 30000,
                            reconnectPeriod: 5000,
                            will: false,
                            willtopic: "",
                            willqos: 0,
                            willretain: false,
                            willpayload: "",
                            dashboard: {
                                name: "hosted.jsx",
                                type: "text/jsx",
                                data: '<DashboardPage title="Smarteh MQTT"></DashboardPage>',
                            },
                            dashboardcss: {
                                name: "dashboard.css",
                                type: "text/css",
                                data: "",
                            },
                        };
                        dispatch(
                            statusReady({
                                connectInfo,
                                connectCredentials: {
                                    username: sso.username,
                                    password: sso.password,
                                },
                                connected: ConnectedStatus.CONNECTED,
                            }),
                        );
                        return;
                    }
                }

                let connectInfo: ConnectInfo;
                let connectCredentials: ConnectCredentials;
                let connected: ConnectedStatus;
                if (APPMODE === AppMode.DASHBOARD) {
                    connectInfo = await loadResourceConnectInfo("dashboard");
                    connectCredentials = loadStoreConnectCredentials();
                    connected = loadStoreConnected();
                } else {
                    // STANDARD (Default)
                    connectInfo = await loadStoreConnectInfo();
                    connectCredentials = loadStoreConnectCredentials();
                    connected = loadStoreConnected();
                }

                // SmartehCloud SSO fallback if hosted detection missed.
                const sso = await loadSmartehSso();
                if (sso) {
                    connectInfo = {
                        ...connectInfo,
                        url: sso.url ?? connectInfo.url,
                    };
                    connectCredentials = {
                        username: sso.username,
                        password: sso.password,
                    };
                    connected = ConnectedStatus.CONNECTED;
                    ssoTicket.current = {
                        expiresIn: sso.expiresIn,
                        password: sso.password,
                    };
                }

                dispatch(
                    statusReady({ connectInfo, connectCredentials, connected }),
                );
            };
            loadConfiguration().catch(error => {
                dispatch(
                    statusError({
                        message: t.app.configLoadError,
                        error,
                    }),
                );
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status]);

    // When an SSO ticket is rejected (for example because the session ended)
    // fall back to the manual connect screen once instead of leaving the user
    // stuck on an error page. The username is kept so only the password has to
    // be typed.
    useEffect(() => {
        if (
            ssoFallback.current ||
            status.name !== "READY" ||
            status.connected !== ConnectedStatus.CONNECTED ||
            !error
        ) {
            return;
        }
        ssoFallback.current = true;
        dispatch(disconnect());
        dispatch(
            loadConnectionCredentials({
                connectCredentials: {
                    username: status.connectCredentials.username,
                    password: "",
                },
            }),
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [error, status]);

    // Dashboard tickets are short-lived. Refresh them a few minutes before
    // they expire and reconnect in place, so a long-running session (or a
    // laptop waking up after a network drop) never lands on a login form.
    // Outside the dashboard `ssoTicket.current.expiresIn` is 0 and this is a
    // no-op.
    useEffect(() => {
        if (
            status.name !== "READY" ||
            status.connected !== ConnectedStatus.CONNECTED ||
            ssoFallback.current ||
            !isSmartehHosted()
        ) {
            return;
        }
        const { expiresIn } = ssoTicket.current;
        if (!expiresIn) return;

        const delay = Math.max(60, expiresIn - 300) * 1000;
        let cancelled = false;
        const timer = window.setTimeout(() => {
            void loadSmartehSso().then(sso => {
                if (cancelled) return;
                if (!sso || sso.password === ssoTicket.current.password) {
                    // Could not mint a ticket right now (upstream down, short
                    // outage, ...). Try again later instead of dropping the
                    // user to the login form.
                    if (!sso) setSsoTick(tick => tick + 1);
                    return;
                }
                ssoTicket.current = {
                    expiresIn: sso.expiresIn,
                    password: sso.password,
                };
                setSsoTick(tick => tick + 1);
                const snapshot = statusRef.current;
                if (
                    snapshot.name !== "READY" ||
                    snapshot.connected !== ConnectedStatus.CONNECTED
                ) {
                    return;
                }
                dispatch(
                    loadConnectionCredentials({
                        connectCredentials: {
                            username: sso.username,
                            password: sso.password,
                        },
                    }),
                );
                // `brokerconnect` replaces the existing client, so the refresh
                // is a single, silent reconnect with the new ticket.
                brokerconnect({
                    url: sso.url ?? snapshot.connectInfo.url,
                    options: brokerOptions(snapshot, sso.password),
                });
            });
        }, delay);

        return () => {
            cancelled = true;
            window.clearTimeout(timer);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [status.name, status.name === "READY" ? status.connected : null, ssoTick]);

    if (status.name === "INITIAL" || status.name === "LOADING") {
        return <AppLoading />;
    }

    if (status.name === "ERROR") {
        return (
            <AppErrorLoad
                title={t.app.errorLoadingTitle}
                error={status.error}
            />
        );
    }

    // Now status === "READY"
    const connectScreen =
        APPMODE === AppMode.DASHBOARD ? (
            <ConnectRemote
                connectInfo={status.connectInfo}
                connectCredentials={status.connectCredentials}
            />
        ) : (
            <ConnectStored
                connectInfo={status.connectInfo}
                connectCredentials={status.connectCredentials}
            />
        );

    return (
        <ViewBoundary
            key={status.connected}
            fallback={connectScreen}
            onCrash={() => {
                brokerdisconnect();
                dispatch(disconnect());
            }}
        >
            {status.connected === ConnectedStatus.DISCONNECTED ? (
                connectScreen
            ) : error ? (
                <AppError
                    title={t.app.mqttConnectFailed}
                    errorMessage={error.message}
                />
            ) : (
                <AppDashboard
                    jsx={status.connectInfo.dashboard.data}
                    css={status.connectInfo.dashboardcss.data}
                />
            )}
        </ViewBoundary>
    );
};

/**
 * A failed effect cleanup used to unmount the whole tree and leave a blank
 * iframe. This boundary stays mounted and puts the connect screen back.
 */
class ViewBoundary extends React.Component<
    {
        fallback: React.ReactNode;
        onCrash: () => void;
        children: React.ReactNode;
    },
    { hasError: boolean }
> {
    state = { hasError: false };

    static getDerivedStateFromError(): { hasError: boolean } {
        return { hasError: true };
    }

    componentDidCatch(error: unknown): void {
        console.error("[mqtt-dashboard] view crashed", error);
        this.props.onCrash();
    }

    render(): React.ReactNode {
        if (this.state.hasError) return this.props.fallback;
        return this.props.children;
    }
}

export default App;
