// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'new Response(JSON.stringify(data))' > Code 1`] = `
"
  1 | new Response(JSON.stringify(data))
"
`;

exports[`invalid(0): 'new Response(JSON.stringify(data))' > Error 1/1 1`] = `
"
> 1 | new Response(JSON.stringify(data))
    |              ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(0): 'new Response(JSON.stringify(data))' > Output 1`] = `
"
  1 | Response.json(data)
"
`;

exports[`invalid(1): 'new Response(JSON.stringify(data), ex…' > Code 1`] = `
"
  1 | new Response(JSON.stringify(data), extraArgument)
"
`;

exports[`invalid(1): 'new Response(JSON.stringify(data), ex…' > Error 1/1 1`] = `
"
> 1 | new Response(JSON.stringify(data), extraArgument)
    |              ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(1): 'new Response(JSON.stringify(data), ex…' > Output 1`] = `
"
  1 | Response.json(data, extraArgument)
"
`;

exports[`invalid(2): 'new Response( (( JSON.stringify( (( 0…' > Code 1`] = `
"
  1 | new Response( (( JSON.stringify( (( 0, data )), ) )), )
"
`;

exports[`invalid(2): 'new Response( (( JSON.stringify( (( 0…' > Error 1/1 1`] = `
"
> 1 | new Response( (( JSON.stringify( (( 0, data )), ) )), )
    |                  ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(2): 'new Response( (( JSON.stringify( (( 0…' > Output 1`] = `
"
  1 | Response.json( (( 0, data )), )
"
`;

exports[`invalid(3): 'function foo() {\\n\\treturn new // com…' > Code 1`] = `
"
  1 | function foo() {
  2 | 	return new // comment
  3 | 		Response(JSON.stringify(data))
  4 | }
"
`;

exports[`invalid(3): 'function foo() {\\n\\treturn new // com…' > Error 1/1 1`] = `
"
  1 | function foo() {
  2 | 	return new // comment
> 3 | 		Response(JSON.stringify(data))
    | 		         ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
  4 | }
"
`;

exports[`invalid(3): 'function foo() {\\n\\treturn new // com…' > Output 1`] = `
"
  1 | function foo() {
  2 | 	return ( // comment
  3 | 		Response.json(data))
  4 | }
"
`;

exports[`invalid(4): 'new Response(JSON.stringify(data), {s…' > Code 1`] = `
"
  1 | new Response(JSON.stringify(data), {status: 200})
"
`;

exports[`invalid(4): 'new Response(JSON.stringify(data), {s…' > Error 1/1 1`] = `
"
> 1 | new Response(JSON.stringify(data), {status: 200})
    |              ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(4): 'new Response(JSON.stringify(data), {s…' > Output 1`] = `
"
  1 | Response.json(data, {status: 200})
"
`;

exports[`invalid(5): 'foo\\nnew (( Response ))(JSON.stringif…' > Code 1`] = `
"
  1 | foo
  2 | new (( Response ))(JSON.stringify(data))
"
`;

exports[`invalid(5): 'foo\\nnew (( Response ))(JSON.stringif…' > Error 1/1 1`] = `
"
  1 | foo
> 2 | new (( Response ))(JSON.stringify(data))
    |                    ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(5): 'foo\\nnew (( Response ))(JSON.stringif…' > Output 1`] = `
"
  1 | foo
  2 | ;(( Response.json ))(data)
"
`;

exports[`invalid(6): 'foo;\\nnew (( Response ))(JSON.stringi…' > Code 1`] = `
"
  1 | foo;
  2 | new (( Response ))(JSON.stringify(data))
"
`;

exports[`invalid(6): 'foo;\\nnew (( Response ))(JSON.stringi…' > Error 1/1 1`] = `
"
  1 | foo;
> 2 | new (( Response ))(JSON.stringify(data))
    |                    ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(6): 'foo;\\nnew (( Response ))(JSON.stringi…' > Output 1`] = `
"
  1 | foo;
  2 | (( Response.json ))(data)
"
`;

exports[`invalid(7): 'foo;\\n(( new (( Response ))(JSON.stri…' > Code 1`] = `
"
  1 | foo;
  2 | (( new (( Response ))(JSON.stringify(data)) ))
"
`;

exports[`invalid(7): 'foo;\\n(( new (( Response ))(JSON.stri…' > Error 1/1 1`] = `
"
  1 | foo;
> 2 | (( new (( Response ))(JSON.stringify(data)) ))
    |                       ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(7): 'foo;\\n(( new (( Response ))(JSON.stri…' > Output 1`] = `
"
  1 | foo;
  2 | (( (( Response.json ))(data) ))
"
`;

exports[`invalid(8): 'foo\\n(( new (( Response ))(JSON.strin…' > Code 1`] = `
"
  1 | foo
  2 | (( new (( Response ))(JSON.stringify(data)) ))
"
`;

exports[`invalid(8): 'foo\\n(( new (( Response ))(JSON.strin…' > Error 1/1 1`] = `
"
  1 | foo
> 2 | (( new (( Response ))(JSON.stringify(data)) ))
    |                       ^^^^^^^^^^^^^^ Prefer using \`Response.json(…)\` over \`JSON.stringify()\`.
"
`;

exports[`invalid(8): 'foo\\n(( new (( Response ))(JSON.strin…' > Output 1`] = `
"
  1 | foo
  2 | (( (( Response.json ))(data) ))
"
`;
