import { ButtonInteraction } from "discord.js";

export type Button = {
    customId: string;
    execute(interaction: ButtonInteraction): Promise<void>;
}
