// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'if ((foo ? bar : baz) && ready);' > Code 1`] = `
"
  1 | if ((foo ? bar : baz) && ready);
"
`;

exports[`invalid(0): 'if ((foo ? bar : baz) && ready);' > Error 1/1 1`] = `
"
> 1 | if ((foo ? bar : baz) && ready);
    |                          ^^^^^ Prefer simple condition first in \`&&\` expression.
"
`;

exports[`invalid(0): 'if ((foo ? bar : baz) && ready);' > Output 1`] = `
"
  1 | if (ready && (foo ? bar : baz));
"
`;
