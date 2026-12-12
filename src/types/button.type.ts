import { ButtonStyle } from 'discord.js';
import { ButtonContext } from '@structures/button-context';
import { BaseButton } from '@interactions/base-button';

/**
 * Configuration used to define a button handler.
 * This is used in the `@Button` decorator.
 */
export interface ButtonMeta {
    customId: string;
    /** Text displayed on the button */
    label: string;
    /** Visual style of the button */
    style: ButtonStyle;
    /** Whether the button accepts parameterized custom IDs */
    shared?: boolean;
    /** The emoji to display on the button */
    emoji?: string;
    /** Whether the button is disabled by default */
    disabled?: boolean;
}

/**
 * The interface that button handlers must implement.
 */
export type Button = {
    /** Metadata for the button. @see ButtonMeta for more information.*/
    meta: ButtonMeta;
    /** The instance of the button @see BaseButton for more information. */
    instance: BaseButton;
    /** The function to execute when the button is clicked. */
    execute(interaction: ButtonContext): Promise<void>;
};
