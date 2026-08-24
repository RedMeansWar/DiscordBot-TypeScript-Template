export const Colors = {
    /** Seafoam green — success, confirmations */
    Success:    0x4ECBA1,
    /** Coral red — errors, failures */
    Error:      0xF26C6C,
    /** Sandy amber — warnings, caution */
    Warning:    0xF2B966,
    /** Sky blue — informational */
    Info:       0x5BAFD6,
} as const;

export const color = Colors;

export type ColorKey = keyof typeof Colors;
export type ColorValue = typeof Colors[ColorKey];
