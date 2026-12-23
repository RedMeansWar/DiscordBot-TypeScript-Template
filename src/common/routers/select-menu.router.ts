import { SelectMenuContext } from '@common/structures/select-menu-context';
import { menuRegistry, sharedMenuRegistry } from '@decorators/decorator-registry';
import { MatchCustomIdPattern } from '@utils/custom-id';
import type { AnySelectMenuInteraction } from 'discord.js';

interface SelectMenuMatch {
    handler: {
        execute: (context: SelectMenuContext) => Promise<void>;
    };
    params: Record<string, string>;
}

export class SelectMenuRouter {
    private resolve(customId: string): SelectMenuMatch | null {
        const exact = menuRegistry.get(customId);
        if (exact) {
            return { handler: exact, params: {} };
        }

        for (const [pattern, handler] of sharedMenuRegistry) {
            const params = MatchCustomIdPattern(pattern, customId);
            if (params) {
                return { handler, params };
            }
        }

        return null;
    }

    async handle(interaction: AnySelectMenuInteraction): Promise<void> {
        const match = this.resolve(interaction.customId);
        if (!match) {
            console.warn(`[SelectMenuRouter] No handler registered for customId: ${interaction.customId}`);
            return;
        }

        const context = new SelectMenuContext(interaction, match.params);
        await match.handler.execute(context);
    }
}

export const selectMenuRouter = new SelectMenuRouter();
