import { ButtonContext } from "@common/structures/button-context";
import { Button } from "@decorators/button.decorator";
import { BaseButton } from "@interactions/base-button";
import { ButtonStyle } from "discord.js";

@Button({
    customId: 'test:ping',
    label: 'Ping',
    style: ButtonStyle.Primary,
    emoji: '🏓',
})
export class PingButton extends BaseButton {
    async execute(interaction: ButtonContext): Promise<void> {
        await interaction.reply('Pong!');
    }
}
