import type { ButtonInteraction, ButtonStyle, ComponentEmojiResolvable } from 'discord.js'

export interface ButtonHandler {
    execute(interaction: ButtonInteraction): Promise<void>;
}

export interface Button {
    customId: string;
    label: string;
    style: ButtonStyle;
    emoji?: ComponentEmojiResolvable | string;
    disabled?: boolean;
    execute: ButtonHandler['execute'];
}
