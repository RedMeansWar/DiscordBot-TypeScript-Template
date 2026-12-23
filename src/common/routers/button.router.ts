import { ButtonContext } from '@common/structures/button-context';
import { buttonRegistry, sharedButtonRegistry } from '@decorators/decorator-registry';
import { MatchCustomIdPattern } from '@utils/custom-id';
import type { ButtonInteraction } from 'discord.js';

interface ButtonMatch {
    handler: {
        execute: (context: ButtonContext) => Promise<void>;
    };
    params: Record<string, string>;
}

export class ButtonRouter {
    private resolve(customId: string): ButtonMatch | null {
        const exact = buttonRegistry.get(customId);
        if (exact) {
            return { handler: exact, params: {} };
        }

        for (const [pattern, handler] of sharedButtonRegistry) {
            const params = MatchCustomIdPattern(pattern, customId);
            if (params) {
                return { handler, params };
            }
        }

        return null;
    }

    async handle(interaction: ButtonInteraction): Promise<void> {
        const match = this.resolve(interaction.customId);
        if (!match) {
            console.warn(`[ButtonRouter] No handler registered for customId: ${interaction.customId}`);
            return;
        }

        const context = new ButtonContext(interaction, match.params);
        await match.handler.execute(context);
    }
}

export const buttonRouter = new ButtonRouter();
