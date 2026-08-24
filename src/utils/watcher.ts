import { commandRegistry } from "src/decorators/decorator-registry";
import chokidar from 'chokidar';
import path from 'path';

export function watchCommands(): void {
    const commandsDir = path.join(__dirname, '..', 'commands');

    const watcher = chokidar.watch(commandsDir, {
        ignoreInitial: true,
        ignored: /dist/,
    });

    watcher.on('change', async (filePath) => {
        console.log(`🔄 Reloading: ${path.basename(filePath)}`);

        try {
            delete require.cache[require.resolve(filePath)];
            await import(filePath);

            console.log(`✅ Reloaded: ${path.basename(filePath)}`);
            console.log(`📦 Commands in registry: ${commandRegistry.size}`);
        } catch (err) {
            console.error(`❌ Failed to reload ${path.basename(filePath)}:`, err);
        }
    });

    watcher.on('add', async (filePath) => {
        console.log(`➕ New file detected: ${path.basename(filePath)}`);
        try {
            await import(filePath);
            console.log(`✅ Loaded: ${path.basename(filePath)}`);
        } catch (err) {
            console.error(`❌ Failed to load ${path.basename(filePath)}:`, err);
        }
    });

    watcher.on('unlink', (filePath) => {
        console.log(`🗑️ File removed: ${path.basename(filePath)}`);
    });
}
