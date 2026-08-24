import { embedRegistry } from './decorator-registry';

export function Embed(key: string): ClassDecorator {
    return function (target: any) {
        const instance = new target();
        embedRegistry.set(key, { key, build: instance.build.bind(instance) });
    };
}
