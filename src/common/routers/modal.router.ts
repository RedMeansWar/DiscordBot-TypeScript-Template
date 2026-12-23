import { ModalContext } from '@common/structures/modal-context';
import { modalRegistry, sharedModalRegistry } from '@decorators/decorator-registry';
import { MatchCustomIdPattern } from '@utils/custom-id';
import type { ModalSubmitInteraction } from 'discord.js';

interface ModalMatch {
    modal: {
        execute: (context: ModalContext) => Promise<void>;
    };
    params: Record<string, string>;
}

export class ModalRouter {
    private resolve(customId: string): ModalMatch | null {
        const exactMatch = modalRegistry.get(customId);
        if (exactMatch) {
            return { modal: exactMatch, params: {} };
        }

        for (const [pattern, modal] of sharedModalRegistry) {
            const params = MatchCustomIdPattern(pattern, customId);
            if (params) {
                return { modal, params };
            }
        }

        return null;
    }

    async handle(interaction: ModalSubmitInteraction): Promise<void> {
        const match = this.resolve(interaction.customId);
        if (!match) {
            console.warn(`[ModalRouter] No handler registered for customId: ${interaction.customId}`);
            return;
        }

        const context = new ModalContext(interaction, match.params);
        await match.modal.execute(context);
    }
}

export const modalRouter = new ModalRouter();
