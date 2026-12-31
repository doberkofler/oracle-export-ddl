import {type KnipConfig} from 'knip';

const config: KnipConfig = {
	treatConfigHintsAsErrors: true,
	workspaces: {
		'.': {
			entry: ['src/lib.ts', 'test/**/*.test.ts'],
			project: ['src/**/*.ts', 'test/**/*.ts'],
			// The angular preset is loaded dynamically by the conventional-changelog CLI.
			ignoreDependencies: ['conventional-changelog-angular'],
		},
	},
};

export default config;
