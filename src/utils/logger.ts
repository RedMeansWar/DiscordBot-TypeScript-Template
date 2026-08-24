import { LogLevel } from "src/common/enums/log-level.enum";

function log(message: string, level: LogLevel = LogLevel.INFO, meta?: any) {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? ` | ${JSON.stringify(meta)}` : '';
    const line = `[${timestamp}] [${level.toUpperCase()}] ${message}${metaStr}`;
    console.log(line);
}

export function debug(msg: string, meta?: any) {
    log(msg, LogLevel.DEBUG, meta);
}

export function info(msg: string, meta?: any) {
    log(msg, LogLevel.INFO, meta);
}

export function warn(msg: string, meta?: any) {
    log(msg, LogLevel.WARN, meta);
}

export function error(msg: string, meta?: any) {
    log(msg, LogLevel.ERROR, meta);
}

export function fatal(msg: string, meta?: any) {
    log(msg, LogLevel.ERROR, meta);
}
