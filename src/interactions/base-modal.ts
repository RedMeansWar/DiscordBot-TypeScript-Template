import type { ModalMeta } from '@bot-types/modal.type';
import { ModalContext } from '@common/structures/modal-context';
import { errorEmbed } from '@utils/embed';
import { EmbedBuilder, InteractionReplyOptions } from 'discord.js';

export abstract class BaseModal {
    private metadata!: ModalMeta;

    public setMetadata(meta: ModalMeta): void {
        this.metadata = meta;
    }

    public getMetadata(): ModalMeta {
        if (!this.metadata)
            throw new Error('Modal metadata is not set. Ensure the modal is decorated with @Modal.');

        return this.metadata;
    }

    protected async success(interaction: ModalContext, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`✅ ${message}`)
            .setColor('Green')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    protected async error(interaction: ModalContext, message: string, details?: string): Promise<void> {
        const embed = errorEmbed({
            errorMessage: message,
            errorDescription: details,
        });

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }

    protected async info(interaction: ModalContext, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`ℹ️ ${message}`)
            .setColor('Blue')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    protected async defer(interaction: ModalContext, ephemeral = true): Promise<void> {
        await interaction.defer(ephemeral);
    }

    abstract execute(interaction: ModalContext): Promise<void>;
}
