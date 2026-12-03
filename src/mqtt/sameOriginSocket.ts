/**
 * Browsers that cannot open the broker's :9002 listener still load the
 * dashboard on 443. Nginx serves the same broker at /mqtt-ws on that port.
 *
 * When the app is hosted by SmartehCloud we always use that path. Never probe
 * and never fall back to :9002 — a failed probe left users stuck reconnecting.
 */

import { isSmartehHosted } from "../smarteh/SmartehSso";

export function sameOriginMqttUrl(): string | null {
    try {
        const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
        // No trailing slash — nginx `location = /mqtt-ws` historically only
        // matched the slashless path; keep the URL canonical.
        return `${proto}//${window.location.host}/mqtt-ws`;
    } catch {
        return null;
    }
}

/** True when the URL is the public Mosquitto listener on port 9002. */
export function isDirectBrokerPort(url: string): boolean {
    try {
        const u = new URL(url);
        return u.port === "9002";
    } catch {
        return /:9002(?:\/|$)/.test(url);
    }
}

/**
 * Pick the broker URL for this page. Hosted sessions always use /mqtt-ws.
 * Standalone builds keep the configured URL unless it points at :9002.
 */
export function resolveMqttUrl(url: string): string {
    const preferred = sameOriginMqttUrl();
    if (!preferred) return url.replace(/\/$/, "");

    if (isSmartehHosted()) {
        console.info("[mqtt] using", preferred);
        return preferred;
    }

    if (!url || isDirectBrokerPort(url)) {
        return preferred;
    }
    return url.replace(/\/$/, "");
}
