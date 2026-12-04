import React from "react";
import { Input } from "antd";
import type { InputProps, InputRef } from "antd";
import { projectTopicPrefix, topicSuffix } from "./projectTopic";

/**
 * Topic field with the project prefix locked in front of the text.
 * The value stored by the form is only the part after `/{projectId}/`.
 */
const ProjectTopicInput = React.forwardRef<InputRef, InputProps>(
    (props, ref) => {
        const prefix = projectTopicPrefix();
        const raw = typeof props.value === "string" ? props.value : "";
        return (
            <Input
                {...props}
                ref={ref}
                autoComplete="off"
                addonBefore={prefix || undefined}
                value={prefix ? topicSuffix(raw) : raw}
                onChange={event => {
                    const suffix = topicSuffix(event.target.value);
                    const next = {
                        ...event,
                        target: { ...event.target, value: suffix },
                        currentTarget: { ...event.currentTarget, value: suffix },
                    };
                    props.onChange?.(next as typeof event);
                }}
            />
        );
    },
);

ProjectTopicInput.displayName = "ProjectTopicInput";

export default ProjectTopicInput;
