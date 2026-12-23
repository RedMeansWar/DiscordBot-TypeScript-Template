import { ModalContext } from '@common/structures/modal-context';
import { Modal } from '@decorators/modal.decorator';
import { BaseModal } from '@interactions/base-modal';

@Modal({
    customId: 'example:bug-report:{userId}',
    title: 'Report a bug',
    shared: true,
})
export class ExampleBugReportModal extends BaseModal {
    async execute(interaction: ModalContext): Promise<void> {
        const summary = interaction.fields.getTextInputValue('summary');
        await this.success(interaction, `Bug report submitted by <@${interaction.params.userId}>! Summary: ${summary}`);
    }
}
