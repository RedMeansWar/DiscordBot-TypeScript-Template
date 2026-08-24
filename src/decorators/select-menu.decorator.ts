import { menuRegistry } from './decorator-registry';

type SelectMenuMeta = {
    customId: string;
};

export function SelectMenu(meta: SelectMenuMeta): ClassDecorator {
    return function (target: any) {
        const instance = new target();
        menuRegistry.set(meta.customId, {
            customId: meta.customId,
            execute: instance.execute.bind(instance),
        });
    };
}
