import { ChatInputCommandInteraction } from "discord.js";

export type CommandContext = {
    interaction: ChatInputCommandInteraction;
    userSettings?: unknown;
    locale?: string;
};
