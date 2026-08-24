import fs from 'fs';
import path from 'path';

const loaded = new Set<string>();

export async function loadAll(dir: string): Promise<void> {
    if (!fs.existsSync(dir)) return;

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
        const full = path.resolve(dir, entry.name); // resolve to absolute to avoid duplicates
        if (entry.isDirectory()) {
            await loadAll(full);
        } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.js')) {
            if (loaded.has(full)) continue; // skip if already loaded
            loaded.add(full);
            await import(full);
        }
    }
}
