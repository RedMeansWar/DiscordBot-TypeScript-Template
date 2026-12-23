import { SlashCommandBuilder, SlashCommandOptionsOnlyBuilder, SlashCommandSubcommandBuilder, SlashCommandSubcommandsOnlyBuilder } from "discord.js";
import { commandRegistry } from "./decorator-registry";
import type { Command } from "@bot-types/command.type";

type SubcommandMeta = {
    name: string;
    description: string;
    options?: (builder: SlashCommandSubcommandBuilder) => SlashCommandSubcommandBuilder;
};

type CommandMeta = {
    name: string;
    description: string;
    defer?: boolean;
    ephemeral?: boolean;
    cooldown?: { seconds: number; scope?: 'user' | 'guild' | 'global' };
    permissions?: { user?: bigint[]; bot?: bigint[] };
    guildOnly?: boolean;
    devOnly?: boolean;
    options?: (builder: SlashCommandBuilder) => SlashCommandBuilder | SlashCommandOptionsOnlyBuilder | SlashCommandSubcommandsOnlyBuilder;
    subcommands?: SubcommandMeta[];
};

export function Command(meta: CommandMeta): ClassDecorator {
    return function (target: any) {
        const instance = new target();

        const data = new SlashCommandBuilder()
            .setName(meta.name)
            .setDescription(meta.description);

        if (meta.options) meta.options(data);

        if (meta.subcommands) {
            for (const sub of meta.subcommands) {
                data.addSubcommand(builder => {
                    builder.setName(sub.name).setDescription(sub.description);
                    if (sub.options) sub.options(builder);
                    return builder;
                });
            }
        }

        const command: Command = {
            data,
            cooldown: meta.cooldown,
            permissions: meta.permissions,
            guildOnly: meta.guildOnly,
            devOnly: meta.devOnly,
            execute: instance.execute.bind(instance),
            autocomplete: instance.autocomplete?.bind(instance),
        };

        commandRegistry.set(meta.name, command);
    };
}
