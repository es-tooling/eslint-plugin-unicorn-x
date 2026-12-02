// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'const foo = \`$\\{a}\`' > Code 1`] = `
"
  1 | const foo = \`$\\{a}\`
"
`;

exports[`invalid(0): 'const foo = \`$\\{a}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`$\\{a}\`
    |             ^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(0): 'const foo = \`$\\{a}\`' > Output 1`] = `
"
  1 | const foo = \`\\\${a}\`
"
`;

exports[`invalid(1): 'const foo = \`\\$\\{a}\`' > Code 1`] = `
"
  1 | const foo = \`\\$\\{a}\`
"
`;

exports[`invalid(1): 'const foo = \`\\$\\{a}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`\\$\\{a}\`
    |             ^^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(1): 'const foo = \`\\$\\{a}\`' > Output 1`] = `
"
  1 | const foo = \`\\\${a}\`
"
`;

exports[`invalid(2): 'const foo = \`$\\{a} and $\\{b}\`' > Code 1`] = `
"
  1 | const foo = \`$\\{a} and $\\{b}\`
"
`;

exports[`invalid(2): 'const foo = \`$\\{a} and $\\{b}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`$\\{a} and $\\{b}\`
    |             ^^^^^^^^^^^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(2): 'const foo = \`$\\{a} and $\\{b}\`' > Output 1`] = `
"
  1 | const foo = \`\\\${a} and \\\${b}\`
"
`;

exports[`invalid(3): 'const foo = \`\\\\$\\{a}\`' > Code 1`] = `
"
  1 | const foo = \`\\\\$\\{a}\`
"
`;

exports[`invalid(3): 'const foo = \`\\\\$\\{a}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`\\\\$\\{a}\`
    |             ^^^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(3): 'const foo = \`\\\\$\\{a}\`' > Output 1`] = `
"
  1 | const foo = \`\\\\\\\${a}\`
"
`;

exports[`invalid(4): 'const foo = \`\\\\\\$\\{a}\`' > Code 1`] = `
"
  1 | const foo = \`\\\\\\$\\{a}\`
"
`;

exports[`invalid(4): 'const foo = \`\\\\\\$\\{a}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`\\\\\\$\\{a}\`
    |             ^^^^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(4): 'const foo = \`\\\\\\$\\{a}\`' > Output 1`] = `
"
  1 | const foo = \`\\\\\\\${a}\`
"
`;

exports[`invalid(5): 'const foo = \`$\\{a}\${expr}\`' > Code 1`] = `
"
  1 | const foo = \`$\\{a}\${expr}\`
"
`;

exports[`invalid(5): 'const foo = \`$\\{a}\${expr}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`$\\{a}\${expr}\`
    |             ^^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(5): 'const foo = \`$\\{a}\${expr}\`' > Output 1`] = `
"
  1 | const foo = \`\\\${a}\${expr}\`
"
`;

exports[`invalid(6): 'const foo = \`\${expr}$\\{a}\`' > Code 1`] = `
"
  1 | const foo = \`\${expr}$\\{a}\`
"
`;

exports[`invalid(6): 'const foo = \`\${expr}$\\{a}\`' > Error 1/1 1`] = `
"
> 1 | const foo = \`\${expr}$\\{a}\`
    |                    ^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(6): 'const foo = \`\${expr}$\\{a}\`' > Output 1`] = `
"
  1 | const foo = \`\${expr}\\\${a}\`
"
`;

exports[`invalid(7): 'const foo = \`$\\{a}\${expr}$\\{b}\`' > Code 1`] = `
"
  1 | const foo = \`$\\{a}\${expr}$\\{b}\`
"
`;

exports[`invalid(7): 'const foo = \`$\\{a}\${expr}$\\{b}\`' > Error 1/2 1`] = `
"
> 1 | const foo = \`$\\{a}\${expr}$\\{b}\`
    |             ^^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(7): 'const foo = \`$\\{a}\${expr}$\\{b}\`' > Error 2/2 1`] = `
"
> 1 | const foo = \`$\\{a}\${expr}$\\{b}\`
    |                         ^^^^^^^ Use \`\\\${\` instead of \`$\\{\` to escape in template literals.
"
`;

exports[`invalid(7): 'const foo = \`$\\{a}\${expr}$\\{b}\`' > Output 1`] = `
"
  1 | const foo = \`\\\${a}\${expr}\\\${b}\`
"
`;
