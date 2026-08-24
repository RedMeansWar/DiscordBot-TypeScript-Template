import { PermissionFlagsBits } from 'discord.js';
import { Interaction } from 'src/common/structures/interaction';
import { Command } from 'src/decorators/command.decorator';
import { BaseCommand } from 'src/interactions/commands/base-command';
import { botRoleErrorEmbed } from 'src/utils/embed';

@Command({
    name: 'kick',
    description: 'Kick a user from the server',
    guildOnly: true,
    permissions: { user: [PermissionFlagsBits.KickMembers], bot: [PermissionFlagsBits.KickMembers] },
    options: (b) => b
        .addUserOption(o => o.setName('user').setDescription('User to kick').setRequired(true))
        .addStringOption(o => o.setName('reason').setDescription('Reason for kick').setRequired(false)),
})
export class KickCommand extends BaseCommand {
    async execute(interaction: Interaction): Promise<void> {
        await this.defer(interaction);

        const user = await interaction.options.getUser('user', true);
        const reason = await interaction.options.getString('reason', false) ?? 'No reason provided';
        const member = await interaction.guild!.members.fetch(user.id).catch(() => null);

        if (!member) return void await this.error(interaction, `${user.tag} is not in this server.`);
        if (!member.kickable) return void await botRoleErrorEmbed(interaction as any);
        if (member.id === interaction.user.id) return void await this.error(interaction, 'You cannot kick yourself.');

        try {
            await member.kick(reason);
            await this.success(interaction, `Kicked **${user.tag}**.\nReason: ${reason}`);
        } catch (err) {
            await this.error(interaction, `Failed to kick **${user.tag}**.`, err instanceof Error ? err.message : undefined);
        }
    }
}
