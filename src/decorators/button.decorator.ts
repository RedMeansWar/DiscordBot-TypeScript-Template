import { Button, ButtonMeta } from "@bot-types/button.type";
import { buttonRegistry, sharedButtonRegistry } from "./decorator-registry";
import { BaseButton } from "@interactions/base-button";

type ButtonConstructor = new () => BaseButton;

export function Button(meta: ButtonMeta): ClassDecorator {
    return (target) => {
        const Handler = target as unknown as ButtonConstructor;

        if (!meta.customId.trim())
            throw new Error('Button customId is empty or whitespace? Unable to register button. Please provide a valid customId.');

        if (!meta.label.trim())
            throw new Error(`Button '${meta.customId}' has a label that is empty or whitespace? Unable to register button. Please provide a valid label.`);

        if (meta.shared && !/\{[a-zA-Z_$][a-zA-Z0-9_$]*\}/.test(meta.customId))
            throw new Error(`Shared button '${meta.customId}' must contain at least one parameter.`);

        const registry = meta.shared ? sharedButtonRegistry : buttonRegistry;

        if (registry.has(meta.customId))
            throw new Error(`A button with customId '${meta.customId}' is already registered.`);

        const instance = new Handler();
        instance.setMetadata(meta);

        const button: Button = {
            meta: { ...meta, shared: meta.shared ?? false },
            instance,
            execute: instance.execute.bind(instance),
        };

        registry.set(meta.customId, button);
    };
}
