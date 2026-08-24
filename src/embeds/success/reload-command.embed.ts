import { ChatInputCommandInteraction, EmbedBuilder } from "discord.js";
import { Embed } from "src/decorators/embed.decorator";
import { Colors } from "src/utils/colors";

@Embed('reload_command_success')
export class ReloadCommandSuccess {
    build(interaction: ChatInputCommandInteraction): EmbedBuilder {
        return new EmbedBuilder()
            .setTitle('Command Reloaded')
            .setDescription("```\nThe command has been reloaded successfully!.```")
            .setColor(Colors.Success)
            .setTimestamp()
            .setFooter({
                text: interaction.client.user.username,
                iconURL: interaction.client.user.displayAvatarURL(),
            }
        );
    }
}
