import { EmbedBuilder } from 'discord.js';
import { Interaction } from 'src/common/structures/interaction';
import { embedRegistry } from 'src/decorators/decorator-registry';
import { AnyInteractionType } from 'src/types/interaction.type';

type EmbedOptions = {
    title?: string;
    description?: string;
    color?: number;
    fields?: { name: string; value: string; inline?: boolean }[];
    footer?: string;
    timestamp?: boolean;
};

type ErrorData = { errorMessage: string; errorDescription?: string; };
type PermissionDeniedData = { reason: string; };
type BotPermissionDeniedData = { permission: string; };

export function createEmbed(options: EmbedOptions): EmbedBuilder {
    const embed = new EmbedBuilder();
    if (options.title)       embed.setTitle(options.title);
    if (options.description) embed.setDescription(options.description);
    if (options.color)       embed.setColor(options.color);
    if (options.fields)      embed.addFields(options.fields);
    if (options.footer)      embed.setFooter({ text: options.footer });
    if (options.timestamp)   embed.setTimestamp();
    return embed;
}

export function errorEmbed(data: ErrorData): EmbedBuilder {
    return embedRegistry.get('error')!.build(data);
}

export function permissionDeniedEmbed(interaction: AnyInteractionType | Interaction, data: PermissionDeniedData) {
    return embedRegistry.get('permission_error')!.build(interaction, data);
}

export function botPermissionDeniedEmbed(interaction: AnyInteractionType | Interaction, data: BotPermissionDeniedData) {
    return embedRegistry.get('bot_permissions_error')!.build(interaction, data);
}

export function botRoleErrorEmbed(interaction: AnyInteractionType | Interaction) {
    return embedRegistry.get('bot_role_error')!.build(interaction);
}

export function reloadCommandSuccessEmbed(interaction: AnyInteractionType | Interaction) {
    return embedRegistry.get('reload_command_success')!.build(interaction);
}

export function invalidOrUnrquestedUser(interaction: AnyInteractionType | Interaction) {
    return embedRegistry.get('user_invalid')!.build(interaction);
}
