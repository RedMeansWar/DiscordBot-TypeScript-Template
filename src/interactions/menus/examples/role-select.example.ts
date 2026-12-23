import { SelectMenuContext } from '@common/structures/select-menu-context';
import { SelectMenu } from '@decorators/select-menu.decorator';
import { BaseSelectMenu } from '@interactions/base-select-menu';

@SelectMenu({
    customId: 'example:role:pick:{guildId}',
    type: 'role',
    placeholder: 'Select a role',
    shared: true,
})
export class ExampleRoleSelectMenu extends BaseSelectMenu {
    async execute(interaction: SelectMenuContext): Promise<void> {
        const role = interaction.roles?.first();
        await this.success(interaction, `You selected: ${role?.name ?? 'None'}`);
    }
}
