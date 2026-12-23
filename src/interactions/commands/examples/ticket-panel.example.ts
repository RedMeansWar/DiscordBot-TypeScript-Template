import { CreateButtonRow } from "@common/builders/button.builder";
import { Interaction } from "@common/structures/interaction";
import { Command } from "@decorators/command.decorator";
import { BaseCommand } from "@interactions/base-command";

@Command({
    name: 'example-ticket-panel',
    description: 'Example ticket panel command',
    options: (o) => o.addStringOption((opt) => opt.setName('category').setDescription('Category for the ticket').setRequired(false))
})
export class ExaxmpleTicketPanelCommand extends BaseCommand {
    async execute(interaction: Interaction): Promise<void> {
        const topic = interaction.options.getString('topic') ?? 'General';
        const row = CreateButtonRow(`example:ticket:open:${interaction.user.id}:${topic}`);
        await interaction.reply({ content: `Click the button below to open a ticket in the **${topic}** category.`, components: [row], ephemeral: true });
    }
}
