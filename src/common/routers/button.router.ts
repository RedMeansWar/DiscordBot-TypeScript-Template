import { buttonRegistry, sharedButtonRegistry } from '@decorators/decorator-registry';
import type { ButtonInteraction as DiscordButtonInteraction } from 'discord.js';
import { ButtonContext } from '../structures/button-context';
import { MatchButtonPattern } from '@utils/button-pattern';

interface ButtonMatch {
    button: { execute: (context: ButtonContext) => Promise<void> };
    params: Record<string, string>;
}

export class ButtonRouter {
    private resolve(customId: string): ButtonMatch | null {
        const exactMatch = buttonRegistry.get(customId);

        if (exactMatch)
            return { button: exactMatch, params: {} };

        // Check shared buttons if no exact match was found.
        for (const [pattern, button] of sharedButtonRegistry) {
            const params = MatchButtonPattern(pattern, customId);
            if (params)
                return { button, params };
        }

        return null;
    }

    private matchSharedButton(pattern: string, customId: string): Record<string, string> | null {
        const parameterNames: string[] = [];

        const escapedPattern = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        const expression = escapedPattern.replace(/\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}/g, (_, parameterName: string) => {
            parameterNames.push(parameterName);
            return '([^:]+)';
        },
        );

        const regex = new RegExp(`^${expression}$`);
        const match = customId.match(regex);

        if (!match)
            return null;

        const params: Record<string, string> = {};
        parameterNames.forEach((name, index) => {
            params[name] = match[index + 1];
        });

        return params;
    }

    /**
     * Handles an incoming Discord button interaction.
     */
    async handle(interaction: DiscordButtonInteraction): Promise<void> {
        const match = this.resolve(interaction.customId);

        if (!match) {
            return;
        }

        const context = new ButtonContext(
            interaction,
            match.params,
        );

        await match.button.execute(context);
    }
}

export const buttonRouter = new ButtonRouter();
