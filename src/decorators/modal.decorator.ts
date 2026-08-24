import { modalRegistry } from './decorator-registry';

type ModalMeta = {
    customId: string;
};

export function Modal(meta: ModalMeta): ClassDecorator {
    return function (target: any) {
        const instance = new target();
        modalRegistry.set(meta.customId, {
            customId: meta.customId,
            execute: instance.execute.bind(instance),
        });
    };
}
