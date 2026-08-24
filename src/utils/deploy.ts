import { REST, Routes } from "discord.js";
import { loadAll } from "./loader";
import { commandRegistry } from "src/decorators/decorator-registry";
import { EnvX } from "env-x";
import path from 'path';

const env = new EnvX();

export async function deploy() {
    const commandsDir = path.join(__dirname, '..', 'interactions', 'commands');

    await loadAll(commandsDir);

    const commands = [...commandRegistry.values()].map(cmd => cmd.data.toJSON());
    const rest = new REST().setToken(env.get<string>('TOKEN'));

    // Safe lookup using empty string fallbacks
    const guildId = env.get<string>('GUILD_ID', '');
    const clientId = env.get<string>('CLIENT_ID');

    const route = guildId
        ? Routes.applicationGuildCommands(clientId, guildId)
        : Routes.applicationCommands(clientId);

    const data = await rest.put(route, { body: commands }) as any[];
    console.log(`✅ Deployed ${data.length} commands ${guildId ? '(guild)' : '(global)'}`);
}
