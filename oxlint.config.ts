import {linter as defaults} from './oxc.config.ts';

// Project-specific Oxlint overrides.
const rules: Partial<typeof defaults.rules> = {};
type OverrideType = Readonly<{files: readonly string[]; rules: Readonly<Record<string, 'off' | 'warn' | 'error'>>}>;
const overrides: OverrideType[] = [
	{
		// The environment adapter is the single reader of process.env; every other
		// module receives configuration values as arguments.
		files: ['src/environment.ts'],
		rules: {
			'node/no-process-env': 'off',
		},
	},
];

const config = {
	...defaults,
	rules: {...defaults.rules, ...rules},
	overrides: [...defaults.overrides, ...overrides],
	ignorePatterns: [...defaults.ignorePatterns],
};

export default config;
