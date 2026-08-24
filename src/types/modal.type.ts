import type { ModalSubmitInteraction } from "discord.js";

export type Modal = {
    customId: string;
    execute(interaction: ModalSubmitInteraction): Promise<void>;
}
