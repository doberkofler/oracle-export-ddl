/**
 * Reads an environment variable, falling back to the provided default when unset.
 * @param key - Environment variable name.
 * @param defaultValue - Value returned when the variable is undefined.
 * @returns The environment value or the provided default.
 */
export const getEnv = (key: string, defaultValue: string): string => process.env[key] ?? defaultValue;
