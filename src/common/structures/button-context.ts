import { InteractionUpdateOptions } from 'discord.js';
import {
    ButtonInteraction as DiscordButtonInteraction,
    InteractionEditReplyOptions,
    InteractionReplyOptions,
    MessageFlags,
    MessagePayload
} from 'discord.js';

export class ButtonContext {
    constructor(
        public readonly raw: DiscordButtonInteraction,
        public readonly params: Record<string, string> = {}
    ) { }

    get guild() { return this.raw.guild; }
    get user() { return this.raw.user; }
    get member() { return this.raw.member; }
    get channel() { return this.raw.channel; }
    get message() { return this.raw.message; }
    get customId() { return this.raw.customId; }
    get client() { return this.raw.client; }
    get guildId() { return this.raw.guildId; }
    get channelId() { return this.raw.channelId; }
    get createdAt() { return this.raw.createdAt; }

    /**
     * Defers the interaction response.
     *
     * USE WHEN:
     * - Calling an external API.
     * - Performing database queries.
     * - Processing files or images.
     * - Running operations that may take longer than 3 seconds.
     *
     * After deferring, use editReply() to send the actual response.
     *
     * @param ephemeral Whether the response should only be visible to the user.
     */
    async defer(ephemeral = false): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied)
            await this.raw.deferReply({ flags: ephemeral ? MessageFlags.Ephemeral : undefined });
    }

    /**
     * Acknowledges the button interaction without creating a separate response.
     *
     * USE WHEN:
     * - You intend to update the original message later.
     * - You need additional time to process something before updating the message.
     *
     * After calling this method, use editReply() to update the original message.
     */
    async deferUpdate(): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied)
            await this.raw.deferUpdate();
    }

    /**
     * Sends a response to the interaction.
     *
     * BEHAVIOR:
     * - New interaction: Sends an initial reply.
     * - Deferred interaction: Edits the deferred response.
     * - Already replied interaction: Sends a follow-up message.
     *
     * @param options Response content or Discord.js reply options.
     */
    async reply(options: string | InteractionReplyOptions) {
        const payload = typeof options === 'string'
            ? { content: options }
            : { ...options };

        if (!this.raw.replied && !this.raw.deferred) {
            if (payload.ephemeral) {
                payload.flags = MessageFlags.Ephemeral;
                delete payload.ephemeral;
            }

            return await this.raw.reply(payload);
        }

        if (this.raw.deferred) {
            delete payload.ephemeral;
            delete payload.flags;

            return await this.raw.editReply(payload as string | MessagePayload | InteractionEditReplyOptions);
        }

        if (payload.ephemeral) {
            payload.flags = MessageFlags.Ephemeral;
            delete payload.ephemeral;
        }

        return await this.raw.followUp(payload);
    }

    /**
     * Edits the original interaction response.
     *
     * USE WHEN:
     * - Updating a response previously sent through reply().
     * - Replacing a deferred response with the final result.
     * - Updating a message after deferUpdate().
     *
     * This does not send a new message.
     */
    async editReply(options: string | MessagePayload | InteractionEditReplyOptions) {
        return await this.raw.editReply(options);
    }

    /**
     * Sends an additional message without modifying the original response.
     *
     * USE WHEN:
     * - You already replied or deferred.
     * - You want to send additional information.
     * - You want to send a separate ephemeral confirmation.
     */
    async followUp(options: string | InteractionReplyOptions) {
        return await this.raw.followUp(options);
    }

    /**
     * Immediately updates the message containing the clicked button.
     *
     * USE WHEN:
     * - You already know what changes need to be made.
     * - You want to update message content or components.
     * - You want to disable or remove buttons after they are clicked.
     *
     * This also acknowledges the interaction.
     */
    async update(options: string | InteractionUpdateOptions) {
        return await this.raw.update(options);
    }
}
