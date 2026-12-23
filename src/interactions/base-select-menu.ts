import { SelectMenuMeta } from '@bot-types/select-menu.type';
import { SelectMenuContext } from '@common/structures/select-menu-context';
import { errorEmbed } from '@utils/embed';
import { EmbedBuilder, InteractionReplyOptions } from 'discord.js';

export abstract class BaseSelectMenu {
    protected metadata!: SelectMenuMeta;

    public setMetadata(meta: SelectMenuMeta): void {
        this.metadata = meta;
    }

    public getMetadata(): SelectMenuMeta {
        if (!this.metadata)
            throw new Error('Select menu metadata is not set. Ensure the menu is decorated with @SelectMenu.');

        return this.metadata;
    }

    protected async success(interaction: SelectMenuContext, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`✅ ${message}`)
            .setColor('Green')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    protected async error(interaction: SelectMenuContext, message: string, details?: string): Promise<void> {
        const embed = errorEmbed({ errorMessage: message, errorDescription: details });
        await interaction.reply({ embeds: [embed], ephemeral: true });
    }

    protected async info(interaction: SelectMenuContext, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`ℹ️ ${message}`)
            .setColor('Blue')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    protected async defer(interaction: SelectMenuContext, ephemeral = true): Promise<void> {
        await interaction.defer(ephemeral);
    }

    abstract execute(interaction: SelectMenuContext): Promise<void>;
}
