/*
SMARTEH — single sign-on bootstrap for the embedded MQTT client.

The dashboard hosts this app under `/mqtt-dashboard/` behind the same
Keycloak/NextAuth session as the rest of the platform. When the app detects
that it is running from there it asks the dashboard (same origin, session
cookie included) for a short-lived MQTT ticket and connects with it, so the
user never types a broker username or password again.

Outside the dashboard (`npm run dev`, GitHub Pages) the function returns
`null` and the app keeps its normal connect screen.
*/

export type SmartehSso = {
    /** Broker WSS URL from the management service, when configured. */
    url: string | null;
    /** MQTT username — the signed-in user's e-mail. */
    username: string;
    /** Short-lived ticket used as the MQTT password. */
    password: string;
    /** Ticket lifetime in seconds (0 when unknown). */
    expiresIn: number;
};

const DEFAULT_API_PATH = "/dashboard/api/mqtt/credentials";
const HOSTED_PATH_PREFIX = "/mqtt-dashboard";

function apiPath(): string {
    const configured = import.meta.env.VITE_SMARTEH_MQTT_API as
        | string
        | undefined;
    return configured && configured.trim() ? configured.trim() : DEFAULT_API_PATH;
}

/** True when the app is served by the SmartehCloud dashboard. */
export const isSmartehHosted = (): boolean => {
    try {
        const params = new URLSearchParams(window.location.search);
        if (params.get("smarteh") === "1") return true;
        return window.location.pathname.startsWith(HOSTED_PATH_PREFIX);
    } catch {
        return false;
    }
};

/**
 * Fetch MQTT credentials from the dashboard. Never throws: any failure falls
 * back to the manual connect screen, which keeps the app usable when the
 * platform integration is not deployed.
 */
export const loadSmartehSso = async (): Promise<SmartehSso | null> => {
    if (!isSmartehHosted()) return null;

    try {
        const response = await fetch(apiPath(), {
            method: "POST",
            credentials: "same-origin",
            cache: "no-store",
            headers: { Accept: "application/json" },
        });

        if (!response.ok) {
            console.warn(
                "[smarteh-sso] credential request failed",
                response.status,
            );
            return null;
        }

        const data = (await response.json()) as {
            ticket?: unknown;
            username?: unknown;
            url?: unknown;
            expiresIn?: unknown;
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

        const url =
            typeof data.url === "string" && data.url.trim()
                ? data.url.trim()
                : null;
        const expiresIn =
            typeof data.expiresIn === "number" && Number.isFinite(data.expiresIn)
                ? data.expiresIn
                : 0;

        return {
            url,
            username: data.username,
            password: data.ticket,
            expiresIn,
        };
    } catch (error) {
        console.warn("[smarteh-sso] credential request error", error);
        return null;
    }
};
