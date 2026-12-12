import { EmbedBuilder } from "discord.js";
import { Embed } from "@decorators/embed.decorator";
import { AnyInteractionType } from "@bot-types/interaction.type";
import { Colors } from "@utils/colors";

@Embed('user_invalid')
export class UserInvalidError {
    build(interaction: AnyInteractionType): EmbedBuilder {
        return new EmbedBuilder()
            .setTitle('Invalid User or User Not Provided')
            .setDescription("```\nInvalid user! \nPlease input a user for this command to function correctly!.```")
            .setColor(Colors.Error)
            .setTimestamp()
            .setFooter({
                text: interaction.client.user.username,
                iconURL: interaction.client.user.displayAvatarURL(),
            }
        );
    }
}
