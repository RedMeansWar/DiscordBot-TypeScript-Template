import {
    AutocompleteInteraction,
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    SlashCommandOptionsOnlyBuilder,
    SlashCommandSubcommandsOnlyBuilder
} from 'discord.js';
import { CommandContext } from './command-context.type';

export type Command = {
    data: | SlashCommandBuilder | SlashCommandOptionsOnlyBuilder | SlashCommandSubcommandsOnlyBuilder;
    execute: (interaction: ChatInputCommandInteraction, ctx?: CommandContext) => Promise<void>;
    autocomplete?: (interaction: AutocompleteInteraction) => Promise<void>;
    cooldown?: { seconds: number, scope?: 'user' | 'guild' | 'global' };
    permissions?: { user?: bigint[]; bot?: bigint[] };
    guildOnly?: boolean;
    devOnly?: boolean;
};
