/**
 * When the dashboard opens this client for a project, every user topic is
 * published and subscribed under `/{projectId}/`. The prefix is fixed; the
 * topic box only edits the part after it.
 */

const PROJECT_ID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let projectId: string | null = null;

export function setProjectTopicId(id: string | null | undefined): void {
    const value = (id ?? "").trim();
    projectId = PROJECT_ID_RE.test(value) ? value.toLowerCase() : null;
}

export function projectTopicPrefix(): string {
    return projectId ? `/${projectId}/` : "";
}

/** Broker topic. Empty and `$...` system topics are left alone. */
export function withProjectTopic(topic: string): string {
    const prefix = projectTopicPrefix();
    const trimmed = topic.trim();
    if (!prefix || !trimmed || trimmed.startsWith("$")) return trimmed;
    if (trimmed === prefix || trimmed.startsWith(prefix)) return trimmed;
    const rest = trimmed.replace(/^\/+/, "");
    if (projectId && (rest === projectId || rest.startsWith(`${projectId}/`))) {
        return `/${rest}`;
    }
    return `${prefix}${rest}`;
}

/** The editable part after `/{projectId}/`. */
export function topicSuffix(topic: string): string {
    const prefix = projectTopicPrefix();
    const trimmed = topic.trim();
    if (!prefix || !projectId) return trimmed;
    if (trimmed.startsWith(prefix)) return trimmed.slice(prefix.length);
    const rest = trimmed.replace(/^\/+/, "");
    if (rest === projectId) return "";
    if (rest.startsWith(`${projectId}/`)) return rest.slice(projectId.length + 1);
    return rest;
}
