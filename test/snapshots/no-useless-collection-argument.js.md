// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'new Set([])' > Code 1`] = `
"
  1 | new Set([])
"
`;

exports[`invalid(0): 'new Set([])' > Error 1/1 1`] = `
"
> 1 | new Set([])
    |         ^^ The empty array is useless.
"
`;

exports[`invalid(0): 'new Set([])' > Output 1`] = `
"
  1 | new Set()
"
`;

exports[`invalid(0): 'new Set(foo ?? [])' > Code 1`] = `
"
  1 | new Set(foo ?? [])
"
`;

exports[`invalid(0): 'new Set(foo ?? [])' > Error 1/1 1`] = `
"
> 1 | new Set(foo ?? [])
    |                ^^ The empty array is useless.
"
`;

exports[`invalid(0): 'new Set(foo ?? [])' > Output 1`] = `
"
  1 | new Set(foo)
"
`;

exports[`invalid(1): 'new Set("")' > Code 1`] = `
"
  1 | new Set("")
"
`;

exports[`invalid(1): 'new Set("")' > Error 1/1 1`] = `
"
> 1 | new Set("")
    |         ^^ The empty string is useless.
"
`;

exports[`invalid(1): 'new Set("")' > Output 1`] = `
"
  1 | new Set()
"
`;

exports[`invalid(1): 'new Set(foo ?? "")' > Code 1`] = `
"
  1 | new Set(foo ?? "")
"
`;

exports[`invalid(1): 'new Set(foo ?? "")' > Error 1/1 1`] = `
"
> 1 | new Set(foo ?? "")
    |                ^^ The empty string is useless.
"
`;

exports[`invalid(1): 'new Set(foo ?? "")' > Output 1`] = `
"
  1 | new Set(foo)
"
`;

exports[`invalid(2): 'new Set(foo ?? undefined)' > Code 1`] = `
"
  1 | new Set(foo ?? undefined)
"
`;

exports[`invalid(2): 'new Set(foo ?? undefined)' > Error 1/1 1`] = `
"
> 1 | new Set(foo ?? undefined)
    |                ^^^^^^^^^ The \`undefined\` is useless.
"
`;

exports[`invalid(2): 'new Set(foo ?? undefined)' > Output 1`] = `
"
  1 | new Set(foo)
"
`;

exports[`invalid(2): 'new Set(undefined)' > Code 1`] = `
"
  1 | new Set(undefined)
"
`;

exports[`invalid(2): 'new Set(undefined)' > Error 1/1 1`] = `
"
> 1 | new Set(undefined)
    |         ^^^^^^^^^ The \`undefined\` is useless.
"
`;

exports[`invalid(2): 'new Set(undefined)' > Output 1`] = `
"
  1 | new Set()
"
`;

exports[`invalid(3): 'new Set(foo ?? null)' > Code 1`] = `
"
  1 | new Set(foo ?? null)
"
`;

exports[`invalid(3): 'new Set(foo ?? null)' > Error 1/1 1`] = `
"
> 1 | new Set(foo ?? null)
    |                ^^^^ The \`null\` is useless.
"
`;

exports[`invalid(3): 'new Set(foo ?? null)' > Output 1`] = `
"
  1 | new Set(foo)
"
`;

exports[`invalid(3): 'new Set(null)' > Code 1`] = `
"
  1 | new Set(null)
"
`;

exports[`invalid(3): 'new Set(null)' > Error 1/1 1`] = `
"
> 1 | new Set(null)
    |         ^^^^ The \`null\` is useless.
"
`;

exports[`invalid(3): 'new Set(null)' > Output 1`] = `
"
  1 | new Set()
"
`;

exports[`invalid(4): 'new WeakSet([])' > Code 1`] = `
"
  1 | new WeakSet([])
"
`;

exports[`invalid(4): 'new WeakSet([])' > Error 1/1 1`] = `
"
> 1 | new WeakSet([])
    |             ^^ The empty array is useless.
"
`;

exports[`invalid(4): 'new WeakSet([])' > Output 1`] = `
"
  1 | new WeakSet()
"
`;

exports[`invalid(4): 'new WeakSet(foo ?? [])' > Code 1`] = `
"
  1 | new WeakSet(foo ?? [])
"
`;

exports[`invalid(4): 'new WeakSet(foo ?? [])' > Error 1/1 1`] = `
"
> 1 | new WeakSet(foo ?? [])
    |                    ^^ The empty array is useless.
"
`;

exports[`invalid(4): 'new WeakSet(foo ?? [])' > Output 1`] = `
"
  1 | new WeakSet(foo)
"
`;

exports[`invalid(5): 'new Map([])' > Code 1`] = `
"
  1 | new Map([])
"
`;

exports[`invalid(5): 'new Map([])' > Error 1/1 1`] = `
"
> 1 | new Map([])
    |         ^^ The empty array is useless.
"
`;

exports[`invalid(5): 'new Map([])' > Output 1`] = `
"
  1 | new Map()
"
`;

exports[`invalid(5): 'new Map(foo ?? [])' > Code 1`] = `
"
  1 | new Map(foo ?? [])
"
`;

exports[`invalid(5): 'new Map(foo ?? [])' > Error 1/1 1`] = `
"
> 1 | new Map(foo ?? [])
    |                ^^ The empty array is useless.
"
`;

exports[`invalid(5): 'new Map(foo ?? [])' > Output 1`] = `
"
  1 | new Map(foo)
"
`;

exports[`invalid(6): 'new WeakMap([])' > Code 1`] = `
"
  1 | new WeakMap([])
"
`;

exports[`invalid(6): 'new WeakMap([])' > Error 1/1 1`] = `
"
> 1 | new WeakMap([])
    |             ^^ The empty array is useless.
"
`;

exports[`invalid(6): 'new WeakMap([])' > Output 1`] = `
"
  1 | new WeakMap()
"
`;

exports[`invalid(6): 'new WeakMap(foo ?? [])' > Code 1`] = `
"
  1 | new WeakMap(foo ?? [])
"
`;

exports[`invalid(6): 'new WeakMap(foo ?? [])' > Error 1/1 1`] = `
"
> 1 | new WeakMap(foo ?? [])
    |                    ^^ The empty array is useless.
"
`;

exports[`invalid(6): 'new WeakMap(foo ?? [])' > Output 1`] = `
"
  1 | new WeakMap(foo)
"
`;

exports[`invalid(7): 'new Set( (([])) )' > Code 1`] = `
"
  1 | new Set( (([])) )
"
`;

exports[`invalid(7): 'new Set( (([])) )' > Error 1/1 1`] = `
"
> 1 | new Set( (([])) )
    |            ^^ The empty array is useless.
"
`;

exports[`invalid(7): 'new Set( (([])) )' > Output 1`] = `
"
  1 | new Set(  )
"
`;

exports[`invalid(7): 'new Set( ((foo ?? [])) )' > Code 1`] = `
"
  1 | new Set( ((foo ?? [])) )
"
`;

exports[`invalid(7): 'new Set( ((foo ?? [])) )' > Error 1/1 1`] = `
"
> 1 | new Set( ((foo ?? [])) )
    |                   ^^ The empty array is useless.
"
`;

exports[`invalid(7): 'new Set( ((foo ?? [])) )' > Output 1`] = `
"
  1 | new Set( foo )
"
`;

exports[`invalid(8): 'new Set( (( foo )) ?? [] )' > Code 1`] = `
"
  1 | new Set( (( foo )) ?? [] )
"
`;

exports[`invalid(8): 'new Set( (( foo )) ?? [] )' > Error 1/1 1`] = `
"
> 1 | new Set( (( foo )) ?? [] )
    |                       ^^ The empty array is useless.
"
`;

exports[`invalid(8): 'new Set( (( foo )) ?? [] )' > Output 1`] = `
"
  1 | new Set( (( foo )) )
"
`;

exports[`invalid(8): 'new Set([],)' > Code 1`] = `
"
  1 | new Set([],)
"
`;

exports[`invalid(8): 'new Set([],)' > Error 1/1 1`] = `
"
> 1 | new Set([],)
    |         ^^ The empty array is useless.
"
`;

exports[`invalid(8): 'new Set([],)' > Output 1`] = `
"
  1 | new Set()
"
`;

exports[`invalid(9): 'new Set( (([])), )' > Code 1`] = `
"
  1 | new Set( (([])), )
"
`;

exports[`invalid(9): 'new Set( (([])), )' > Error 1/1 1`] = `
"
> 1 | new Set( (([])), )
    |            ^^ The empty array is useless.
"
`;

exports[`invalid(9): 'new Set( (([])), )' > Output 1`] = `
"
  1 | new Set(  )
"
`;

exports[`invalid(9): 'new Set( foo ?? (( [] )) )' > Code 1`] = `
"
  1 | new Set( foo ?? (( [] )) )
"
`;

exports[`invalid(9): 'new Set( foo ?? (( [] )) )' > Error 1/1 1`] = `
"
> 1 | new Set( foo ?? (( [] )) )
    |                    ^^ The empty array is useless.
"
`;

exports[`invalid(9): 'new Set( foo ?? (( [] )) )' > Output 1`] = `
"
  1 | new Set( foo )
"
`;

exports[`invalid(10): 'new Set( (await foo) ?? [] )' > Code 1`] = `
"
  1 | new Set( (await foo) ?? [] )
"
`;

exports[`invalid(10): 'new Set( (await foo) ?? [] )' > Error 1/1 1`] = `
"
> 1 | new Set( (await foo) ?? [] )
    |                         ^^ The empty array is useless.
"
`;

exports[`invalid(10): 'new Set( (await foo) ?? [] )' > Output 1`] = `
"
  1 | new Set( (await foo) )
"
`;

exports[`invalid(11): 'new Set( (0, foo) ?? [] )' > Code 1`] = `
"
  1 | new Set( (0, foo) ?? [] )
"
`;

exports[`invalid(11): 'new Set( (0, foo) ?? [] )' > Error 1/1 1`] = `
"
> 1 | new Set( (0, foo) ?? [] )
    |                      ^^ The empty array is useless.
"
`;

exports[`invalid(11): 'new Set( (0, foo) ?? [] )' > Output 1`] = `
"
  1 | new Set( (0, foo) )
"
`;

exports[`invalid(12): 'new Set( (( (0, foo) ?? [] )) )' > Code 1`] = `
"
  1 | new Set( (( (0, foo) ?? [] )) )
"
`;

exports[`invalid(12): 'new Set( (( (0, foo) ?? [] )) )' > Error 1/1 1`] = `
"
> 1 | new Set( (( (0, foo) ?? [] )) )
    |                         ^^ The empty array is useless.
"
`;

exports[`invalid(12): 'new Set( (( (0, foo) ?? [] )) )' > Output 1`] = `
"
  1 | new Set(  (0, foo)  )
"
`;

exports[`invalid(13): 'new Set(document.all ?? [])' > Code 1`] = `
"
  1 | new Set(document.all ?? [])
"
`;

exports[`invalid(13): 'new Set(document.all ?? [])' > Error 1/1 1`] = `
"
> 1 | new Set(document.all ?? [])
    |                         ^^ The empty array is useless.
"
`;

exports[`invalid(13): 'new Set(document.all ?? [])' > Output 1`] = `
"
  1 | new Set(document.all)
"
`;

exports[`invalid(14): 'new Set([] ?? "")' > Code 1`] = `
"
  1 | new Set([] ?? "")
"
`;

exports[`invalid(14): 'new Set([] ?? "")' > Error 1/1 1`] = `
"
> 1 | new Set([] ?? "")
    |               ^^ The empty string is useless.
"
`;

exports[`invalid(14): 'new Set([] ?? "")' > Output 1`] = `
"
  1 | new Set()
"
`;

exports[`invalid(15): 'new Set( (( (( "" )) ?? (( [] )) )) )' > Code 1`] = `
"
  1 | new Set( (( (( "" )) ?? (( [] )) )) )
"
`;

exports[`invalid(15): 'new Set( (( (( "" )) ?? (( [] )) )) )' > Error 1/1 1`] = `
"
> 1 | new Set( (( (( "" )) ?? (( [] )) )) )
    |                            ^^ The empty array is useless.
"
`;

exports[`invalid(15): 'new Set( (( (( "" )) ?? (( [] )) )) )' > Output 1`] = `
"
  1 | new Set(    )
"
`;

exports[`invalid(16): 'new Set(foo ?? bar ?? [])' > Code 1`] = `
"
  1 | new Set(foo ?? bar ?? [])
"
`;

exports[`invalid(16): 'new Set(foo ?? bar ?? [])' > Error 1/1 1`] = `
"
> 1 | new Set(foo ?? bar ?? [])
    |                       ^^ The empty array is useless.
"
`;

exports[`invalid(16): 'new Set(foo ?? bar ?? [])' > Output 1`] = `
"
  1 | new Set(foo ?? bar)
"
`;

exports[`invalid(17): 'new Set([/**/])' > Code 1`] = `
"
  1 | new Set([/**/])
"
`;

exports[`invalid(17): 'new Set([/**/])' > Error 1/1 1`] = `
"
> 1 | new Set([/**/])
    |         ^^^^^^ The empty array is useless.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove the empty array
  1 | new Set()
"
`;
