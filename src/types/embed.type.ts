import type { EmbedBuilder } from "discord.js";

export type EmbedEntry = {
    key: string; // Text key to identify the embed type
    build: (...args: any[]) => EmbedBuilder;
};
