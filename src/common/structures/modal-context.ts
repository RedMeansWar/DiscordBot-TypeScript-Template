import {
    InteractionEditReplyOptions,
    InteractionReplyOptions,
    MessageFlags,
    MessagePayload,
    ModalSubmitInteraction,
} from 'discord.js';

export class ModalContext {
    constructor(
        public readonly raw: ModalSubmitInteraction,
        public readonly params: Record<string, string> = {},
    ) { }

    get guild() { return this.raw.guild; }
    get user() { return this.raw.user; }
    get member() { return this.raw.member; }
    get channel() { return this.raw.channel; }
    get fields() { return this.raw.fields; }
    get customId() { return this.raw.customId; }
    get client() { return this.raw.client; }
    get guildId() { return this.raw.guildId; }
    get channelId() { return this.raw.channelId; }
    get createdAt() { return this.raw.createdAt; }

    async defer(ephemeral = false): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied) {
            await this.raw.deferReply({
                flags: ephemeral ? MessageFlags.Ephemeral : undefined,
            });
        }
    }

    async reply(options: string | (InteractionReplyOptions & { ephemeral?: boolean })) {
        const payload: InteractionReplyOptions & { ephemeral?: boolean } =
            typeof options === 'string' ? { content: options } : { ...options };

        if (payload.ephemeral) {
            payload.flags = MessageFlags.Ephemeral;
            delete payload.ephemeral;
        }

        if (!this.raw.replied && !this.raw.deferred)
            return await this.raw.reply(payload as InteractionReplyOptions);


        if (this.raw.deferred) {
            const { ephemeral: _ephemeral, flags: _flags, ...editPayload } = payload;
            return await this.raw.editReply(editPayload as InteractionEditReplyOptions);
        }

        return await this.raw.followUp(payload as InteractionReplyOptions);
    }

    async editReply(options: string | MessagePayload | InteractionEditReplyOptions) {
        return await this.raw.editReply(options);
    }

    async followUp(options: string | (InteractionReplyOptions & { ephemeral?: boolean })) {
        const payload: InteractionReplyOptions & { ephemeral?: boolean } =
            typeof options === 'string' ? { content: options } : { ...options };

        if (payload.ephemeral) {
            payload.flags = MessageFlags.Ephemeral;
            delete payload.ephemeral;
        }

        return await this.raw.followUp(payload as InteractionReplyOptions);
    }
}
