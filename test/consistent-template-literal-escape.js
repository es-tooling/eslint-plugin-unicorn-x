import {getTester} from './utils/test.js';

const {test} = getTester(import.meta);

test.snapshot({
	valid: [
		// Correct: escape the dollar sign

		'const foo = `\\${a}`',
		// No escaping needed
		'const foo = `hello`',
		'const foo = `$`',
		'const foo = `{`',
		// Empty template literal
		'const foo = ``',
		// Actual template expression (not escaped)

		'const foo = `${a}`',
		// Template with only expressions

		'const foo = `${a}${b}`',
		// String.raw tagged template (skipped)
		'const foo = String.raw`$\\{a}`',
		// Tagged templates are skipped because tags can observe `strings.raw`
		'const foo = html`$\\{a}`',
		// Escaped backslash before \${ (the backslash is escaped, \${ is correct)

		'const foo = `\\\\\\${a}`',
		// Regular string (not a template literal)
		String.raw`const foo = '$\{a}'`,
	],
	invalid: [
		// Brace escaped instead of dollar: $\{ → \${
		'const foo = `$\\{a}`',
		// Both escaped: \$\{ → \${
		'const foo = `\\$\\{a}`',
		// Multiple occurrences
		'const foo = `$\\{a} and $\\{b}`',
		// Escaped backslash before $\{ (\\$\{ — the $\{ part is still wrong)
		'const foo = `\\\\$\\{a}`',
		// Both escaped with preceding escaped backslash
		'const foo = `\\\\\\$\\{a}`',
		// Bad escape in head element (before expression)

		'const foo = `$\\{a}${expr}`',
		// Bad escape in tail element (after expression)

		'const foo = `${expr}$\\{a}`',
		// Bad escape in both head and tail elements

		'const foo = `$\\{a}${expr}$\\{b}`',
	],
});
