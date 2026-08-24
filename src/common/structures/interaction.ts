import { ChatInputCommandInteraction, InteractionEditReplyOptions, InteractionReplyOptions, MessageFlags, MessagePayload } from "discord.js";

export class Interaction {
    constructor(public readonly raw: ChatInputCommandInteraction) {}

    get guild() { return this.raw.guild; }
    get user() { return this.raw.user; }
    get member() { return this.raw.member; }
    get channel() { return this.raw.channel; }
    get options() { return this.raw.options; }
    get commandName() { return this.raw.commandName; }

     async defer(ephemeral = false): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied)
            await this.raw.deferReply({ flags: ephemeral ? [MessageFlags.Ephemeral] : undefined });
    }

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
}
