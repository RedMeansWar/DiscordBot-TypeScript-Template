import { buttonRegistry } from "./decorator-registry";

type ButtonMeta = {
    customId: string;
};

export function Button(meta: ButtonMeta): ClassDecorator {
    return function (target: any) {
        const instance = new target();
        buttonRegistry.set(meta.customId, {
            customId: meta.customId,
            execute: instance.execute.bind(instance),
        });
    };
}
