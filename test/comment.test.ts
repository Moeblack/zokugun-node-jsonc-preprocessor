import { defineTestsWithValue } from '@zokugun/vitest-toolkit';
import { expect } from 'vitest';

import { comment } from '../src/index.js';

await defineTestsWithValue<{ input: string; output: string; }>(
	({ input }) => comment(input),
	(value, { output }) => expect(value).toBe(output),
	{
		fixture: 'comment'
	}
);
