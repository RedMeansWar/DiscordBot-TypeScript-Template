import type { ModalContext } from '@common/structures/modal-context';
import { BaseModal } from '@interactions/base-modal';

export interface ModalMeta {
    customId: string;
    title?: string;
    shared?: boolean;
}

export type Modal = {
    meta: ModalMeta;
    instance: BaseModal;
    execute(interaction: ModalContext): Promise<void>;
};
