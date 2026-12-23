import { CreateModal } from '@common/builders/modal.builder';
import { Interaction } from '@common/structures/interaction';
import { Command } from '@decorators/command.decorator';
import { BaseCommand } from '@interactions/base-command';

@Command({
    name: 'example-bug-report',
    description: 'Report a bug',
})
export class ExampleBugReportCommand extends BaseCommand {
    async execute(interaction: Interaction): Promise<void> {
        const modal = CreateModal({
            customId: `example:bug-report:${interaction.user.id}`,
            title: 'Report a bug',
            fields: [{ id: 'summary', label: 'Summary', style: 'short', placeholder: 'What should we improve?' }],
        });

        await interaction.showModal(modal);
    }
}
