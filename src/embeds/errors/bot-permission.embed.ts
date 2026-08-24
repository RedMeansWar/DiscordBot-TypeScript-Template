import { ChatInputCommandInteraction, EmbedBuilder } from "discord.js";
import { Embed } from "src/decorators/embed.decorator";
import { Colors } from "src/utils/colors";

@Embed('bot_permissions_error')
export class BotPermissionDeniedError {
    build(interaction: ChatInputCommandInteraction): EmbedBuilder {
        return new EmbedBuilder()
            .setTitle('Bot Lacks Permission')
            .setDescription("```\nI lack permissions to perform that action \nPlease check my permissions.```")
            .setColor(Colors.Error)
            .setTimestamp()
            .setFooter({
                text: interaction.client.user.username,
                iconURL: interaction.client.user.displayAvatarURL(),
            }
        );
    }
}
