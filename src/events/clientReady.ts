import { Client, Events } from 'discord.js';
import { Event } from 'src/decorators/event.decorator';

@Event(Events.ClientReady, true)
export class ClientReadyEvent {
    async execute(client: Client) {
        console.log(`Logged in as ${client.user?.tag}!`);
    }
}
