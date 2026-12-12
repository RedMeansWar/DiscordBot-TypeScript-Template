import { Client, Events, GatewayIntentBits } from 'discord.js';
import { EnvX } from 'env-x';
import path from 'path';
import { buttonRouter } from './common/routers/button.router';
import { Interaction } from './common/structures/interaction';
import { buttonRegistry, commandRegistry, eventRegistry, menuRegistry, modalRegistry, sharedButtonRegistry } from './decorators/decorator-registry';
import { deploy } from './utils/deploy';
import { errorEmbed } from './utils/embed';
import { loadAll } from './utils/loader';

const env = new EnvX();
const isDev = env.get<string>('NODE_ENV') === 'development';
const client = new Client({
    intents: isDev
        ? Object.values(GatewayIntentBits).filter(v => typeof v === 'number') as number[]
        : [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMembers,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.MessageContent,
            GatewayIntentBits.DirectMessages
        ],
});

async function main() {
    // await restoreGiveaways(client);

    // prefix commands
    await loadAll(path.join(__dirname, 'prefix commands'));

    // interactions
    await loadAll(path.join(__dirname, 'interactions', 'commands'));
    await loadAll(path.join(__dirname, 'interactions', 'buttons'));
    await loadAll(path.join(__dirname, 'interactions', 'menus'));
    await loadAll(path.join(__dirname, 'interactions', 'modals'));

    // misc
    await loadAll(path.join(__dirname, 'embeds'));
    await loadAll(path.join(__dirname, 'events'));

    // instantiate background socket telemtry loop immediately after code layers
    for (const event of eventRegistry) {
        const fn = (...args: any[]) => event.execute(...args);
        event.once ? client.once(event.name, fn) : client.on(event.name, fn);
    }

    client.on(Events.InteractionCreate, async (interaction) => {
        try {
            // --- ChatInputCommand (slash command) ---
            if (interaction.isChatInputCommand()) {
                const cmd = commandRegistry.get(interaction.commandName);
                if (!cmd) return;

                const swrpInt = new Interaction(interaction);
                if ((cmd as any).defer)
                    await swrpInt.defer((cmd as any).ephemeral ?? false);

                await cmd.execute(swrpInt as any);
            // --- Other interaction types (autocomplete, buttons, modals, select menus) ---
            } else if (interaction.isAutocomplete()) {
                const cmd = commandRegistry.get(interaction.commandName);
                await cmd?.autocomplete?.(interaction);
            } else if (interaction.isButton()) {
                await buttonRouter.handle(interaction);
                return;
            } else if (interaction.isModalSubmit()) {
                const modal = modalRegistry.get(interaction.customId);
                await modal?.execute(interaction);
            } else if (interaction.isAnySelectMenu()) {
                const menu = menuRegistry.get(interaction.customId);
                await menu?.execute(interaction);
            }
        } catch (err) {
            console.error(err);

            const embed = errorEmbed({
                errorMessage: err instanceof Error && err.message ? err.message : 'An unexpected error occurred.',
                errorDescription: err instanceof Error ? err.stack?.split('\n').slice(0, 3).join('\n') : undefined,
            });

            if (interaction.isRepliable()) {
                interaction.replied || interaction.deferred
                    ? await interaction.followUp({ embeds: [embed], ephemeral: true })
                    : await interaction.reply({ embeds: [embed], ephemeral: true });
            }
        }
    });

    if (isDev) {
        const { watchCommands } = await import('./utils/watcher');
        watchCommands();
    }

    console.log('------------------------------------------------------------');
    console.log(`Loaded ${commandRegistry.size} slash commands`);
    console.log(`Loaded ${buttonRegistry.size} buttons`);
    console.log(`Loaded ${sharedButtonRegistry.size} shared buttons`);
    console.log(`Loaded ${modalRegistry.size} modals`);
    console.log(`Loaded ${menuRegistry.size} menus`);
    console.log(`Loaded ${eventRegistry.length} events`);
    console.log('------------------------------------------------------------');

    deploy().catch(console.error);

    // bulk compatibility syncing at ready state
    await client.login(env.get<string>('TOKEN'));
}

main().catch(console.error);
