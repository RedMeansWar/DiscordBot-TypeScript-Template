import { REST, Routes, type RESTPutAPIApplicationCommandsResult } from 'discord.js';
import { commandRegistry } from '@decorators/decorator-registry';

interface SyncOptions {
    token: string;
    clientId: string;
    guildId?: string;
    prune?: boolean;
}

export async function syncCommands({ clientId, guildId, token, prune = true }: SyncOptions): Promise<void> {
    const rest = new REST({ version: '10' }).setToken(token);
    const route = guildId
        ? Routes.applicationGuildCommands(clientId, guildId)
        : Routes.applicationCommands(clientId);

    const desired = Array.from(commandRegistry.values()).map((cmd) => cmd.data.toJSON());

    if (!prune) {
        const existing = (await rest.get(route)) as Array<{ name: string; id: string }>;
        const desiredNames = new Set(desired.map((d) => d.name));
        const keptExisting = existing.filter((e) => !desiredNames.has(e.name));
        void keptExisting;
    }

    const result = (await rest.put(route, { body: desired })) as RESTPutAPIApplicationCommandsResult;
    console.log(`[Commands] Synced ${result.length} ${guildId ? `guild (${guildId})` : 'global'} command(s).`);
}
