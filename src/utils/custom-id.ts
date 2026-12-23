/**
 * Matches a custom ID against a pattern containing named parameters.
 *
 * Example:
 * Pattern:  ticket:close:{ticketId}
 * Custom:   ticket:close:12345
 *
 * Returns: { ticketId: '12345' }
 */
export function MatchCustomIdPattern(pattern: string, customId: string): Record<string, string> | null {
    const parameterNames: string[] = [];

    const placeholderRegex = /\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}/g;

    let expression = '';
    let cursor = 0;
    let match: RegExpExecArray | null;

    while ((match = placeholderRegex.exec(pattern)) !== null) {
        const parameterName = match[1];

        expression += pattern
            .slice(cursor, match.index)
            .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        expression += '([^:]+)';

        parameterNames.push(parameterName);
        cursor = match.index + match[0].length;
    }

    expression += pattern
        .slice(cursor)
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const result = new RegExp(`^${expression}$`).exec(customId);

    if (!result) return null;

    const params: Record<string, string> = {};

    parameterNames.forEach((name, index) => {
        params[name] = result[index + 1];
    });

    return params;
}
