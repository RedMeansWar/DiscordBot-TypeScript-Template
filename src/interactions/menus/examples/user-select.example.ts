import { SelectMenuContext } from '@common/structures/select-menu-context';
import { SelectMenu } from '@decorators/select-menu.decorator';
import { BaseSelectMenu } from '@interactions/base-select-menu';

@SelectMenu({
    customId: 'example:user-select',
    type: 'user',
    placeholder: 'Select a user',
})
export class ExampleUserSelectMenu extends BaseSelectMenu {
    async execute(interaction: SelectMenuContext): Promise<void> {
        const selectedUser = interaction.users?.first();
        await this.success(interaction, `You selected: ${selectedUser?.username ?? 'None'}`);
    }
}
