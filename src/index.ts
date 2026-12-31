#!/usr/bin/env node
import {main} from './lib.js';

try {
	await main();
} catch (error) {
	process.stderr.write(`${error instanceof Error ? error.message : 'Unknown error'}\n`);
	process.exitCode = 1;
}
