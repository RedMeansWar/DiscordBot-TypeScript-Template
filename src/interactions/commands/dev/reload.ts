import { Command } from "src/decorators/command.decorator";
import { BaseCommand } from "../base-command";
import { commandRegistry } from "src/decorators/decorator-registry";
import { EnvX } from "env-x";
import { Interaction } from "src/common/structures/interaction";
import path from "path";

const env = new EnvX();
const DEV_IDS = (env.get<string>('DEV_IDS') ?? '').split(',');

@Command({
    name: 'reload',
    description: 'Reload a command without restarting the bot',
    guildOnly: true,
    options: (builder) => builder
        .addStringOption(opt => opt.setName('command').setDescription('Command name to reload').setRequired(true)
    ),
})
export class ReloadCommand extends BaseCommand {
    async execute(interaction: Interaction) {
        // Dev only
        if (!DEV_IDS.includes(interaction.user.id))
            return void await this.error(interaction, 'This command is for developers only.');

        const commandName = interaction.options.getString('command', true).toLowerCase();
        const existing = commandRegistry.get(commandName);

        if (!existing)
            return void await this.error(interaction, `No command found with name \`${commandName}\``);

        await this.defer(interaction);

        try {
            // Find the file by scanning commands dir
            const filePath = await findCommandFile(commandName);

            if (!filePath)
                return void await this.error(interaction, `Could not locate file for \`${commandName}\``);

            delete require.cache[require.resolve(filePath)];
            await import(filePath);

            await this.success(interaction, `Reloaded \`${commandName}\` successfully`);
        } catch (err) {
            await this.error(
                interaction,
                `Failed to reload \`${commandName}\``,
                err instanceof Error ? err.message : undefined
            );
        }
    }
}

async function findCommandFile(commandName: string): Promise<string | null> {
    const fs = await import('fs');
    const commandsDir = path.join(__dirname, '..', '..', 'commands');

    function scan(dir: string): string | null {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                const found = scan(full);
                if (found) return found;
            } else if (entry.name.replace(/\.[jt]s$/, '') === commandName) {
                return full;
            }
        }
        return null;
    }

    return scan(commandsDir);
}
