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

import { FileInfo } from "./UploadRaw";
import { cyrb53str } from "../CryptFunctions";
import { isSmartehHosted } from "../smarteh/SmartehSso";
import type { QoS, IConnectPacket } from "mqtt-packet";

export type ConnectInfo = {
    clientId: string;
    url: string;
    keepalive: number;
    protocolVersion: IConnectPacket["protocolVersion"];
    clean: boolean;
    connectTimeout: number;
    reconnectPeriod: number;
    will: boolean;
    willtopic: string;
    willqos: QoS;
    willretain: boolean;
    willpayload: string;
    dashboard: FileInfo;
    dashboardcss: FileInfo;
};

const STORECONNECTINFO = "myh-info-" + cyrb53str(window.location.href);

export const loadResourceConnectInfo = async (
    res: string,
): Promise<ConnectInfo> => {
    const infofetch = fetch(
        new URL(`../assets/resources/${res}/connectinfo.json`, import.meta.url),
    );
    const jsxfetch = fetch(
        new URL(`../assets/resources/${res}/dashboardjsx.txt`, import.meta.url),
    );
    const cssfetch = fetch(
        new URL(`../assets/resources/${res}/dashboardcss.txt`, import.meta.url),
    );
    const [infobody, jsxbody, cssbody] = await Promise.all([
        infofetch,
        jsxfetch,
        cssfetch,
    ]);
    const [infodata, jsxdata, cssdata] = await Promise.all([
        infobody.json(),
        jsxbody.text(),
        cssbody.text(),
    ]);
    infodata.dashboard.data = jsxdata;
    infodata.dashboardcss.data = cssdata;
    return infodata;
};

export const loadStoreConnectInfo = async (): Promise<ConnectInfo> => {
    try {
        return JSON.parse(localStorage.getItem(STORECONNECTINFO) ?? "");
    } catch {
        const basicsampledata = await fetch(
            new URL("../assets/sampledata/basic.jsx.txt", import.meta.url),
        );
        return {
            clientId: "",
            url: "wss://cloud.smarteh.com/mqtt-ws",
            keepalive: 60,
            protocolVersion: 5,
            clean: true,
            connectTimeout: 30000,
            reconnectPeriod: 1000,
            will: false,
            willtopic: "",
            willqos: 0,
            willretain: false,
            willpayload: "",
            dashboard: {
                name: "basic.jsx",
                type: "text/jsx",
                data: await basicsampledata.text(),
            },
            dashboardcss: {
                name: "dashboard.css",
                type: "text/css",
                data: "",
            },
        };
    }
};

export const saveStoreConnectInfo = (connectInfo: ConnectInfo): void => {
    writeStorage(STORECONNECTINFO, JSON.stringify(connectInfo));
};

/**
 * localStorage is not guaranteed to be writable: private modes and a blocked
 * cookie policy make `setItem` throw, and that used to abort the connect
 * handler. Persistence is a convenience, so a failure is swallowed rather than
 * stopping the connection.
 */
const writeStorage = (key: string, value: string): void => {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Not remembered, but the session still works.
    }
};

export type ConnectCredentials = {
    username: string;
    password: string;
};

export const defaultConnectCredentials: ConnectCredentials = {
    username: "",
    password: "",
};

const STORECONNECTCREDENTIALS =
    "myh-credentials-" + cyrb53str(window.location.href);

export const loadStoreConnectCredentials = (): ConnectCredentials => {
    try {
        return JSON.parse(localStorage.getItem(STORECONNECTCREDENTIALS) ?? "");
    } catch {
        return defaultConnectCredentials;
    }
};

export const saveStoreConnectCredentials = (
    connectCredentials: ConnectCredentials,
): void => {
    // Hosted by the dashboard, the password is a short-lived ticket minted from
    // the session and re-minted on every load, so storing it (or a manually
    // typed broker password) would keep a secret in localStorage past the
    // session it belongs to. Only the username is kept, so a fallback connect
    // asks for the password alone.
    const payload: ConnectCredentials = isSmartehHosted()
        ? { username: connectCredentials.username, password: "" }
        : connectCredentials;
    writeStorage(STORECONNECTCREDENTIALS, JSON.stringify(payload));
};

export enum ConnectedStatus {
    CONNECTED,
    DISCONNECTED,
}
const connectedstatuskeys = Object.keys(ConnectedStatus);

const STORECONNECTED = "myh-connected-" + cyrb53str(window.location.href);

export const loadStoreConnected = (): ConnectedStatus => {
    try {
        const connectedstatus = localStorage.getItem(
            STORECONNECTED,
        ) as keyof typeof ConnectedStatus;
        if (connectedstatuskeys.includes(connectedstatus)) {
            return ConnectedStatus[
                connectedstatus
            ] as unknown as ConnectedStatus;
        }
        return ConnectedStatus.DISCONNECTED;
    } catch {
        return ConnectedStatus.DISCONNECTED;
    }
};

export const saveStoreConnectConnected = (connected: ConnectedStatus): void => {
    writeStorage(STORECONNECTED, ConnectedStatus[connected]);
};
