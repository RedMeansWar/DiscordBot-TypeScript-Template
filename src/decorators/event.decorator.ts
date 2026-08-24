import { Events } from 'discord.js';
import { eventRegistry } from './decorator-registry';

export function Event(name: string | Events, once?: boolean): ClassDecorator {
    return function (target: any) {
        const instance = new target();
        eventRegistry.push({
            name: name,
            once: once ?? false,
            execute: instance.execute.bind(instance),
        });
    };
}
