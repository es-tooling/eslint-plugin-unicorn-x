// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'import "foo" with {}' > Code 1`] = `
"
  1 | import "foo" with {}
"
`;

exports[`invalid(0): 'import "foo" with {}' > Error 1/1 1`] = `
"
> 1 | import "foo" with {}
    |                   ^^ import statement with empty attribute list is not allowed.
"
`;

exports[`invalid(0): 'import "foo" with {}' > Output 1`] = `
"
  1 | import "foo"  
"
`;

exports[`invalid(0): 'import("foo", {})' > Code 1`] = `
"
  1 | import("foo", {})
"
`;

exports[`invalid(0): 'import("foo", {})' > Error 1/1 1`] = `
"
> 1 | import("foo", {})
    |               ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(0): 'import("foo", {})' > Output 1`] = `
"
  1 | import("foo" )
"
`;

exports[`invalid(1): 'import foo from "foo" with {}' > Code 1`] = `
"
  1 | import foo from "foo" with {}
"
`;

exports[`invalid(1): 'import foo from "foo" with {}' > Error 1/1 1`] = `
"
> 1 | import foo from "foo" with {}
    |                            ^^ import statement with empty attribute list is not allowed.
"
`;

exports[`invalid(1): 'import foo from "foo" with {}' > Output 1`] = `
"
  1 | import foo from "foo"  
"
`;

exports[`invalid(1): 'import("foo", (( {} )))' > Code 1`] = `
"
  1 | import("foo", (( {} )))
"
`;

exports[`invalid(1): 'import("foo", (( {} )))' > Error 1/1 1`] = `
"
> 1 | import("foo", (( {} )))
    |                  ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(1): 'import("foo", (( {} )))' > Output 1`] = `
"
  1 | import("foo"   )
"
`;

exports[`invalid(2): 'export {foo} from "foo" with {}' > Code 1`] = `
"
  1 | export {foo} from "foo" with {}
"
`;

exports[`invalid(2): 'export {foo} from "foo" with {}' > Error 1/1 1`] = `
"
> 1 | export {foo} from "foo" with {}
    |                              ^^ export statement with empty attribute list is not allowed.
"
`;

exports[`invalid(2): 'export {foo} from "foo" with {}' > Output 1`] = `
"
  1 | export {foo} from "foo"  
"
`;

exports[`invalid(2): 'import("foo", {},)' > Code 1`] = `
"
  1 | import("foo", {},)
"
`;

exports[`invalid(2): 'import("foo", {},)' > Error 1/1 1`] = `
"
> 1 | import("foo", {},)
    |               ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(2): 'import("foo", {},)' > Output 1`] = `
"
  1 | import("foo" ,)
"
`;

exports[`invalid(3): 'export * from "foo" with {}' > Code 1`] = `
"
  1 | export * from "foo" with {}
"
`;

exports[`invalid(3): 'export * from "foo" with {}' > Error 1/1 1`] = `
"
> 1 | export * from "foo" with {}
    |                          ^^ export statement with empty attribute list is not allowed.
"
`;

exports[`invalid(3): 'export * from "foo" with {}' > Output 1`] = `
"
  1 | export * from "foo"  
"
`;

exports[`invalid(3): 'import("foo", {with:{},},)' > Code 1`] = `
"
  1 | import("foo", {with:{},},)
"
`;

exports[`invalid(3): 'import("foo", {with:{},},)' > Error 1/1 1`] = `
"
> 1 | import("foo", {with:{},},)
    |                     ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(3): 'import("foo", {with:{},},)' > Output 1`] = `
"
  1 | import("foo" ,)
"
`;

exports[`invalid(4): 'export * from "foo"with{}' > Code 1`] = `
"
  1 | export * from "foo"with{}
"
`;

exports[`invalid(4): 'export * from "foo"with{}' > Error 1/1 1`] = `
"
> 1 | export * from "foo"with{}
    |                        ^^ export statement with empty attribute list is not allowed.
"
`;

exports[`invalid(4): 'export * from "foo"with{}' > Output 1`] = `
"
  1 | export * from "foo"
"
`;

exports[`invalid(4): 'import("foo", {with:{}, unknown:"unkn…' > Code 1`] = `
"
  1 | import("foo", {with:{}, unknown:"unknown"},)
"
`;

exports[`invalid(4): 'import("foo", {with:{}, unknown:"unkn…' > Error 1/1 1`] = `
"
> 1 | import("foo", {with:{}, unknown:"unknown"},)
    |                     ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(4): 'import("foo", {with:{}, unknown:"unkn…' > Output 1`] = `
"
  1 | import("foo", { unknown:"unknown"},)
"
`;

exports[`invalid(5): 'export * from "foo"/* comment 1 */wit…' > Code 1`] = `
"
  1 | export * from "foo"/* comment 1 */with/* comment 2 */{/* comment 3 */}/* comment 4 */
"
`;

exports[`invalid(5): 'export * from "foo"/* comment 1 */wit…' > Error 1/1 1`] = `
"
> 1 | export * from "foo"/* comment 1 */with/* comment 2 */{/* comment 3 */}/* comment 4 */
    |                                                      ^^^^^^^^^^^^^^^^^ export statement with empty attribute list is not allowed.
"
`;

exports[`invalid(5): 'export * from "foo"/* comment 1 */wit…' > Output 1`] = `
"
  1 | export * from "foo"/* comment 1 *//* comment 2 *//* comment 3 *//* comment 4 */
"
`;

exports[`invalid(5): 'import("foo", {"with":{}, unknown:"un…' > Code 1`] = `
"
  1 | import("foo", {"with":{}, unknown:"unknown"},)
"
`;

exports[`invalid(5): 'import("foo", {"with":{}, unknown:"un…' > Error 1/1 1`] = `
"
> 1 | import("foo", {"with":{}, unknown:"unknown"},)
    |                       ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(5): 'import("foo", {"with":{}, unknown:"un…' > Output 1`] = `
"
  1 | import("foo", { unknown:"unknown"},)
"
`;

exports[`invalid(6): 'import("foo", {unknown:"unknown", wit…' > Code 1`] = `
"
  1 | import("foo", {unknown:"unknown", with:{}, },)
"
`;

exports[`invalid(6): 'import("foo", {unknown:"unknown", wit…' > Error 1/1 1`] = `
"
> 1 | import("foo", {unknown:"unknown", with:{}, },)
    |                                        ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(6): 'import("foo", {unknown:"unknown", wit…' > Output 1`] = `
"
  1 | import("foo", {unknown:"unknown",  },)
"
`;

exports[`invalid(7): 'import("foo", {unknown:"unknown", wit…' > Code 1`] = `
"
  1 | import("foo", {unknown:"unknown", with:{} },)
"
`;

exports[`invalid(7): 'import("foo", {unknown:"unknown", wit…' > Error 1/1 1`] = `
"
> 1 | import("foo", {unknown:"unknown", with:{} },)
    |                                        ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(7): 'import("foo", {unknown:"unknown", wit…' > Output 1`] = `
"
  1 | import("foo", {unknown:"unknown"  },)
"
`;

exports[`invalid(8): 'import("foo", {unknown:"unknown", wit…' > Code 1`] = `
"
  1 | import("foo", {unknown:"unknown", with:{}, unknown2:"unknown2", },)
"
`;

exports[`invalid(8): 'import("foo", {unknown:"unknown", wit…' > Error 1/1 1`] = `
"
> 1 | import("foo", {unknown:"unknown", with:{}, unknown2:"unknown2", },)
    |                                        ^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(8): 'import("foo", {unknown:"unknown", wit…' > Output 1`] = `
"
  1 | import("foo", {unknown:"unknown",  unknown2:"unknown2", },)
"
`;

exports[`invalid(9): 'import("foo"/* comment 1 */, /* comme…' > Code 1`] = `
"
  1 | import("foo"/* comment 1 */, /* comment 2 */{/* comment 3 */}/* comment 4 */,/* comment 5 */)
"
`;

exports[`invalid(9): 'import("foo"/* comment 1 */, /* comme…' > Error 1/1 1`] = `
"
> 1 | import("foo"/* comment 1 */, /* comment 2 */{/* comment 3 */}/* comment 4 */,/* comment 5 */)
    |                                             ^^^^^^^^^^^^^^^^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(9): 'import("foo"/* comment 1 */, /* comme…' > Output 1`] = `
"
  1 | import("foo"/* comment 1 */ /* comment 2 *//* comment 3 *//* comment 4 */,/* comment 5 */)
"
`;

exports[`invalid(10): 'import("foo", {/* comment 1 */"with"/…' > Code 1`] = `
"
  1 | import("foo", {/* comment 1 */"with"/* comment 2 */:/* comment 3 */{/* comment 4 */}, }/* comment 5 */,)
"
`;

exports[`invalid(10): 'import("foo", {/* comment 1 */"with"/…' > Error 1/1 1`] = `
"
> 1 | import("foo", {/* comment 1 */"with"/* comment 2 */:/* comment 3 */{/* comment 4 */}, }/* comment 5 */,)
    |                                                                    ^^^^^^^^^^^^^^^^^ import expression with empty attribute list is not allowed.
"
`;

exports[`invalid(10): 'import("foo", {/* comment 1 */"with"/…' > Output 1`] = `
"
  1 | import("foo" /* comment 1 *//* comment 2 *//* comment 3 *//* comment 4 */ /* comment 5 */,)
"
`;
