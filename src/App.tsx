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

import React, { useEffect, useRef } from "react";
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
import { loadSmartehSso } from "./smarteh/SmartehSso";
import { useMQTTContext } from "./mqtt/MQTTHooks";
import MQTTProvider from "./mqtt/MQTTProvider";
import { useAppSelector, useAppDispatch } from "./app/hooks";
import { selectStatus, statusError } from "./app/sliceConnection";
import { statusLoading, statusReady } from "./app/sliceConnection";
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

    useEffect(() => {
        if (status.name === "READY") {
            if (status.connected === ConnectedStatus.CONNECTED) {
                const {
                    clientId,
                    url,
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
                const { username, password } = status.connectCredentials;
                brokerconnect({
                    url,
                    options: {
                        username,
                        password,
                        clientId,
                        keepalive,
                        protocolId: protocolVersion === 3 ? "MQIsdp" : "MQTT",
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
                    },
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

                // SmartehCloud SSO: when the app is hosted by the dashboard it
                // receives a short-lived MQTT ticket and connects immediately,
                // so the user never re-enters broker credentials. Any failure
                // falls back to the normal connect screen.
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

    // When an SSO ticket is rejected (for example after the 8h TTL) fall back
    // to the manual connect screen once instead of leaving the user stuck on
    // an error page. The username is kept so only the password has to be typed.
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

    if (status.connected === ConnectedStatus.DISCONNECTED) {
        // Connection Component
        if (APPMODE === AppMode.DASHBOARD) {
            return (
                <ConnectRemote
                    connectInfo={status.connectInfo}
                    connectCredentials={status.connectCredentials}
                />
            );
        }
        // mode === STANDARD (Default)
        return (
            <ConnectStored
                connectInfo={status.connectInfo}
                connectCredentials={status.connectCredentials}
            />
        );
    }

    // Application connected!!!

    if (error) {
        return (
            <AppError
                title={t.app.mqttConnectFailed}
                errorMessage={error.message}
            />
        );
    }
    const jsx = status.connectInfo.dashboard.data;
    const css = status.connectInfo.dashboardcss.data;
    return <AppDashboard jsx={jsx} css={css} />;
};

export default App;
