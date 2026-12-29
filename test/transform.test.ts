import { defineTestsWithValue } from '@zokugun/vitest-toolkit';
import { expect } from 'vitest';

import { transform } from '../src/index.js';

await defineTestsWithValue<{ input: string; output: string; types?: Record<string, string>; args?: Record<string, string> }>(
	({ input, types, args }) => transform(input, types, args ?? {}),
	(value, { output }) => expect(value).toBe(output),
	{
		fixture: 'transform'
	}
);
