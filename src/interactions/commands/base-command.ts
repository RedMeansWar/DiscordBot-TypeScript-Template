import { EmbedBuilder, InteractionReplyOptions } from 'discord.js';
import { Interaction } from 'src/common/structures/interaction';
import { errorEmbed } from 'src/utils/embed';

export abstract class BaseCommand {
    // Reply with success
    protected async success(interaction: Interaction, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`✅ ${message}`)
            .setColor('Green')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    // Reply with error
    protected async error(interaction: Interaction, message: string, details?: string): Promise<void> {
        const embed = errorEmbed({
            errorMessage: message,
            errorDescription: details,
        });

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }

    // Reply with info
    protected async info(interaction: Interaction, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`ℹ️ ${message}`)
            .setColor('Blue')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    // Defer shortcut method delegating directly to our rules-compliant wrapper
    protected async defer(interaction: Interaction, ephemeral = true): Promise<void> {
        await interaction.defer(ephemeral);
    }

    abstract execute(interaction: Interaction): Promise<void>;
}
