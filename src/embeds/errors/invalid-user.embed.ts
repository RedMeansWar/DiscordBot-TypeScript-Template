import { EmbedBuilder } from "node_modules/@discordjs/builders/dist";
import { Embed } from "src/decorators/embed.decorator";
import { AnyInteractionType } from "src/types/interaction.type";
import { Colors } from "src/utils/colors";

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
