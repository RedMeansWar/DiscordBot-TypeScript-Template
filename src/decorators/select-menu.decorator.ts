import { SelectMenu, SelectMenuMeta } from '@bot-types/select-menu.type';
import { BaseSelectMenu } from '@interactions/base-select-menu';
import { menuRegistry, sharedMenuRegistry } from './decorator-registry';

type SelectMenuConstructor = new () => BaseSelectMenu;

export function SelectMenu(meta: SelectMenuMeta): ClassDecorator {
    return (target) => {
        const Handler = target as unknown as SelectMenuConstructor;

        if (!meta.customId.trim())
            throw new Error('Select menu customId is empty or whitespace.');

        if (meta.shared && !/\{[a-zA-Z_$][a-zA-Z0-9_$]*\}/.test(meta.customId))
            throw new Error(`Shared select menu '${meta.customId}' must contain at least one parameter.`);

        const registry = meta.shared ? sharedMenuRegistry : menuRegistry;

        if (registry.has(meta.customId))
            throw new Error(`A select menu with customId '${meta.customId}' is already registered.`);

        const instance = new Handler();
        const normalizedMeta: SelectMenuMeta = { ...meta, shared: meta.shared ?? false };
        instance.setMetadata(normalizedMeta);

        const entry: SelectMenu = {
            meta: normalizedMeta,
            instance,
            execute: instance.execute.bind(instance),
        };

        registry.set(meta.customId, entry);
    };
}
