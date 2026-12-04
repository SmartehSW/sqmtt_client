/*
SMARTEH — single sign-on bootstrap for the embedded MQTT client.

The dashboard hosts this app under `/mqtt-dashboard/` behind the same
Keycloak/NextAuth session as the rest of the platform. When the app detects
that it is running from there it asks the dashboard (same origin, session
cookie included) for a short-lived MQTT ticket and connects with it, so the
user never types a broker username or password again.

When embedded with `smarteh=embed` inside a sandboxed iframe (no
allow-same-origin), the frame has an opaque origin and cannot use cookies.
The parent injects the ticket via postMessage instead.
*/

import { setProjectTopicId } from "./projectTopic";

export type SmartehSso = {
    /** Broker WSS URL from the management service, when configured. */
    url: string | null;
    /** MQTT username — the signed-in user's e-mail. */
    username: string;
    /** Short-lived ticket used as the MQTT password. */
    password: string;
    /** Ticket lifetime in seconds (0 when unknown). */
    expiresIn: number;
    /** Project the dashboard opened this client from. Topics are locked under it. */
    projectId: string | null;
};

const DEFAULT_API_PATH = "/dashboard/api/mqtt/credentials";
const HOSTED_PATH_PREFIX = "/mqtt-dashboard";
const AUTH_MESSAGE = "smarteh-mqtt-auth";
const READY_MESSAGE = "smarteh-mqtt-ready";

function apiPath(): string {
    const configured = import.meta.env.VITE_SMARTEH_MQTT_API as
        | string
        | undefined;
    return configured && configured.trim() ? configured.trim() : DEFAULT_API_PATH;
}

function searchParams(): URLSearchParams {
    try {
        return new URLSearchParams(window.location.search);
    } catch {
        return new URLSearchParams();
    }
}

/** True when credentials arrive via postMessage (opaque sandboxed embed). */
export const isSmartehEmbed = (): boolean => {
    try {
        return searchParams().get("smarteh") === "embed";
    } catch {
        return false;
    }
};

/** True when the app is served by the SmartehCloud dashboard. */
export const isSmartehHosted = (): boolean => {
    try {
        const params = searchParams();
        const flag = params.get("smarteh");
        if (flag === "1" || flag === "embed") return true;
        return window.location.pathname.startsWith(HOSTED_PATH_PREFIX);
    } catch {
        return false;
    }
};

function normalizeBrokerUrl(url: string | null): string | null {
    try {
        const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
        // In an opaque sandboxed frame location.host is still the URL host.
        const pagePort = `${proto}//${window.location.host}/mqtt-ws`;
        if (!url || /:9002(?:\/|$)/.test(url)) return pagePort;
        return url;
    } catch {
        return url;
    }
}

function waitForPostMessageAuth(timeoutMs = 20000): Promise<SmartehSso | null> {
    return new Promise(resolve => {
        let settled = false;
        const finish = (value: SmartehSso | null) => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            window.removeEventListener("message", onMessage);
            resolve(value);
        };

        const onMessage = (event: MessageEvent) => {
            // Opaque sandboxed child still sees the parent as https://host.
            if (event.origin !== parentOrigin()) return;

            const data = event.data as {
                type?: unknown;
                url?: unknown;
                username?: unknown;
                password?: unknown;
                expiresIn?: unknown;
                projectId?: unknown;
            };
            if (data?.type !== AUTH_MESSAGE) return;
            if (
                typeof data.username !== "string" ||
                typeof data.password !== "string" ||
                !data.username ||
                !data.password
            ) {
                return;
            }
            const url =
                typeof data.url === "string" && data.url.trim()
                    ? normalizeBrokerUrl(data.url.trim())
                    : normalizeBrokerUrl(null);
            const projectId =
                typeof data.projectId === "string" ? data.projectId : null;
            setProjectTopicId(projectId);
            finish({
                url,
                username: data.username,
                password: data.password,
                expiresIn:
                    typeof data.expiresIn === "number" &&
                    Number.isFinite(data.expiresIn)
                        ? data.expiresIn
                        : 0,
                projectId,
            });
        };

        window.addEventListener("message", onMessage);
        // Ask the parent to (re)send the ticket.
        try {
            window.parent.postMessage({ type: READY_MESSAGE }, parentOrigin());
        } catch {
            try {
                window.parent.postMessage({ type: READY_MESSAGE }, "*");
            } catch {
                /* ignore */
            }
        }

        const timer = window.setTimeout(() => {
            console.warn("[smarteh-sso] embed auth timeout");
            finish(null);
        }, timeoutMs);
    });
}

function parentOrigin(): string {
    return `${window.location.protocol}//${window.location.host}`;
}

/**
 * Fetch MQTT credentials from the dashboard. Never throws: any failure falls
 * back to the manual connect screen, which keeps the app usable when the
 * platform integration is not deployed.
 */
export const loadSmartehSso = async (): Promise<SmartehSso | null> => {
    if (!isSmartehHosted()) {
        setProjectTopicId(null);
        return null;
    }

    if (isSmartehEmbed()) {
        return waitForPostMessageAuth();
    }

    try {
        const response = await fetch(apiPath(), {
            method: "POST",
            credentials: "same-origin",
            cache: "no-store",
            headers: { Accept: "application/json" },
        });

        if (!response.ok) {
            const detail = await response.text().catch(() => "");
            console.warn(
                "[smarteh-sso] credential request failed",
                response.status,
                detail.slice(0, 300),
            );
            return null;
        }

        const data = (await response.json()) as {
            ticket?: unknown;
            username?: unknown;
            url?: unknown;
            expiresIn?: unknown;
            projectId?: unknown;
        };

        if (
            typeof data.ticket !== "string" ||
            typeof data.username !== "string" ||
            !data.ticket ||
            !data.username
        ) {
            console.warn("[smarteh-sso] incomplete credential payload");
            return null;
        }

        const url = normalizeBrokerUrl(
            typeof data.url === "string" && data.url.trim()
                ? data.url.trim()
                : null,
        );
        const expiresIn =
            typeof data.expiresIn === "number" && Number.isFinite(data.expiresIn)
                ? data.expiresIn
                : 0;
        const projectId =
            typeof data.projectId === "string" ? data.projectId : null;
        setProjectTopicId(projectId);

        return {
            url,
            username: data.username,
            password: data.ticket,
            expiresIn,
            projectId,
        };
    } catch (error) {
        console.warn("[smarteh-sso] credential request error", error);
        return null;
    }
};
