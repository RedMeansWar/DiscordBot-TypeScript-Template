import { ChatInputCommandInteraction, InteractionEditReplyOptions, InteractionReplyOptions, MessageFlags, MessagePayload, ModalBuilder } from "discord.js";

export class Interaction {
    constructor(public readonly raw: ChatInputCommandInteraction) { }

    get guild() { return this.raw.guild; }
    get user() { return this.raw.user; }
    get member() { return this.raw.member; }
    get channel() { return this.raw.channel; }
    get options() { return this.raw.options; }
    get commandName() { return this.raw.commandName; }
    get client() { return this.raw.client; }
    get createdAt() { return this.raw.createdAt; }
    get createdTimestamp() { return this.raw.createdTimestamp; }
    get id() { return this.raw.id; }

    /**
     * Shows a modal to the user in response to the interaction.
     * @param modal The modal to be displayed.
     * @throws Error if the interaction has already been replied to or deferred.
     * @see https://discord.com/developers/docs/interactions/receiving-and-responding#responding-to-an-interaction
     */
    async showModal(modal: ModalBuilder): Promise<void> {
        await this.raw.showModal(modal);
    }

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
            await this.raw.deferReply({ flags: ephemeral ? [MessageFlags.Ephemeral] : undefined });
    }

    /**
     * Acknowledges the command interaction without creating a separate response.
     *
     * USE WHEN:
     * - You intend to update the original message later.
     * - You need additional time to process something before updating the message.
     *
     * After calling this method, use editReply() to update the original message.
     */
    async deferUpdate(): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied)
            await this.raw.deferReply();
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
    async reply(options: string | InteractionReplyOptions): Promise<any> {
        const isString = typeof options === 'string';

        if (!this.raw.replied && !this.raw.deferred) {
            // If passing a raw options object, translate ephemeral to flags automatically
            if (!isString && options.ephemeral) {
                options.flags = [MessageFlags.Ephemeral];
                delete options.ephemeral;
            }
            return await this.raw.reply(options);
        }

        const payload = isString ? { content: options } : { ...options };

        if (this.raw.deferred) {
            // Clean up old visibility markers so editReply doesn't complain
            if ('ephemeral' in payload) delete payload.ephemeral;
            if ('flags' in payload) delete payload.flags;

            return await this.raw.editReply(payload as string | MessagePayload | InteractionEditReplyOptions);
        }

        return await this.raw.followUp(options);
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
    async editReply(options: string | MessagePayload | InteractionEditReplyOptions): Promise<any> {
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
}
