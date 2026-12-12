
import type { Button, ButtonMeta } from '@bot-types/button.type';
import { buttonRegistry, sharedButtonRegistry } from '@decorators/decorator-registry';
import { MatchButtonPattern } from '@utils/button-pattern';
import { ActionRowBuilder, ButtonBuilder } from 'discord.js';

/**
 * Retrieves a registered button using its custom ID.
 *
 * Supports both regular and shared buttons.
 */
export function GetButton(customId: string): Button {
    const button = buttonRegistry.get(customId);
    if (button) return button;

    for (const [pattern, sharedButton] of sharedButtonRegistry) {
        if (MatchButtonPattern(pattern, customId))
            return sharedButton;
    }

    throw new Error(`Button with customId '${customId}' is not registered. Please ensure that the button is properly decorated with @Button and that the customId is correct.`);
}

/**
 * Creates a Discord.js ButtonBuilder from button metadata.
 */
export function CreateButton(meta: ButtonMeta, customId?: string): ButtonBuilder {
    if (!meta.customId.trim())
        throw new Error('Button customId is empty or whitespace? Won\'t be able to create the button.');

    if (!meta.label.trim())
        throw new Error('Button label is empty or whitespace? Won\'t be able to create the button.');

    if (meta.shared && !customId)
        throw new Error('Shared buttons require a resolved customId.');

    const builder = new ButtonBuilder()
        .setCustomId(customId ?? meta.customId)
        .setLabel(meta.label)
        .setStyle(meta.style)
        .setDisabled(meta.disabled ?? false);

    if (meta.emoji)
        builder.setEmoji(meta.emoji);

    return builder;
}

/**
 * Creates an ActionRowBuilder containing registered buttons.
 *
 * Accepts one or more button custom IDs, including shared button IDs.
 */
export function CreateButtonRow(...customIds: string[]): ActionRowBuilder<ButtonBuilder> {
    if (customIds.length === 0)
        throw new Error('At least one button must be provided.');

    if (customIds.length > 5)
        throw new Error('An action row cannot contain more than five buttons.');

    const row = new ActionRowBuilder<ButtonBuilder>();

    row.addComponents(
        ...customIds.map(customId => {
            const button = GetButton(customId);
            return CreateButton(button.meta, customId);
        }),
    );

    return row;
}
