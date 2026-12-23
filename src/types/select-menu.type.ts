import { SelectMenuContext } from "@common/structures/select-menu-context";
import { BaseSelectMenu } from "@interactions/base-select-menu";
import { ChannelType } from "discord.js";

export type SelectMenuType =
    | 'string'
    | 'user'
    | 'role'
    | 'mentionable'
    | 'channel';

/**
 * Shared configuration for all select menu types.
 */
export interface SelectMenuBaseMeta {
    /** Unique identifier or parameterized identifier for the select menu. */
    customId: string;
    /** Type of select menu being registered. */
    type: SelectMenuType;
    /** Text displayed when no option has been selected. */
    placeholder?: string;
    /** Minimum number of selections allowed. */
    minValues?: number;
    /** Maximum number of selections allowed. */
    maxValues?: number;
    /** Whether the select menu is disabled by default. */
    disabled?: boolean;
    /** Whether the select menu accepts parameterized custom IDs. */
    shared?: boolean;
}

/**
 * Configuration specific to string select menus.
 */
export interface StringSelectMenuMeta extends SelectMenuBaseMeta {
    type: 'string';
}

/**
 * Configuration specific to user select menus.
 */
export interface UserSelectMenuMeta extends SelectMenuBaseMeta {
    type: 'user';
}

/**
 * Configuration specific to role select menus.
 */
export interface RoleSelectMenuMeta extends SelectMenuBaseMeta {
    type: 'role';
}

/**
 * Configuration specific to mentionable select menus.
 */
export interface MentionableSelectMenuMeta extends SelectMenuBaseMeta {
    type: 'mentionable';
}

/**
 * Configuration specific to channel select menus.
 */
export interface ChannelSelectMenuMeta extends SelectMenuBaseMeta {
    type: 'channel';

    /** Restricts which channel types can be selected. */
    channelTypes?: ChannelType[];
}

/**
 * Configuration accepted by the @SelectMenu decorator.
 */
export type SelectMenuMeta =
    | StringSelectMenuMeta
    | UserSelectMenuMeta
    | RoleSelectMenuMeta
    | MentionableSelectMenuMeta
    | ChannelSelectMenuMeta;

/**
 * The interface that select menu handlers must implement.
 */
export type SelectMenu = {
    /** Metadata describing the select menu. */
    meta: SelectMenuMeta;
    /** Instance of the select menu handler. */
    instance: BaseSelectMenu;
    /** Function executed when the select menu is used. */
    execute(interaction: SelectMenuContext): Promise<void>;
};
