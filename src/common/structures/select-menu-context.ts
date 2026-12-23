import {
    ChannelSelectMenuInteraction,
    MentionableSelectMenuInteraction,
    MessageFlags,
    RoleSelectMenuInteraction,
    StringSelectMenuInteraction,
    User,
    UserSelectMenuInteraction
} from 'discord.js';

import type { InteractionEditReplyOptions, InteractionReplyOptions } from 'discord.js';

export type SelectMenuInteraction =
    | StringSelectMenuInteraction
    | UserSelectMenuInteraction
    | RoleSelectMenuInteraction
    | MentionableSelectMenuInteraction
    | ChannelSelectMenuInteraction;

export class SelectMenuContext {
    constructor(
        public readonly raw: SelectMenuInteraction,
        public readonly params: Record<string, string> = {}
    ) { }

    get customId(): string { return this.raw.customId; }
    get values(): string[] { return this.raw.values; }
    get user(): User { return this.raw.user; }
    get guild() { return this.raw.guild; }
    get guildId(): string | null { return this.raw.guildId; }
    get channel() { return this.raw.channel; }
    get channelId(): string | null { return this.raw.channelId; }
    get member() { return this.raw.member; }
    get client() { return this.raw.client; }
    get createdAt() { return this.raw.createdAt; }
    get replied(): boolean { return this.raw.replied; }
    get deferred(): boolean { return this.raw.deferred; }

    get users() {
        return this.raw.isUserSelectMenu() || this.raw.isMentionableSelectMenu()
            ? this.raw.users
            : null;
    }

    get roles() {
        return this.raw.isRoleSelectMenu() || this.raw.isMentionableSelectMenu()
            ? this.raw.roles
            : null;
    }

    get channels() {
        return this.raw.isChannelSelectMenu() ? this.raw.channels : null;
    }

    async defer(ephemeral = true): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied) {
            await this.raw.deferReply({
                flags: ephemeral ? MessageFlags.Ephemeral : undefined,
            });
        }
    }

    async deferUpdate(): Promise<void> {
        if (!this.raw.deferred && !this.raw.replied)
            await this.raw.deferUpdate();
    }

    async reply(options: string | (InteractionReplyOptions & { ephemeral?: boolean })) {
        const payload: InteractionReplyOptions & { ephemeral?: boolean } =
            typeof options === 'string' ? { content: options } : { ...options };

        if (payload.ephemeral) {
            payload.flags = MessageFlags.Ephemeral;
            delete payload.ephemeral;
        }

        if (!this.raw.replied && !this.raw.deferred)
            return this.raw.reply(payload as InteractionReplyOptions);

        if (this.raw.deferred) {
            const { ephemeral: _ephemeral, flags: _flags, ...editPayload } = payload;
            return this.raw.editReply(editPayload as InteractionEditReplyOptions);
        }

        return this.raw.followUp(payload as InteractionReplyOptions);
    }

    async update(options: Parameters<SelectMenuInteraction['update']>[0]) {
        return this.raw.update(options);
    }

    async editReply(options: Parameters<SelectMenuInteraction['editReply']>[0]) {
        return this.raw.editReply(options);
    }

    async deleteReply() {
        return this.raw.deleteReply();
    }

    async followUp(options: string | (InteractionReplyOptions & { ephemeral?: boolean })) {
        const payload: InteractionReplyOptions & { ephemeral?: boolean } =
            typeof options === 'string' ? { content: options } : { ...options };

        if (payload.ephemeral) {
            payload.flags = MessageFlags.Ephemeral;
            delete payload.ephemeral;
        }

        return this.raw.followUp(payload as InteractionReplyOptions);
    }
}
