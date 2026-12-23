// common/builders/select.builder.ts
import { SelectMenu, SelectMenuMeta } from '@bot-types/select-menu.type';
import { menuRegistry, sharedMenuRegistry } from '@decorators/decorator-registry';
import { MatchCustomIdPattern } from '@utils/custom-id';
import {
    ActionRowBuilder,
    ChannelSelectMenuBuilder,
    MentionableSelectMenuBuilder,
    RoleSelectMenuBuilder,
    SelectMenuOptionBuilder,
    StringSelectMenuBuilder,
    UserSelectMenuBuilder,
} from 'discord.js';

export type AnySelectMenuBuilder =
    | StringSelectMenuBuilder
    | UserSelectMenuBuilder
    | RoleSelectMenuBuilder
    | MentionableSelectMenuBuilder
    | ChannelSelectMenuBuilder;

export function GetSelectMenu(customId: string): SelectMenu {
    const exact = menuRegistry.get(customId);
    if (exact) return exact;

    for (const [pattern, menu] of sharedMenuRegistry) {
        if (MatchCustomIdPattern(pattern, customId))
            return menu;
    }

    throw new Error(`Select menu '${customId}' is not registered.`);
}

export function CreateSelectMenu(meta: SelectMenuMeta, customId?: string, options?: SelectMenuOptionBuilder[]): AnySelectMenuBuilder {
    const resolvedId = customId ?? meta.customId;
    if (!resolvedId.trim())
        throw new Error('Select menu customId is empty or whitespace.');

    if (meta.shared && !customId)
        throw new Error('Shared select menus require a resolved customId.');

    let builder: AnySelectMenuBuilder;

    switch (meta.type) {
        case 'string': builder = new StringSelectMenuBuilder().addOptions(options ?? []); break;
        case 'user': builder = new UserSelectMenuBuilder(); break;
        case 'role': builder = new RoleSelectMenuBuilder(); break;
        case 'mentionable': builder = new MentionableSelectMenuBuilder(); break;
        case 'channel': {
            const channelBuilder = new ChannelSelectMenuBuilder();
            if (meta.channelTypes?.length)
                channelBuilder.setChannelTypes(meta.channelTypes);
            builder = channelBuilder;
            break;
        }
    }

    builder.setCustomId(resolvedId);
    if (meta.placeholder) builder.setPlaceholder(meta.placeholder);
    if (meta.minValues !== undefined) builder.setMinValues(meta.minValues);
    if (meta.maxValues !== undefined) builder.setMaxValues(meta.maxValues);
    if (meta.disabled !== undefined) builder.setDisabled(meta.disabled);

    return builder;
}

export function CreateSelectMenuRow(customId: string, options?: SelectMenuOptionBuilder[]): ActionRowBuilder<AnySelectMenuBuilder> {
    const menu = GetSelectMenu(customId);
    const component = CreateSelectMenu(menu.meta, menu.meta.shared ? customId : undefined, options);
    return new ActionRowBuilder<AnySelectMenuBuilder>().addComponents(component);
}
