import { ButtonMeta } from "@bot-types/button.type";
import { CreateButton } from "@common/builders/button.builder";
import { ButtonContext } from "@common/structures/button-context";
import { errorEmbed } from "@utils/embed";
import { ButtonBuilder, EmbedBuilder, InteractionReplyOptions } from "discord.js";

export abstract class BaseButton {
    private metadata!: ButtonMeta;

    public setMetadata(meta: ButtonMeta): void {
        this.metadata = meta;
    }

    public toComponent(customId?: string): ButtonBuilder {
        if (!this.metadata)
            throw new Error('Button metadata is not set. Please ensure that the button is properly decorated with @Button.');

        return CreateButton(this.metadata, customId);
    }

    /**
     * Reply with success
     */
    protected async success(interaction: ButtonContext, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`✅ ${message}`)
            .setColor('Green')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    // Reply with error
    protected async error(interaction: ButtonContext, message: string, details?: string): Promise<void> {
        const embed = errorEmbed({
            errorMessage: message,
            errorDescription: details,
        });

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }

    // Reply with info
    protected async info(interaction: ButtonContext, message: string, options?: Partial<InteractionReplyOptions>): Promise<void> {
        const embed = new EmbedBuilder()
            .setDescription(`ℹ️ ${message}`)
            .setColor('Blue')
            .setTimestamp();

        await interaction.reply({ embeds: [embed], ephemeral: true, ...options });
    }

    // Defer shortcut method delegating directly to our rules-compliant wrapper
    protected async defer(interaction: ButtonContext, ephemeral = true): Promise<void> {
        await interaction.defer(ephemeral);
    }

    abstract execute(interaction: ButtonContext): Promise<void>;
}
