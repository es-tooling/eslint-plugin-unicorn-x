// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'new Set(iterator.toArray())' > Code 1`] = `
"
  1 | new Set(iterator.toArray())
"
`;

exports[`invalid(0): 'new Set(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new Set(iterator.toArray())
    |                  ^^^^^^^ \`new Set(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(0): 'new Set(iterator.toArray())' > Output 1`] = `
"
  1 | new Set(iterator)
"
`;

exports[`invalid(1): 'new Map(iterator.toArray())' > Code 1`] = `
"
  1 | new Map(iterator.toArray())
"
`;

exports[`invalid(1): 'new Map(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new Map(iterator.toArray())
    |                  ^^^^^^^ \`new Map(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(1): 'new Map(iterator.toArray())' > Output 1`] = `
"
  1 | new Map(iterator)
"
`;

exports[`invalid(2): 'new WeakSet(iterator.toArray())' > Code 1`] = `
"
  1 | new WeakSet(iterator.toArray())
"
`;

exports[`invalid(2): 'new WeakSet(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new WeakSet(iterator.toArray())
    |                      ^^^^^^^ \`new WeakSet(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(2): 'new WeakSet(iterator.toArray())' > Output 1`] = `
"
  1 | new WeakSet(iterator)
"
`;

exports[`invalid(3): 'new WeakMap(iterator.toArray())' > Code 1`] = `
"
  1 | new WeakMap(iterator.toArray())
"
`;

exports[`invalid(3): 'new WeakMap(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new WeakMap(iterator.toArray())
    |                      ^^^^^^^ \`new WeakMap(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(3): 'new WeakMap(iterator.toArray())' > Output 1`] = `
"
  1 | new WeakMap(iterator)
"
`;

exports[`invalid(4): 'new Int8Array(iterator.toArray())' > Code 1`] = `
"
  1 | new Int8Array(iterator.toArray())
"
`;

exports[`invalid(4): 'new Int8Array(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new Int8Array(iterator.toArray())
    |                        ^^^^^^^ \`new Int8Array(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(4): 'new Int8Array(iterator.toArray())' > Output 1`] = `
"
  1 | new Int8Array(iterator)
"
`;

exports[`invalid(5): 'new Uint8Array(iterator.toArray())' > Code 1`] = `
"
  1 | new Uint8Array(iterator.toArray())
"
`;

exports[`invalid(5): 'new Uint8Array(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new Uint8Array(iterator.toArray())
    |                         ^^^^^^^ \`new Uint8Array(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(5): 'new Uint8Array(iterator.toArray())' > Output 1`] = `
"
  1 | new Uint8Array(iterator)
"
`;

exports[`invalid(6): 'new Float64Array(iterator.toArray())' > Code 1`] = `
"
  1 | new Float64Array(iterator.toArray())
"
`;

exports[`invalid(6): 'new Float64Array(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new Float64Array(iterator.toArray())
    |                           ^^^^^^^ \`new Float64Array(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(6): 'new Float64Array(iterator.toArray())' > Output 1`] = `
"
  1 | new Float64Array(iterator)
"
`;

exports[`invalid(7): 'Promise.all(iterator.toArray())' > Code 1`] = `
"
  1 | Promise.all(iterator.toArray())
"
`;

exports[`invalid(7): 'Promise.all(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Promise.all(iterator.toArray())
    |                      ^^^^^^^ \`Promise.all(…)\` accepts an iterable, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\`.
  1 | Promise.all(iterator)
"
`;

exports[`invalid(8): 'Promise.allSettled(iterator.toArray())' > Code 1`] = `
"
  1 | Promise.allSettled(iterator.toArray())
"
`;

exports[`invalid(8): 'Promise.allSettled(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Promise.allSettled(iterator.toArray())
    |                             ^^^^^^^ \`Promise.allSettled(…)\` accepts an iterable, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\`.
  1 | Promise.allSettled(iterator)
"
`;

exports[`invalid(9): 'Promise.any(iterator.toArray())' > Code 1`] = `
"
  1 | Promise.any(iterator.toArray())
"
`;

exports[`invalid(9): 'Promise.any(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Promise.any(iterator.toArray())
    |                      ^^^^^^^ \`Promise.any(…)\` accepts an iterable, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\`.
  1 | Promise.any(iterator)
"
`;

exports[`invalid(10): 'Promise.race(iterator.toArray())' > Code 1`] = `
"
  1 | Promise.race(iterator.toArray())
"
`;

exports[`invalid(10): 'Promise.race(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Promise.race(iterator.toArray())
    |                       ^^^^^^^ \`Promise.race(…)\` accepts an iterable, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\`.
  1 | Promise.race(iterator)
"
`;

exports[`invalid(11): 'Array.from(iterator.toArray())' > Code 1`] = `
"
  1 | Array.from(iterator.toArray())
"
`;

exports[`invalid(11): 'Array.from(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Array.from(iterator.toArray())
    |                     ^^^^^^^ \`Array.from(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(11): 'Array.from(iterator.toArray())' > Output 1`] = `
"
  1 | Array.from(iterator)
"
`;

exports[`invalid(12): 'Object.fromEntries(iterator.toArray())' > Code 1`] = `
"
  1 | Object.fromEntries(iterator.toArray())
"
`;

exports[`invalid(12): 'Object.fromEntries(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Object.fromEntries(iterator.toArray())
    |                             ^^^^^^^ \`Object.fromEntries(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(12): 'Object.fromEntries(iterator.toArray())' > Output 1`] = `
"
  1 | Object.fromEntries(iterator)
"
`;

exports[`invalid(13): 'Uint8Array.from(iterator.toArray())' > Code 1`] = `
"
  1 | Uint8Array.from(iterator.toArray())
"
`;

exports[`invalid(13): 'Uint8Array.from(iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | Uint8Array.from(iterator.toArray())
    |                          ^^^^^^^ \`Uint8Array.from(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(13): 'Uint8Array.from(iterator.toArray())' > Output 1`] = `
"
  1 | Uint8Array.from(iterator)
"
`;

exports[`invalid(14): 'Array.from(iterator.toArray(), mapFn)' > Code 1`] = `
"
  1 | Array.from(iterator.toArray(), mapFn)
"
`;

exports[`invalid(14): 'Array.from(iterator.toArray(), mapFn)' > Error 1/1 1`] = `
"
> 1 | Array.from(iterator.toArray(), mapFn)
    |                     ^^^^^^^ \`Array.from(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(14): 'Array.from(iterator.toArray(), mapFn)' > Output 1`] = `
"
  1 | Array.from(iterator, mapFn)
"
`;

exports[`invalid(15): 'Object.fromEntries(iterator.toArray()…' > Code 1`] = `
"
  1 | Object.fromEntries(iterator.toArray(), extra)
"
`;

exports[`invalid(15): 'Object.fromEntries(iterator.toArray()…' > Error 1/1 1`] = `
"
> 1 | Object.fromEntries(iterator.toArray(), extra)
    |                             ^^^^^^^ \`Object.fromEntries(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(15): 'Object.fromEntries(iterator.toArray()…' > Output 1`] = `
"
  1 | Object.fromEntries(iterator, extra)
"
`;

exports[`invalid(16): 'for (const x of iterator.toArray());' > Code 1`] = `
"
  1 | for (const x of iterator.toArray());
"
`;

exports[`invalid(16): 'for (const x of iterator.toArray());' > Error 1/1 1`] = `
"
> 1 | for (const x of iterator.toArray());
    |                          ^^^^^^^ \`for…of\` can iterate over an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(16): 'for (const x of iterator.toArray());' > Output 1`] = `
"
  1 | for (const x of iterator);
"
`;

exports[`invalid(17): 'for (const x of foo.bar().toArray());' > Code 1`] = `
"
  1 | for (const x of foo.bar().toArray());
"
`;

exports[`invalid(17): 'for (const x of foo.bar().toArray());' > Error 1/1 1`] = `
"
> 1 | for (const x of foo.bar().toArray());
    |                           ^^^^^^^ \`for…of\` can iterate over an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(17): 'for (const x of foo.bar().toArray());' > Output 1`] = `
"
  1 | for (const x of foo.bar());
"
`;

exports[`invalid(18): 'async () => { for await (const x of i…' > Code 1`] = `
"
  1 | async () => { for await (const x of iterator.toArray()); }
"
`;

exports[`invalid(18): 'async () => { for await (const x of i…' > Error 1/1 1`] = `
"
> 1 | async () => { for await (const x of iterator.toArray()); }
    |                                              ^^^^^^^ \`for…of\` can iterate over an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(18): 'async () => { for await (const x of i…' > Output 1`] = `
"
  1 | async () => { for await (const x of iterator); }
"
`;

exports[`invalid(19): 'function * foo() {\\n\\tyield * iterato…' > Code 1`] = `
"
  1 | function * foo() {
  2 | 	yield * iterator.toArray();
  3 | }
"
`;

exports[`invalid(19): 'function * foo() {\\n\\tyield * iterato…' > Error 1/1 1`] = `
"
  1 | function * foo() {
> 2 | 	yield * iterator.toArray();
    | 	                 ^^^^^^^ \`yield*\` can delegate to an iterable, \`.toArray()\` is unnecessary.
  3 | }
"
`;

exports[`invalid(19): 'function * foo() {\\n\\tyield * iterato…' > Output 1`] = `
"
  1 | function * foo() {
  2 | 	yield * iterator;
  3 | }
"
`;

exports[`invalid(20): 'iterator.toArray().every(fn)' > Code 1`] = `
"
  1 | iterator.toArray().every(fn)
"
`;

exports[`invalid(20): 'iterator.toArray().every(fn)' > Error 1/1 1`] = `
"
> 1 | iterator.toArray().every(fn)
    |          ^^^^^^^ \`Iterator\` has a \`.every()\` method, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\` and use \`Iterator#every()\`.
  1 | iterator.every(fn)
"
`;

exports[`invalid(21): 'iterator.toArray().find(fn)' > Code 1`] = `
"
  1 | iterator.toArray().find(fn)
"
`;

exports[`invalid(21): 'iterator.toArray().find(fn)' > Error 1/1 1`] = `
"
> 1 | iterator.toArray().find(fn)
    |          ^^^^^^^ \`Iterator\` has a \`.find()\` method, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\` and use \`Iterator#find()\`.
  1 | iterator.find(fn)
"
`;

exports[`invalid(22): 'iterator.toArray().forEach(fn)' > Code 1`] = `
"
  1 | iterator.toArray().forEach(fn)
"
`;

exports[`invalid(22): 'iterator.toArray().forEach(fn)' > Error 1/1 1`] = `
"
> 1 | iterator.toArray().forEach(fn)
    |          ^^^^^^^ \`Iterator\` has a \`.forEach()\` method, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\` and use \`Iterator#forEach()\`.
  1 | iterator.forEach(fn)
"
`;

exports[`invalid(23): 'iterator.toArray().reduce(fn, init)' > Code 1`] = `
"
  1 | iterator.toArray().reduce(fn, init)
"
`;

exports[`invalid(23): 'iterator.toArray().reduce(fn, init)' > Error 1/1 1`] = `
"
> 1 | iterator.toArray().reduce(fn, init)
    |          ^^^^^^^ \`Iterator\` has a \`.reduce()\` method, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\` and use \`Iterator#reduce()\`.
  1 | iterator.reduce(fn, init)
"
`;

exports[`invalid(24): 'iterator.toArray().some(fn)' > Code 1`] = `
"
  1 | iterator.toArray().some(fn)
"
`;

exports[`invalid(24): 'iterator.toArray().some(fn)' > Error 1/1 1`] = `
"
> 1 | iterator.toArray().some(fn)
    |          ^^^^^^^ \`Iterator\` has a \`.some()\` method, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\` and use \`Iterator#some()\`.
  1 | iterator.some(fn)
"
`;

exports[`invalid(25): 'const result = iterator\\n\\t.take(10)\\…' > Code 1`] = `
"
  1 | const result = iterator
  2 | 	.take(10)
  3 | 	.toArray()
  4 | 	.every(x => x > 0);
"
`;

exports[`invalid(25): 'const result = iterator\\n\\t.take(10)\\…' > Error 1/1 1`] = `
"
  1 | const result = iterator
  2 | 	.take(10)
> 3 | 	.toArray()
    | 	 ^^^^^^^ \`Iterator\` has a \`.every()\` method, \`.toArray()\` is unnecessary.
  4 | 	.every(x => x > 0);

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\` and use \`Iterator#every()\`.
  1 | const result = iterator
  2 | 	.take(10)
  3 | 	.every(x => x > 0);
"
`;

exports[`invalid(26): '[...iterator.toArray()]' > Code 1`] = `
"
  1 | [...iterator.toArray()]
"
`;

exports[`invalid(26): '[...iterator.toArray()]' > Error 1/1 1`] = `
"
> 1 | [...iterator.toArray()]
    |              ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(26): '[...iterator.toArray()]' > Output 1`] = `
"
  1 | [...iterator]
"
`;

exports[`invalid(27): '[a, ...iterator.toArray()]' > Code 1`] = `
"
  1 | [a, ...iterator.toArray()]
"
`;

exports[`invalid(27): '[a, ...iterator.toArray()]' > Error 1/1 1`] = `
"
> 1 | [a, ...iterator.toArray()]
    |                 ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(27): '[a, ...iterator.toArray()]' > Output 1`] = `
"
  1 | [a, ...iterator]
"
`;

exports[`invalid(28): '[...iterator.toArray(), b]' > Code 1`] = `
"
  1 | [...iterator.toArray(), b]
"
`;

exports[`invalid(28): '[...iterator.toArray(), b]' > Error 1/1 1`] = `
"
> 1 | [...iterator.toArray(), b]
    |              ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(28): '[...iterator.toArray(), b]' > Output 1`] = `
"
  1 | [...iterator, b]
"
`;

exports[`invalid(29): 'call(...iterator.toArray())' > Code 1`] = `
"
  1 | call(...iterator.toArray())
"
`;

exports[`invalid(29): 'call(...iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | call(...iterator.toArray())
    |                  ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(29): 'call(...iterator.toArray())' > Output 1`] = `
"
  1 | call(...iterator)
"
`;

exports[`invalid(30): 'call(a, ...iterator.toArray())' > Code 1`] = `
"
  1 | call(a, ...iterator.toArray())
"
`;

exports[`invalid(30): 'call(a, ...iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | call(a, ...iterator.toArray())
    |                     ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(30): 'call(a, ...iterator.toArray())' > Output 1`] = `
"
  1 | call(a, ...iterator)
"
`;

exports[`invalid(31): 'new Foo(...iterator.toArray())' > Code 1`] = `
"
  1 | new Foo(...iterator.toArray())
"
`;

exports[`invalid(31): 'new Foo(...iterator.toArray())' > Error 1/1 1`] = `
"
> 1 | new Foo(...iterator.toArray())
    |                     ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(31): 'new Foo(...iterator.toArray())' > Output 1`] = `
"
  1 | new Foo(...iterator)
"
`;

exports[`invalid(32): 'new Set((iterator.toArray()))' > Code 1`] = `
"
  1 | new Set((iterator.toArray()))
"
`;

exports[`invalid(32): 'new Set((iterator.toArray()))' > Error 1/1 1`] = `
"
> 1 | new Set((iterator.toArray()))
    |                   ^^^^^^^ \`new Set(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(32): 'new Set((iterator.toArray()))' > Output 1`] = `
"
  1 | new Set((iterator))
"
`;

exports[`invalid(33): 'Promise.all((iterator.toArray()))' > Code 1`] = `
"
  1 | Promise.all((iterator.toArray()))
"
`;

exports[`invalid(33): 'Promise.all((iterator.toArray()))' > Error 1/1 1`] = `
"
> 1 | Promise.all((iterator.toArray()))
    |                       ^^^^^^^ \`Promise.all(…)\` accepts an iterable, \`.toArray()\` is unnecessary.

--------------------------------------------------------------------------------
Suggestion 1/1: Remove \`.toArray()\`.
  1 | Promise.all((iterator))
"
`;

exports[`invalid(34): 'Array.from((iterator.toArray()))' > Code 1`] = `
"
  1 | Array.from((iterator.toArray()))
"
`;

exports[`invalid(34): 'Array.from((iterator.toArray()))' > Error 1/1 1`] = `
"
> 1 | Array.from((iterator.toArray()))
    |                      ^^^^^^^ \`Array.from(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(34): 'Array.from((iterator.toArray()))' > Output 1`] = `
"
  1 | Array.from((iterator))
"
`;

exports[`invalid(35): 'Object.fromEntries((iterator.toArray(…' > Code 1`] = `
"
  1 | Object.fromEntries((iterator.toArray()))
"
`;

exports[`invalid(35): 'Object.fromEntries((iterator.toArray(…' > Error 1/1 1`] = `
"
> 1 | Object.fromEntries((iterator.toArray()))
    |                              ^^^^^^^ \`Object.fromEntries(…)\` accepts an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(35): 'Object.fromEntries((iterator.toArray(…' > Output 1`] = `
"
  1 | Object.fromEntries((iterator))
"
`;

exports[`invalid(36): 'for (const x of (iterator.toArray()));' > Code 1`] = `
"
  1 | for (const x of (iterator.toArray()));
"
`;

exports[`invalid(36): 'for (const x of (iterator.toArray()));' > Error 1/1 1`] = `
"
> 1 | for (const x of (iterator.toArray()));
    |                           ^^^^^^^ \`for…of\` can iterate over an iterable, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(36): 'for (const x of (iterator.toArray()));' > Output 1`] = `
"
  1 | for (const x of (iterator));
"
`;

exports[`invalid(37): '[...(iterator.toArray())]' > Code 1`] = `
"
  1 | [...(iterator.toArray())]
"
`;

exports[`invalid(37): '[...(iterator.toArray())]' > Error 1/1 1`] = `
"
> 1 | [...(iterator.toArray())]
    |               ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(37): '[...(iterator.toArray())]' > Output 1`] = `
"
  1 | [...(iterator)]
"
`;

exports[`invalid(38): 'call(...(iterator.toArray()))' > Code 1`] = `
"
  1 | call(...(iterator.toArray()))
"
`;

exports[`invalid(38): 'call(...(iterator.toArray()))' > Error 1/1 1`] = `
"
> 1 | call(...(iterator.toArray()))
    |                   ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(38): 'call(...(iterator.toArray()))' > Output 1`] = `
"
  1 | call(...(iterator))
"
`;

exports[`invalid(39): 'new Foo(...(iterator.toArray()))' > Code 1`] = `
"
  1 | new Foo(...(iterator.toArray()))
"
`;

exports[`invalid(39): 'new Foo(...(iterator.toArray()))' > Error 1/1 1`] = `
"
> 1 | new Foo(...(iterator.toArray()))
    |                      ^^^^^^^ Spread works on iterables, \`.toArray()\` is unnecessary.
"
`;

exports[`invalid(39): 'new Foo(...(iterator.toArray()))' > Output 1`] = `
"
  1 | new Foo(...(iterator))
"
`;
