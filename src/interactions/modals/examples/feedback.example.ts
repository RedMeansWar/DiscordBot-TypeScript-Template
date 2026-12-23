import { ModalContext } from '@common/structures/modal-context';
import { Modal } from '@decorators/modal.decorator';
import { BaseModal } from '@interactions/base-modal';

@Modal({
    customId: 'example:feedback:{userId}',
    title: 'Feedback Form',
    shared: true,
})
export class ExampleFeedbackModal extends BaseModal {
    async execute(interaction: ModalContext): Promise<void> {
        const message = interaction.fields.getTextInputValue('feedback_message');
        await this.success(interaction, `Thank you for your feedback! Your message: ${message}`);
    }
}
