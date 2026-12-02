// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): '"UTF-8"' > Code 1`] = `
"
  1 | "UTF-8"
"
`;

exports[`invalid(0): '"UTF-8"' > Error 1/1 1`] = `
"
> 1 | "UTF-8"
    | ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | "utf8"
"
`;

exports[`invalid(0): '"UTF-8";' > Code 1`] = `
"
  1 | "UTF-8";
"
`;

exports[`invalid(0): '"UTF-8";' > Error 1/1 1`] = `
"
> 1 | "UTF-8";
    | ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | "utf-8";
"
`;

exports[`invalid(0): '"UTF-8";' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(0): '<meta charset="ASCII" />' > Code 1`] = `
"
  1 | <meta charset="ASCII" />
"
`;

exports[`invalid(0): '<meta charset="ASCII" />' > Error 1/1 1`] = `
"
> 1 | <meta charset="ASCII" />
    |               ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | <meta charset="ascii" />
"
`;

exports[`invalid(0): '<meta charset="ASCII" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(1): '"UTF8";' > Code 1`] = `
"
  1 | "UTF8";
"
`;

exports[`invalid(1): '"UTF8";' > Error 1/1 1`] = `
"
> 1 | "UTF8";
    | ^^^^^^ Prefer \`utf-8\` over \`UTF8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF8\` with \`utf-8\`.
  1 | "utf-8";
"
`;

exports[`invalid(1): '"UTF8";' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(1): '"utf-8"' > Code 1`] = `
"
  1 | "utf-8"
"
`;

exports[`invalid(1): '"utf-8"' > Error 1/1 1`] = `
"
> 1 | "utf-8"
    | ^^^^^^^ Prefer \`utf8\` over \`utf-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf-8\` with \`utf8\`.
  1 | "utf8"
"
`;

exports[`invalid(1): '<meta charset="ASCII" />' > Code 1`] = `
"
  1 | <meta charset="ASCII" />
"
`;

exports[`invalid(1): '<meta charset="ASCII" />' > Error 1/1 1`] = `
"
> 1 | <meta charset="ASCII" />
    |               ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | <meta charset="ascii" />
"
`;

exports[`invalid(1): '<meta charset="ASCII" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(2): '"utf8";' > Code 1`] = `
"
  1 | "utf8";
"
`;

exports[`invalid(2): '"utf8";' > Error 1/1 1`] = `
"
> 1 | "utf8";
    | ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | "utf-8";
"
`;

exports[`invalid(2): '"utf8";' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(2): '<META CHARSET="ASCII" />' > Code 1`] = `
"
  1 | <META CHARSET="ASCII" />
"
`;

exports[`invalid(2): '<META CHARSET="ASCII" />' > Error 1/1 1`] = `
"
> 1 | <META CHARSET="ASCII" />
    |               ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | <META CHARSET="ascii" />
"
`;

exports[`invalid(2): '<META CHARSET="ASCII" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(2): '\\'utf-8\\'' > Code 1`] = `
"
  1 | 'utf-8'
"
`;

exports[`invalid(2): '\\'utf-8\\'' > Error 1/1 1`] = `
"
> 1 | 'utf-8'
    | ^^^^^^^ Prefer \`utf8\` over \`utf-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf-8\` with \`utf8\`.
  1 | 'utf8'
"
`;

exports[`invalid(3): '"Utf8"' > Code 1`] = `
"
  1 | "Utf8"
"
`;

exports[`invalid(3): '"Utf8"' > Error 1/1 1`] = `
"
> 1 | "Utf8"
    | ^^^^^^ Prefer \`utf8\` over \`Utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`Utf8\` with \`utf8\`.
  1 | "utf8"
"
`;

exports[`invalid(3): '<META CHARSET="ASCII" />' > Code 1`] = `
"
  1 | <META CHARSET="ASCII" />
"
`;

exports[`invalid(3): '<META CHARSET="ASCII" />' > Error 1/1 1`] = `
"
> 1 | <META CHARSET="ASCII" />
    |               ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | <META CHARSET="ascii" />
"
`;

exports[`invalid(3): '<META CHARSET="ASCII" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(3): '\\'utf8\\';' > Code 1`] = `
"
  1 | 'utf8';
"
`;

exports[`invalid(3): '\\'utf8\\';' > Error 1/1 1`] = `
"
> 1 | 'utf8';
    | ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | 'utf-8';
"
`;

exports[`invalid(3): '\\'utf8\\';' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(4): '"ASCII"' > Code 1`] = `
"
  1 | "ASCII"
"
`;

exports[`invalid(4): '"ASCII"' > Error 1/1 1`] = `
"
> 1 | "ASCII"
    | ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | "ascii"
"
`;

exports[`invalid(4): '"Utf8";' > Code 1`] = `
"
  1 | "Utf8";
"
`;

exports[`invalid(4): '"Utf8";' > Error 1/1 1`] = `
"
> 1 | "Utf8";
    | ^^^^^^ Prefer \`utf-8\` over \`Utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`Utf8\` with \`utf-8\`.
  1 | "utf-8";
"
`;

exports[`invalid(4): '"Utf8";' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(4): '<meta charset="utf8" />' > Code 1`] = `
"
  1 | <meta charset="utf8" />
"
`;

exports[`invalid(4): '<meta charset="utf8" />' > Error 1/1 1`] = `
"
> 1 | <meta charset="utf8" />
    |               ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | <meta charset="utf-8" />
"
`;

exports[`invalid(4): '<meta charset="utf8" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(5): '"ASCII";' > Code 1`] = `
"
  1 | "ASCII";
"
`;

exports[`invalid(5): '"ASCII";' > Error 1/1 1`] = `
"
> 1 | "ASCII";
    | ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | "ascii";
"
`;

exports[`invalid(5): '"ASCII";' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(5): '<meta charset="utf8" />' > Code 1`] = `
"
  1 | <meta charset="utf8" />
"
`;

exports[`invalid(5): '<meta charset="utf8" />' > Error 1/1 1`] = `
"
> 1 | <meta charset="utf8" />
    |               ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | <meta charset="utf-8" />
"
`;

exports[`invalid(5): '<meta charset="utf8" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(5): '\`UTF-8\`' > Code 1`] = `
"
  1 | \`UTF-8\`
"
`;

exports[`invalid(5): '\`UTF-8\`' > Error 1/1 1`] = `
"
> 1 | \`UTF-8\`
    | ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | \`utf8\`
"
`;

exports[`invalid(6): '<meta charset="UTF-8" />' > Code 1`] = `
"
  1 | <meta charset="UTF-8" />
"
`;

exports[`invalid(6): '<meta charset="UTF-8" />' > Error 1/1 1`] = `
"
> 1 | <meta charset="UTF-8" />
    |               ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | <meta charset="utf-8" />
"
`;

exports[`invalid(6): '<meta charset="UTF-8" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(6): '\`UTF-8\`;' > Code 1`] = `
"
  1 | \`UTF-8\`;
"
`;

exports[`invalid(6): '\`UTF-8\`;' > Error 1/1 1`] = `
"
> 1 | \`UTF-8\`;
    | ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | \`utf-8\`;
"
`;

exports[`invalid(6): '\`UTF-8\`;' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(6): '\`utf-8\`' > Code 1`] = `
"
  1 | \`utf-8\`
"
`;

exports[`invalid(6): '\`utf-8\`' > Error 1/1 1`] = `
"
> 1 | \`utf-8\`
    | ^^^^^^^ Prefer \`utf8\` over \`utf-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf-8\` with \`utf8\`.
  1 | \`utf8\`
"
`;

exports[`invalid(7): '<meta charset="UTF-8" />' > Code 1`] = `
"
  1 | <meta charset="UTF-8" />
"
`;

exports[`invalid(7): '<meta charset="UTF-8" />' > Error 1/1 1`] = `
"
> 1 | <meta charset="UTF-8" />
    |               ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | <meta charset="utf-8" />
"
`;

exports[`invalid(7): '<meta charset="UTF-8" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(7): '\`UTF8\`;' > Code 1`] = `
"
  1 | \`UTF8\`;
"
`;

exports[`invalid(7): '\`UTF8\`;' > Error 1/1 1`] = `
"
> 1 | \`UTF8\`;
    | ^^^^^^ Prefer \`utf-8\` over \`UTF8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF8\` with \`utf-8\`.
  1 | \`utf-8\`;
"
`;

exports[`invalid(7): '\`UTF8\`;' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(7): '\`Utf8\`' > Code 1`] = `
"
  1 | \`Utf8\`
"
`;

exports[`invalid(7): '\`Utf8\`' > Error 1/1 1`] = `
"
> 1 | \`Utf8\`
    | ^^^^^^ Prefer \`utf8\` over \`Utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`Utf8\` with \`utf8\`.
  1 | \`utf8\`
"
`;

exports[`invalid(8): '<form acceptCharset="utf8" />' > Code 1`] = `
"
  1 | <form acceptCharset="utf8" />
"
`;

exports[`invalid(8): '<form acceptCharset="utf8" />' > Error 1/1 1`] = `
"
> 1 | <form acceptCharset="utf8" />
    |                     ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | <form acceptCharset="utf-8" />
"
`;

exports[`invalid(8): '<form acceptCharset="utf8" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(8): '\`ASCII\`' > Code 1`] = `
"
  1 | \`ASCII\`
"
`;

exports[`invalid(8): '\`ASCII\`' > Error 1/1 1`] = `
"
> 1 | \`ASCII\`
    | ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | \`ascii\`
"
`;

exports[`invalid(8): '\`utf8\`;' > Code 1`] = `
"
  1 | \`utf8\`;
"
`;

exports[`invalid(8): '\`utf8\`;' > Error 1/1 1`] = `
"
> 1 | \`utf8\`;
    | ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | \`utf-8\`;
"
`;

exports[`invalid(8): '\`utf8\`;' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(9): '<form acceptCharset="utf8" />' > Code 1`] = `
"
  1 | <form acceptCharset="utf8" />
"
`;

exports[`invalid(9): '<form acceptCharset="utf8" />' > Error 1/1 1`] = `
"
> 1 | <form acceptCharset="utf8" />
    |                     ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | <form acceptCharset="utf-8" />
"
`;

exports[`invalid(9): '<form acceptCharset="utf8" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(9): '\`Utf8\`;' > Code 1`] = `
"
  1 | \`Utf8\`;
"
`;

exports[`invalid(9): '\`Utf8\`;' > Error 1/1 1`] = `
"
> 1 | \`Utf8\`;
    | ^^^^^^ Prefer \`utf-8\` over \`Utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`Utf8\` with \`utf-8\`.
  1 | \`utf-8\`;
"
`;

exports[`invalid(9): '\`Utf8\`;' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(9): 'fs.readFile?.(file, "UTF-8")' > Code 1`] = `
"
  1 | fs.readFile?.(file, "UTF-8")
"
`;

exports[`invalid(9): 'fs.readFile?.(file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs.readFile?.(file, "UTF-8")
    |                     ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs.readFile?.(file, "utf8")
"
`;

exports[`invalid(10): '<form accept-charset="UTF-8" />' > Code 1`] = `
"
  1 | <form accept-charset="UTF-8" />
"
`;

exports[`invalid(10): '<form accept-charset="UTF-8" />' > Error 1/1 1`] = `
"
> 1 | <form accept-charset="UTF-8" />
    |                      ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | <form accept-charset="utf-8" />
"
`;

exports[`invalid(10): '<form accept-charset="UTF-8" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(10): '\`ASCII\`;' > Code 1`] = `
"
  1 | \`ASCII\`;
"
`;

exports[`invalid(10): '\`ASCII\`;' > Error 1/1 1`] = `
"
> 1 | \`ASCII\`;
    | ^^^^^^^ Prefer \`ascii\` over \`ASCII\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`ASCII\` with \`ascii\`.
  1 | \`ascii\`;
"
`;

exports[`invalid(10): '\`ASCII\`;' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(10): 'fs?.readFile(file, "UTF-8")' > Code 1`] = `
"
  1 | fs?.readFile(file, "UTF-8")
"
`;

exports[`invalid(10): 'fs?.readFile(file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs?.readFile(file, "UTF-8")
    |                    ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs?.readFile(file, "utf8")
"
`;

exports[`invalid(11): '<form accept-charset="UTF-8" />' > Code 1`] = `
"
  1 | <form accept-charset="UTF-8" />
"
`;

exports[`invalid(11): '<form accept-charset="UTF-8" />' > Error 1/1 1`] = `
"
> 1 | <form accept-charset="UTF-8" />
    |                      ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | <form accept-charset="utf-8" />
"
`;

exports[`invalid(11): '<form accept-charset="UTF-8" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(11): 'fs.readFile(file, "utf8",);' > Code 1`] = `
"
  1 | fs.readFile(file, "utf8",);
"
`;

exports[`invalid(11): 'fs.readFile(file, "utf8",);' > Error 1/1 1`] = `
"
> 1 | fs.readFile(file, "utf8",);
    |                   ^^^^^^ Prefer \`utf-8\` over \`utf8\`.
"
`;

exports[`invalid(11): 'fs.readFile(file, "utf8",);' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(11): 'fs.readFile(file, "utf8",);' > Output 1`] = `
"
  1 | fs.readFile(file, "utf-8",);
"
`;

exports[`invalid(11): 'readFile(file, "UTF-8")' > Code 1`] = `
"
  1 | readFile(file, "UTF-8")
"
`;

exports[`invalid(11): 'readFile(file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | readFile(file, "UTF-8")
    |                ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | readFile(file, "utf8")
"
`;

exports[`invalid(12): 'fs.readFile(...file, "UTF-8")' > Code 1`] = `
"
  1 | fs.readFile(...file, "UTF-8")
"
`;

exports[`invalid(12): 'fs.readFile(...file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs.readFile(...file, "UTF-8")
    |                      ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs.readFile(...file, "utf8")
"
`;

exports[`invalid(12): 'new TextDecoder("UTF-8")' > Code 1`] = `
"
  1 | new TextDecoder("UTF-8")
"
`;

exports[`invalid(12): 'new TextDecoder("UTF-8")' > Error 1/1 1`] = `
"
> 1 | new TextDecoder("UTF-8")
    |                 ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | new TextDecoder("utf-8")
"
`;

exports[`invalid(12): 'new TextDecoder("UTF-8")' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(12): 'whatever.readFile(file, "UTF8",)' > Code 1`] = `
"
  1 | whatever.readFile(file, "UTF8",)
"
`;

exports[`invalid(12): 'whatever.readFile(file, "UTF8",)' > Error 1/1 1`] = `
"
> 1 | whatever.readFile(file, "UTF8",)
    |                         ^^^^^^ Prefer \`utf-8\` over \`UTF8\`.
"
`;

exports[`invalid(12): 'whatever.readFile(file, "UTF8",)' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(12): 'whatever.readFile(file, "UTF8",)' > Output 1`] = `
"
  1 | whatever.readFile(file, "utf-8",)
"
`;

exports[`invalid(13): 'new TextDecoder("UTF-8")' > Code 1`] = `
"
  1 | new TextDecoder("UTF-8")
"
`;

exports[`invalid(13): 'new TextDecoder("UTF-8")' > Error 1/1 1`] = `
"
> 1 | new TextDecoder("UTF-8")
    |                 ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | new TextDecoder("utf-8")
"
`;

exports[`invalid(13): 'new TextDecoder("UTF-8")' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(13): 'new fs.readFile(file, "UTF-8")' > Code 1`] = `
"
  1 | new fs.readFile(file, "UTF-8")
"
`;

exports[`invalid(13): 'new fs.readFile(file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | new fs.readFile(file, "UTF-8")
    |                       ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | new fs.readFile(file, "utf8")
"
`;

exports[`invalid(14): 'fs.readFile(file, {encoding: "UTF-8"})' > Code 1`] = `
"
  1 | fs.readFile(file, {encoding: "UTF-8"})
"
`;

exports[`invalid(14): 'fs.readFile(file, {encoding: "UTF-8"})' > Error 1/1 1`] = `
"
> 1 | fs.readFile(file, {encoding: "UTF-8"})
    |                              ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs.readFile(file, {encoding: "utf8"})
"
`;

exports[`invalid(14): 'new TextDecoder("UTF-8", options)' > Code 1`] = `
"
  1 | new TextDecoder("UTF-8", options)
"
`;

exports[`invalid(14): 'new TextDecoder("UTF-8", options)' > Error 1/1 1`] = `
"
> 1 | new TextDecoder("UTF-8", options)
    |                 ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | new TextDecoder("utf-8", options)
"
`;

exports[`invalid(14): 'new TextDecoder("UTF-8", options)' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(15): 'fs.readFile("UTF-8")' > Code 1`] = `
"
  1 | fs.readFile("UTF-8")
"
`;

exports[`invalid(15): 'fs.readFile("UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs.readFile("UTF-8")
    |             ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs.readFile("utf8")
"
`;

exports[`invalid(15): 'new TextDecoder("UTF-8", options)' > Code 1`] = `
"
  1 | new TextDecoder("UTF-8", options)
"
`;

exports[`invalid(15): 'new TextDecoder("UTF-8", options)' > Error 1/1 1`] = `
"
> 1 | new TextDecoder("UTF-8", options)
    |                 ^^^^^^^ Prefer \`utf-8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf-8\`.
  1 | new TextDecoder("utf-8", options)
"
`;

exports[`invalid(15): 'new TextDecoder("UTF-8", options)' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(16): '<not-meta charset="utf8" />' > Code 1`] = `
"
  1 | <not-meta charset="utf8" />
"
`;

exports[`invalid(16): '<not-meta charset="utf8" />' > Error 1/1 1`] = `
"
> 1 | <not-meta charset="utf8" />
    |                   ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | <not-meta charset="utf-8" />
"
`;

exports[`invalid(16): '<not-meta charset="utf8" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(16): 'fs.readFile(file, "UTF-8", () => {})' > Code 1`] = `
"
  1 | fs.readFile(file, "UTF-8", () => {})
"
`;

exports[`invalid(16): 'fs.readFile(file, "UTF-8", () => {})' > Error 1/1 1`] = `
"
> 1 | fs.readFile(file, "UTF-8", () => {})
    |                   ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.
"
`;

exports[`invalid(16): 'fs.readFile(file, "UTF-8", () => {})' > Output 1`] = `
"
  1 | fs.readFile(file, "utf8", () => {})
"
`;

exports[`invalid(17): '<not-meta notCharset="utf8" />' > Code 1`] = `
"
  1 | <not-meta notCharset="utf8" />
"
`;

exports[`invalid(17): '<not-meta notCharset="utf8" />' > Error 1/1 1`] = `
"
> 1 | <not-meta notCharset="utf8" />
    |                      ^^^^^^ Prefer \`utf-8\` over \`utf8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf8\` with \`utf-8\`.
  1 | <not-meta notCharset="utf-8" />
"
`;

exports[`invalid(17): '<not-meta notCharset="utf8" />' > Options 1`] = `
"
[
  {
    "withDash": true
  }
]
"
`;

exports[`invalid(17): 'fs.readFileSync(file, "UTF-8")' > Code 1`] = `
"
  1 | fs.readFileSync(file, "UTF-8")
"
`;

exports[`invalid(17): 'fs.readFileSync(file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs.readFileSync(file, "UTF-8")
    |                       ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.
"
`;

exports[`invalid(17): 'fs.readFileSync(file, "UTF-8")' > Output 1`] = `
"
  1 | fs.readFileSync(file, "utf8")
"
`;

exports[`invalid(18): '<not-meta charset="utf-8" />' > Code 1`] = `
"
  1 | <not-meta charset="utf-8" />
"
`;

exports[`invalid(18): '<not-meta charset="utf-8" />' > Error 1/1 1`] = `
"
> 1 | <not-meta charset="utf-8" />
    |                   ^^^^^^^ Prefer \`utf8\` over \`utf-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf-8\` with \`utf8\`.
  1 | <not-meta charset="utf8" />
"
`;

exports[`invalid(18): '<not-meta charset="utf-8" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(18): 'fs[readFile](file, "UTF-8")' > Code 1`] = `
"
  1 | fs[readFile](file, "UTF-8")
"
`;

exports[`invalid(18): 'fs[readFile](file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs[readFile](file, "UTF-8")
    |                    ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs[readFile](file, "utf8")
"
`;

exports[`invalid(19): '<not-meta notCharset="utf-8" />' > Code 1`] = `
"
  1 | <not-meta notCharset="utf-8" />
"
`;

exports[`invalid(19): '<not-meta notCharset="utf-8" />' > Error 1/1 1`] = `
"
> 1 | <not-meta notCharset="utf-8" />
    |                      ^^^^^^^ Prefer \`utf8\` over \`utf-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`utf-8\` with \`utf8\`.
  1 | <not-meta notCharset="utf8" />
"
`;

exports[`invalid(19): '<not-meta notCharset="utf-8" />' > Options 1`] = `
"
[
  {
    "withDash": false
  }
]
"
`;

exports[`invalid(19): 'fs["readFile"](file, "UTF-8")' > Code 1`] = `
"
  1 | fs["readFile"](file, "UTF-8")
"
`;

exports[`invalid(19): 'fs["readFile"](file, "UTF-8")' > Error 1/1 1`] = `
"
> 1 | fs["readFile"](file, "UTF-8")
    |                      ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace \`UTF-8\` with \`utf8\`.
  1 | fs["readFile"](file, "utf8")
"
`;

exports[`invalid(20): 'await fs.readFile(file, "UTF-8",)' > Code 1`] = `
"
  1 | await fs.readFile(file, "UTF-8",)
"
`;

exports[`invalid(20): 'await fs.readFile(file, "UTF-8",)' > Error 1/1 1`] = `
"
> 1 | await fs.readFile(file, "UTF-8",)
    |                         ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.
"
`;

exports[`invalid(20): 'await fs.readFile(file, "UTF-8",)' > Output 1`] = `
"
  1 | await fs.readFile(file, "utf8",)
"
`;

exports[`invalid(21): 'fs.promises.readFile(file, "UTF-8",)' > Code 1`] = `
"
  1 | fs.promises.readFile(file, "UTF-8",)
"
`;

exports[`invalid(21): 'fs.promises.readFile(file, "UTF-8",)' > Error 1/1 1`] = `
"
> 1 | fs.promises.readFile(file, "UTF-8",)
    |                            ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.
"
`;

exports[`invalid(21): 'fs.promises.readFile(file, "UTF-8",)' > Output 1`] = `
"
  1 | fs.promises.readFile(file, "utf8",)
"
`;

exports[`invalid(22): 'whatever.readFile(file, "UTF-8",)' > Code 1`] = `
"
  1 | whatever.readFile(file, "UTF-8",)
"
`;

exports[`invalid(22): 'whatever.readFile(file, "UTF-8",)' > Error 1/1 1`] = `
"
> 1 | whatever.readFile(file, "UTF-8",)
    |                         ^^^^^^^ Prefer \`utf8\` over \`UTF-8\`.
"
`;

exports[`invalid(22): 'whatever.readFile(file, "UTF-8",)' > Output 1`] = `
"
  1 | whatever.readFile(file, "utf8",)
"
`;
