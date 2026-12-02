// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'BigInt("0")' > Code 1`] = `
"
  1 | BigInt("0")
"
`;

exports[`invalid(0): 'BigInt("0")' > Error 1/1 1`] = `
"
> 1 | BigInt("0")
    | ^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(0): 'BigInt("0")' > Output 1`] = `
"
  1 | 0n
"
`;

exports[`invalid(1): 'BigInt("  0  ")' > Code 1`] = `
"
  1 | BigInt("  0  ")
"
`;

exports[`invalid(1): 'BigInt("  0  ")' > Error 1/1 1`] = `
"
> 1 | BigInt("  0  ")
    | ^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(1): 'BigInt("  0  ")' > Output 1`] = `
"
  1 | 0n
"
`;

exports[`invalid(2): 'BigInt("9007199254740993")' > Code 1`] = `
"
  1 | BigInt("9007199254740993")
"
`;

exports[`invalid(2): 'BigInt("9007199254740993")' > Error 1/1 1`] = `
"
> 1 | BigInt("9007199254740993")
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(2): 'BigInt("9007199254740993")' > Output 1`] = `
"
  1 | 9007199254740993n
"
`;

exports[`invalid(3): 'BigInt("0B11")' > Code 1`] = `
"
  1 | BigInt("0B11")
"
`;

exports[`invalid(3): 'BigInt("0B11")' > Error 1/1 1`] = `
"
> 1 | BigInt("0B11")
    | ^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(3): 'BigInt("0B11")' > Output 1`] = `
"
  1 | 0B11n
"
`;

exports[`invalid(4): 'BigInt("0O777")' > Code 1`] = `
"
  1 | BigInt("0O777")
"
`;

exports[`invalid(4): 'BigInt("0O777")' > Error 1/1 1`] = `
"
> 1 | BigInt("0O777")
    | ^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(4): 'BigInt("0O777")' > Output 1`] = `
"
  1 | 0O777n
"
`;

exports[`invalid(5): 'BigInt("0XFe")' > Code 1`] = `
"
  1 | BigInt("0XFe")
"
`;

exports[`invalid(5): 'BigInt("0XFe")' > Error 1/1 1`] = `
"
> 1 | BigInt("0XFe")
    | ^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(5): 'BigInt("0XFe")' > Output 1`] = `
"
  1 | 0XFen
"
`;

exports[`invalid(6): 'BigInt("99999999999999999999999999999…' > Code 1`] = `
"
  1 | BigInt("9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999")
"
`;

exports[`invalid(6): 'BigInt("99999999999999999999999999999…' > Error 1/1 1`] = `
"
> 1 | BigInt("9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999")
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(6): 'BigInt("99999999999999999999999999999…' > Output 1`] = `
"
  1 | 9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999n
"
`;

exports[`invalid(7): 'BigInt(0)' > Code 1`] = `
"
  1 | BigInt(0)
"
`;

exports[`invalid(7): 'BigInt(0)' > Error 1/1 1`] = `
"
> 1 | BigInt(0)
    | ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(7): 'BigInt(0)' > Output 1`] = `
"
  1 | 0n
"
`;

exports[`invalid(8): 'BigInt(0B11_11)' > Code 1`] = `
"
  1 | BigInt(0B11_11)
"
`;

exports[`invalid(8): 'BigInt(0B11_11)' > Error 1/1 1`] = `
"
> 1 | BigInt(0B11_11)
    | ^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(8): 'BigInt(0B11_11)' > Output 1`] = `
"
  1 | 0B11_11n
"
`;

exports[`invalid(9): 'BigInt(0O777_777)' > Code 1`] = `
"
  1 | BigInt(0O777_777)
"
`;

exports[`invalid(9): 'BigInt(0O777_777)' > Error 1/1 1`] = `
"
> 1 | BigInt(0O777_777)
    | ^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(9): 'BigInt(0O777_777)' > Output 1`] = `
"
  1 | 0O777_777n
"
`;

exports[`invalid(10): 'BigInt(0XFe_fE)' > Code 1`] = `
"
  1 | BigInt(0XFe_fE)
"
`;

exports[`invalid(10): 'BigInt(0XFe_fE)' > Error 1/1 1`] = `
"
> 1 | BigInt(0XFe_fE)
    | ^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(10): 'BigInt(0XFe_fE)' > Output 1`] = `
"
  1 | 0XFe_fEn
"
`;

exports[`invalid(11): 'BigInt(0777)' > Code 1`] = `
"
  1 | BigInt(0777)
"
`;

exports[`invalid(11): 'BigInt(0777)' > Error 1/1 1`] = `
"
> 1 | BigInt(0777)
    | ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`511n\`.
  1 | 511n
"
`;

exports[`invalid(12): 'BigInt(0888)' > Code 1`] = `
"
  1 | BigInt(0888)
"
`;

exports[`invalid(12): 'BigInt(0888)' > Error 1/1 1`] = `
"
> 1 | BigInt(0888)
    | ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`888n\`.
  1 | 888n
"
`;

exports[`invalid(13): 'BigInt(9007199254740993)' > Code 1`] = `
"
  1 | BigInt(9007199254740993)
"
`;

exports[`invalid(13): 'BigInt(9007199254740993)' > Error 1/1 1`] = `
"
> 1 | BigInt(9007199254740993)
    | ^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`9007199254740992n\`.
  1 | 9007199254740992n
"
`;

exports[`invalid(14): 'BigInt(0x20000000000001)' > Code 1`] = `
"
  1 | BigInt(0x20000000000001)
"
`;

exports[`invalid(14): 'BigInt(0x20000000000001)' > Error 1/1 1`] = `
"
> 1 | BigInt(0x20000000000001)
    | ^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`9007199254740992n\`.
  1 | 9007199254740992n
"
`;

exports[`invalid(15): 'BigInt(9_007_199_254_740_993)' > Code 1`] = `
"
  1 | BigInt(9_007_199_254_740_993)
"
`;

exports[`invalid(15): 'BigInt(9_007_199_254_740_993)' > Error 1/1 1`] = `
"
> 1 | BigInt(9_007_199_254_740_993)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`9007199254740992n\`.
  1 | 9007199254740992n
"
`;

exports[`invalid(16): 'BigInt(0x20_00_00_00_00_00_01)' > Code 1`] = `
"
  1 | BigInt(0x20_00_00_00_00_00_01)
"
`;

exports[`invalid(16): 'BigInt(0x20_00_00_00_00_00_01)' > Error 1/1 1`] = `
"
> 1 | BigInt(0x20_00_00_00_00_00_01)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`9007199254740992n\`.
  1 | 9007199254740992n
"
`;

exports[`invalid(17): 'BigInt(1.0)' > Code 1`] = `
"
  1 | BigInt(1.0)
"
`;

exports[`invalid(17): 'BigInt(1.0)' > Error 1/1 1`] = `
"
> 1 | BigInt(1.0)
    | ^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`1n\`.
  1 | 1n
"
`;

exports[`invalid(18): 'BigInt(1e2)' > Code 1`] = `
"
  1 | BigInt(1e2)
"
`;

exports[`invalid(18): 'BigInt(1e2)' > Error 1/1 1`] = `
"
> 1 | BigInt(1e2)
    | ^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`100n\`.
  1 | 100n
"
`;

exports[`invalid(19): 'BigInt(/* comment */1)' > Code 1`] = `
"
  1 | BigInt(/* comment */1)
"
`;

exports[`invalid(19): 'BigInt(/* comment */1)' > Error 1/1 1`] = `
"
> 1 | BigInt(/* comment */1)
    | ^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`1n\`.
  1 | 1n
"
`;

exports[`invalid(20): 'BigInt(999999999999999999999999999999…' > Code 1`] = `
"
  1 | BigInt(9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999)
"
`;

exports[`invalid(20): 'BigInt(999999999999999999999999999999…' > Error 1/1 1`] = `
"
> 1 | BigInt(9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with a bigint literal.
  1 | 10000000000000000159028911097599180468360808563945281389781327557747838772170381060813469985856815104n
"
`;

exports[`invalid(21): 'BigInt("-1")' > Code 1`] = `
"
  1 | BigInt("-1")
"
`;

exports[`invalid(21): 'BigInt("-1")' > Error 1/1 1`] = `
"
> 1 | BigInt("-1")
    | ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(21): 'BigInt("-1")' > Output 1`] = `
"
  1 | (-1n)
"
`;

exports[`invalid(22): 'BigInt("+1")' > Code 1`] = `
"
  1 | BigInt("+1")
"
`;

exports[`invalid(22): 'BigInt("+1")' > Error 1/1 1`] = `
"
> 1 | BigInt("+1")
    | ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`1n\`.
  1 | 1n
"
`;

exports[`invalid(23): 'BigInt(-1)' > Code 1`] = `
"
  1 | BigInt(-1)
"
`;

exports[`invalid(23): 'BigInt(-1)' > Error 1/1 1`] = `
"
> 1 | BigInt(-1)
    | ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(23): 'BigInt(-1)' > Output 1`] = `
"
  1 | (-1n)
"
`;

exports[`invalid(24): 'BigInt(+1)' > Code 1`] = `
"
  1 | BigInt(+1)
"
`;

exports[`invalid(24): 'BigInt(+1)' > Error 1/1 1`] = `
"
> 1 | BigInt(+1)
    | ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`1n\`.
  1 | 1n
"
`;

exports[`invalid(25): '-BigInt(-1)' > Code 1`] = `
"
  1 | -BigInt(-1)
"
`;

exports[`invalid(25): '-BigInt(-1)' > Error 1/1 1`] = `
"
> 1 | -BigInt(-1)
    |  ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(25): '-BigInt(-1)' > Output 1`] = `
"
  1 | -(-1n)
"
`;

exports[`invalid(26): '-BigInt("-1")' > Code 1`] = `
"
  1 | -BigInt("-1")
"
`;

exports[`invalid(26): '-BigInt("-1")' > Error 1/1 1`] = `
"
> 1 | -BigInt("-1")
    |  ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(26): '-BigInt("-1")' > Output 1`] = `
"
  1 | -(-1n)
"
`;

exports[`invalid(27): '-BigInt(1)' > Code 1`] = `
"
  1 | -BigInt(1)
"
`;

exports[`invalid(27): '-BigInt(1)' > Error 1/1 1`] = `
"
> 1 | -BigInt(1)
    |  ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(27): '-BigInt(1)' > Output 1`] = `
"
  1 | -1n
"
`;

exports[`invalid(28): '-BigInt("1")' > Code 1`] = `
"
  1 | -BigInt("1")
"
`;

exports[`invalid(28): '-BigInt("1")' > Error 1/1 1`] = `
"
> 1 | -BigInt("1")
    |  ^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(28): '-BigInt("1")' > Output 1`] = `
"
  1 | -1n
"
`;

exports[`invalid(29): 'BigInt(" +1 ")' > Code 1`] = `
"
  1 | BigInt(" +1 ")
"
`;

exports[`invalid(29): 'BigInt(" +1 ")' > Error 1/1 1`] = `
"
> 1 | BigInt(" +1 ")
    | ^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`1n\`.
  1 | 1n
"
`;

exports[`invalid(30): 'BigInt(" -1 ")' > Code 1`] = `
"
  1 | BigInt(" -1 ")
"
`;

exports[`invalid(30): 'BigInt(" -1 ")' > Error 1/1 1`] = `
"
> 1 | BigInt(" -1 ")
    | ^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(30): 'BigInt(" -1 ")' > Output 1`] = `
"
  1 | (-1n)
"
`;

exports[`invalid(31): '\\n\\t\\tfoo\\n\\t\\tBigInt("-1")\\n\\t\\t' > Code 1`] = `
"
  1 |
  2 | 		foo
  3 | 		BigInt("-1")
  4 | 		
"
`;

exports[`invalid(31): '\\n\\t\\tfoo\\n\\t\\tBigInt("-1")\\n\\t\\t' > Error 1/1 1`] = `
"
  1 |
  2 | 		foo
> 3 | 		BigInt("-1")
    | 		^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
  4 | 		
"
`;

exports[`invalid(31): '\\n\\t\\tfoo\\n\\t\\tBigInt("-1")\\n\\t\\t' > Output 1`] = `
"
  1 |
  2 | 		foo
  3 | 		;(-1n)
  4 | 		
"
`;

exports[`invalid(32): '-BigInt("+1")' > Code 1`] = `
"
  1 | -BigInt("+1")
"
`;

exports[`invalid(32): '-BigInt("+1")' > Error 1/1 1`] = `
"
> 1 | -BigInt("+1")
    |  ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`1n\`.
  1 | -1n
"
`;

exports[`invalid(33): '-BigInt(/* comment */-1)' > Code 1`] = `
"
  1 | -BigInt(/* comment */-1)
"
`;

exports[`invalid(33): '-BigInt(/* comment */-1)' > Error 1/1 1`] = `
"
> 1 | -BigInt(/* comment */-1)
    |  ^^^^^^^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`-1n\`.
  1 | -(-1n)
"
`;

exports[`invalid(34): '-(BigInt(-1))' > Code 1`] = `
"
  1 | -(BigInt(-1))
"
`;

exports[`invalid(34): '-(BigInt(-1))' > Error 1/1 1`] = `
"
> 1 | -(BigInt(-1))
    |   ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(34): '-(BigInt(-1))' > Output 1`] = `
"
  1 | -(-1n)
"
`;

exports[`invalid(35): '2n - BigInt("-1")' > Code 1`] = `
"
  1 | 2n - BigInt("-1")
"
`;

exports[`invalid(35): '2n - BigInt("-1")' > Error 1/1 1`] = `
"
> 1 | 2n - BigInt("-1")
    |      ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(35): '2n - BigInt("-1")' > Output 1`] = `
"
  1 | 2n - (-1n)
"
`;

exports[`invalid(36): '2n -BigInt("-1")' > Code 1`] = `
"
  1 | 2n -BigInt("-1")
"
`;

exports[`invalid(36): '2n -BigInt("-1")' > Error 1/1 1`] = `
"
> 1 | 2n -BigInt("-1")
    |     ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(36): '2n -BigInt("-1")' > Output 1`] = `
"
  1 | 2n -(-1n)
"
`;

exports[`invalid(37): 'BigInt(-1).toString()' > Code 1`] = `
"
  1 | BigInt(-1).toString()
"
`;

exports[`invalid(37): 'BigInt(-1).toString()' > Error 1/1 1`] = `
"
> 1 | BigInt(-1).toString()
    | ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(37): 'BigInt(-1).toString()' > Output 1`] = `
"
  1 | (-1n).toString()
"
`;

exports[`invalid(38): 'functionCall(-BigInt(1))' > Code 1`] = `
"
  1 | functionCall(-BigInt(1))
"
`;

exports[`invalid(38): 'functionCall(-BigInt(1))' > Error 1/1 1`] = `
"
> 1 | functionCall(-BigInt(1))
    |               ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(38): 'functionCall(-BigInt(1))' > Output 1`] = `
"
  1 | functionCall(-1n)
"
`;

exports[`invalid(39): 'obj[BigInt(1)]' > Code 1`] = `
"
  1 | obj[BigInt(1)]
"
`;

exports[`invalid(39): 'obj[BigInt(1)]' > Error 1/1 1`] = `
"
> 1 | obj[BigInt(1)]
    |     ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(39): 'obj[BigInt(1)]' > Output 1`] = `
"
  1 | obj[1n]
"
`;

exports[`invalid(40): 'arr[BigInt(0)]' > Code 1`] = `
"
  1 | arr[BigInt(0)]
"
`;

exports[`invalid(40): 'arr[BigInt(0)]' > Error 1/1 1`] = `
"
> 1 | arr[BigInt(0)]
    |     ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(40): 'arr[BigInt(0)]' > Output 1`] = `
"
  1 | arr[0n]
"
`;

exports[`invalid(41): 'void BigInt(1)' > Code 1`] = `
"
  1 | void BigInt(1)
"
`;

exports[`invalid(41): 'void BigInt(1)' > Error 1/1 1`] = `
"
> 1 | void BigInt(1)
    |      ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(41): 'void BigInt(1)' > Output 1`] = `
"
  1 | void 1n
"
`;

exports[`invalid(42): 'typeof BigInt(1)' > Code 1`] = `
"
  1 | typeof BigInt(1)
"
`;

exports[`invalid(42): 'typeof BigInt(1)' > Error 1/1 1`] = `
"
> 1 | typeof BigInt(1)
    |        ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(42): 'typeof BigInt(1)' > Output 1`] = `
"
  1 | typeof 1n
"
`;

exports[`invalid(43): 'BigInt(1) + BigInt(2)' > Code 1`] = `
"
  1 | BigInt(1) + BigInt(2)
"
`;

exports[`invalid(43): 'BigInt(1) + BigInt(2)' > Error 1/2 1`] = `
"
> 1 | BigInt(1) + BigInt(2)
    | ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(43): 'BigInt(1) + BigInt(2)' > Error 2/2 1`] = `
"
> 1 | BigInt(1) + BigInt(2)
    |             ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(43): 'BigInt(1) + BigInt(2)' > Output 1`] = `
"
  1 | 1n + 2n
"
`;

exports[`invalid(44): 'BigInt(1) ** 2n' > Code 1`] = `
"
  1 | BigInt(1) ** 2n
"
`;

exports[`invalid(44): 'BigInt(1) ** 2n' > Error 1/1 1`] = `
"
> 1 | BigInt(1) ** 2n
    | ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(44): 'BigInt(1) ** 2n' > Output 1`] = `
"
  1 | 1n ** 2n
"
`;

exports[`invalid(45): 'condition ? BigInt(1) : BigInt(2)' > Code 1`] = `
"
  1 | condition ? BigInt(1) : BigInt(2)
"
`;

exports[`invalid(45): 'condition ? BigInt(1) : BigInt(2)' > Error 1/2 1`] = `
"
> 1 | condition ? BigInt(1) : BigInt(2)
    |             ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(45): 'condition ? BigInt(1) : BigInt(2)' > Error 2/2 1`] = `
"
> 1 | condition ? BigInt(1) : BigInt(2)
    |                         ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(45): 'condition ? BigInt(1) : BigInt(2)' > Output 1`] = `
"
  1 | condition ? 1n : 2n
"
`;

exports[`invalid(46): '+BigInt(1)' > Code 1`] = `
"
  1 | +BigInt(1)
"
`;

exports[`invalid(46): '+BigInt(1)' > Error 1/1 1`] = `
"
> 1 | +BigInt(1)
    |  ^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(46): '+BigInt(1)' > Output 1`] = `
"
  1 | +1n
"
`;

exports[`invalid(47): '+BigInt(-1)' > Code 1`] = `
"
  1 | +BigInt(-1)
"
`;

exports[`invalid(47): '+BigInt(-1)' > Error 1/1 1`] = `
"
> 1 | +BigInt(-1)
    |  ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(47): '+BigInt(-1)' > Output 1`] = `
"
  1 | +(-1n)
"
`;

exports[`invalid(48): '+BigInt("1")' > Code 1`] = `
"
  1 | +BigInt("1")
"
`;

exports[`invalid(48): '+BigInt("1")' > Error 1/1 1`] = `
"
> 1 | +BigInt("1")
    |  ^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(48): '+BigInt("1")' > Output 1`] = `
"
  1 | +1n
"
`;

exports[`invalid(49): 'BigInt(+0)' > Code 1`] = `
"
  1 | BigInt(+0)
"
`;

exports[`invalid(49): 'BigInt(+0)' > Error 1/1 1`] = `
"
> 1 | BigInt(+0)
    | ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`0n\`.
  1 | 0n
"
`;

exports[`invalid(50): 'BigInt(-0)' > Code 1`] = `
"
  1 | BigInt(-0)
"
`;

exports[`invalid(50): 'BigInt(-0)' > Error 1/1 1`] = `
"
> 1 | BigInt(-0)
    | ^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(50): 'BigInt(-0)' > Output 1`] = `
"
  1 | 0n
"
`;

exports[`invalid(51): 'BigInt("+0")' > Code 1`] = `
"
  1 | BigInt("+0")
"
`;

exports[`invalid(51): 'BigInt("+0")' > Error 1/1 1`] = `
"
> 1 | BigInt("+0")
    | ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`0n\`.
  1 | 0n
"
`;

exports[`invalid(52): '-BigInt("-0")' > Code 1`] = `
"
  1 | -BigInt("-0")
"
`;

exports[`invalid(52): '-BigInt("-0")' > Error 1/1 1`] = `
"
> 1 | -BigInt("-0")
    |  ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(52): '-BigInt("-0")' > Output 1`] = `
"
  1 | -0n
"
`;

exports[`invalid(53): '1n - (( BigInt("-1") ))' > Code 1`] = `
"
  1 | 1n - (( BigInt("-1") ))
"
`;

exports[`invalid(53): '1n - (( BigInt("-1") ))' > Error 1/1 1`] = `
"
> 1 | 1n - (( BigInt("-1") ))
    |         ^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.
"
`;

exports[`invalid(53): '1n - (( BigInt("-1") ))' > Output 1`] = `
"
  1 | 1n - (( -1n ))
"
`;

exports[`invalid(54): 'BigInt(-(+(-10)))' > Code 1`] = `
"
  1 | BigInt(-(+(-10)))
"
`;

exports[`invalid(54): 'BigInt(-(+(-10)))' > Error 1/1 1`] = `
"
> 1 | BigInt(-(+(-10)))
    | ^^^^^^^^^^^^^^^^^ Prefer using bigint literal over \`BigInt(…)\`.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`10n\`.
  1 | 10n
"
`;
