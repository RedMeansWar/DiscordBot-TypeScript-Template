import { EmbedBuilder } from 'discord.js';
import { Embed } from '@decorators/embed.decorator';
import { Colors } from '@utils/colors';

type ErrorData = {
    errorMessage: string;
    errorDescription?: string;
};

@Embed('error')
export class ErrorEmbed {
    build(data: ErrorData): EmbedBuilder {
        return new EmbedBuilder()
            .setTitle('Error!')
            .setDescription(
                `\`\`\`\n${data.errorMessage}${data.errorDescription ? `\n\n${data.errorDescription}` : ''}\n\`\`\``
            )
            .setColor(Colors.Error)
            .setTimestamp()
    }
}
