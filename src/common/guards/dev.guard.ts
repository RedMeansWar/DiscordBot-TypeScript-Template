import { GuildMember, PermissionsBitField, type Interaction as DiscordInteraction } from 'discord.js';
import { EnvX } from 'env-x';
const env = new EnvX();

function parseRoleIds(raw?: string): string[] {
    return (raw ?? '')
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean);
}
export function isDeveloper(interaction: DiscordInteraction): boolean {
    const devRoleIds = parseRoleIds(env.get<string>('DEV_ROLE_IDS'));
    if (devRoleIds.length === 0 || !interaction.inGuild())
        return false;

    const member = interaction.member;
    if (!(member instanceof GuildMember))
        return false;

    if (member.permissions.has([PermissionsBitField.Flags.Administrator, PermissionsBitField.Flags.ManageGuild]))
        return true;

    if (member.roles.cache.some((role) => devRoleIds.includes(role.id)))
        return true;

    const configuredPositions = devRoleIds
        .map((id) => interaction.guild?.roles.cache.get(id)?.position ?? -1)
        .filter((pos) => pos >= 0);

    if (configuredPositions.length === 0)
        return false;

    const minRequiredPosition = Math.min(...configuredPositions);
    return member.roles.highest.position >= minRequiredPosition;
}
