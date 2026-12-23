import { ActionRowBuilder, ModalBuilder, TextInputBuilder, TextInputStyle } from 'discord.js';

export interface ModalFieldInput {
    id: string;
    label: string;
    style?: 'short' | 'paragraph';
    placeholder?: string;
    required?: boolean;
    value?: string;
    minLength?: number;
    maxLength?: number;
}

export function CreateModal(opts: { customId: string; title: string; fields: ModalFieldInput[] }): ModalBuilder {
    const modal = new ModalBuilder()
        .setCustomId(opts.customId)
        .setTitle(opts.title);

    for (const field of opts.fields) {
        const input = new TextInputBuilder()
            .setCustomId(field.id)
            .setLabel(field.label)
            .setStyle(
                field.style === 'paragraph'
                    ? TextInputStyle.Paragraph
                    : TextInputStyle.Short,
            )
            .setRequired(field.required ?? true);

        if (field.placeholder) input.setPlaceholder(field.placeholder);
        if (field.value) input.setValue(field.value);
        if (field.minLength !== undefined) input.setMinLength(field.minLength);
        if (field.maxLength !== undefined) input.setMaxLength(field.maxLength);

        modal.addComponents(new ActionRowBuilder<TextInputBuilder>().addComponents(input));
    }

    return modal;
}
