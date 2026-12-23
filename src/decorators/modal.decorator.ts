import type { Modal, ModalMeta } from '@bot-types/modal.type';
import { BaseModal } from '@interactions/base-modal';
import { modalRegistry, sharedModalRegistry } from './decorator-registry';

type ModalConstructor = new () => BaseModal;

export function Modal(meta: ModalMeta): ClassDecorator {
    return (target) => {
        const Handler = target as unknown as ModalConstructor;

        if (!meta.customId.trim())
            throw new Error('Modal customId is empty or whitespace.');

        if (meta.shared && !/\{[a-zA-Z_$][a-zA-Z0-9_$]*\}/.test(meta.customId))
            throw new Error(`Shared modal '${meta.customId}' must contain at least one parameter.`);

        const registry = meta.shared ? sharedModalRegistry : modalRegistry;

        if (registry.has(meta.customId))
            throw new Error(`A modal with customId '${meta.customId}' is already registered.`);

        const instance = new Handler();
        const normalizedMeta: ModalMeta = { ...meta, shared: meta.shared ?? false };
        instance.setMetadata(normalizedMeta);

        const entry: Modal = {
            meta: normalizedMeta,
            instance,
            execute: instance.execute.bind(instance),
        };

        registry.set(meta.customId, entry);
    };
}
