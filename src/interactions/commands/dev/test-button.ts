import { CreateButtonRow } from "@common/builders/button.builder";
import { Interaction } from "@common/structures/interaction";
import { Command } from "@decorators/command.decorator";
import { BaseCommand } from "@interactions/base-command";

@Command({
    name: 'test-button',
    description: 'Test button command',
})
export class TestButtonCommand extends BaseCommand {
    async execute(interaction: Interaction): Promise<void> {
        await interaction.reply({ content: 'Click the button below!', components: [CreateButtonRow('test:ping')], ephemeral: true });
    }
}
