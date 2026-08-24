import { AnySelectMenuInteraction } from "discord.js";

export type SelectMenu = {
    customId: string;
    execute(interaction: AnySelectMenuInteraction): Promise<void>;
};
