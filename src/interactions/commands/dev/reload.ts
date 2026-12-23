import { Command } from "@decorators/command.decorator";
import { commandRegistry } from "@decorators/decorator-registry";
import { Interaction } from "@structures/interaction";
import { EnvX } from "env-x";
import path from "path";
import { BaseCommand } from "@interactions/base-command";
import { isDeveloper } from "@common/guards/dev.guard";

const env = new EnvX();
const DEV_IDS = (env.get<string>('DEV_IDS') ?? '').split(',');

@Command({
    name: 'reload',
    description: 'Reload a command without restarting the bot',
    guildOnly: true,
    devOnly: true,
    options: (builder) => builder
        .addStringOption(opt => opt.setName('command').setDescription('Command name to reload').setRequired(true)),
})
export class ReloadCommand extends BaseCommand {
    async execute(interaction: Interaction) {
        // Dev only
        if (!isDeveloper(interaction.raw))
            return void await this.error(interaction, "you do not have permission to use this command. This command is restricted to bot developers only.");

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
