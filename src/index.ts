import { modalRouter } from '@common/routers/modal.router';
import { selectMenuRouter } from '@common/routers/select-menu.router';
import { Client, Events, GatewayIntentBits, InteractionReplyOptions, MessageFlags } from 'discord.js';
import { EnvX } from 'env-x';
import path from 'path';
import { buttonRouter } from './common/routers/button.router';
import { Interaction } from './common/structures/interaction';
import {
    buttonRegistry,
    commandRegistry,
    embedRegistry,
    eventRegistry,
    menuRegistry,
    modalRegistry,
    sharedButtonRegistry,
    sharedMenuRegistry,
    sharedModalRegistry
} from './decorators/decorator-registry';
import { deploy } from './utils/deploy';
import { errorEmbed } from './utils/embed';
import { loadAll } from './utils/loader';
import { syncCommands } from '@common/sync-commands';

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

    await syncCommands({
        clientId: env.get<string>('CLIENT_ID'),
        token: env.get<string>('TOKEN'),
    });

    for (const event of eventRegistry) {
        const fn = (...args: any[]) => event.execute(...args);
        event.once ? client.once(event.name, fn) : client.on(event.name, fn);
    }

    client.on(Events.InteractionCreate, async (interaction) => {
        try {
            if (interaction.isChatInputCommand()) {
                const cmd = commandRegistry.get(interaction.commandName);
                if (!cmd) return;

                const botInt = new Interaction(interaction);
                if ((cmd as any).defer)
                    await botInt.defer((cmd as any).ephemeral ?? false);

                await cmd.execute(botInt as any);
            } else if (interaction.isAutocomplete()) {
                const cmd = commandRegistry.get(interaction.commandName);
                await cmd?.autocomplete?.(interaction);
            } else if (interaction.isButton()) {
                await buttonRouter.handle(interaction);
                return;
            } else if (interaction.isModalSubmit()) {
                await modalRouter.handle(interaction);
                return;
            } else if (interaction.isAnySelectMenu()) {
                await selectMenuRouter.handle(interaction);
                return;
            }
        } catch (err) {
            console.error(err);

            const embed = errorEmbed({
                errorMessage: err instanceof Error && err.message ? err.message : 'An unexpected error occurred.',
                errorDescription: err instanceof Error ? err.stack?.split('\n').slice(0, 3).join('\n') : undefined,
            });

            if (interaction.isRepliable()) {
                const payload = { embeds: [embed], flags: MessageFlags.Ephemeral };
                interaction.replied || interaction.deferred
                    ? await interaction.followUp(payload as InteractionReplyOptions)
                    : await interaction.reply(payload as InteractionReplyOptions);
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
    console.log(`Loaded ${modalRegistry.size} modals (${sharedModalRegistry.size} shared)`);
    console.log(`Loaded ${menuRegistry.size} menus (${sharedMenuRegistry.size} shared)`);
    console.log(`Loaded ${embedRegistry.size} embeds`);
    console.log(`Loaded ${eventRegistry.length} events`);
    console.log('------------------------------------------------------------');

    try {
        await deploy();
    } catch (err) {
        console.error('Command deployment failed:', err);
    }

    await client.login(env.get<string>('TOKEN'));
}

main().catch(console.error);
