import { Interaction } from "@common/structures/interaction";
import { Command } from "@decorators/command.decorator";
import { BaseCommand } from "@interactions/base-command";

@Command({
    name: 'example-ping',
    description: 'Ping the bot',
})
export class PingCommand extends BaseCommand {
    async execute(interaction: Interaction): Promise<void> {
        const latency = interaction.client.ws.ping;
        await interaction.reply(`Pong! Latency is ${latency}ms.`);
    }
}
