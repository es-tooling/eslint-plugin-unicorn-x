// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'const array = [1, 2];\\narray.push(3, …' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push(3, 4);
"
`;

exports[`invalid(0): 'const array = [1, 2];\\narray.push(3, …' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(0): 'const array = [1, 2];\\narray.push(3, …' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4];
"
`;

exports[`invalid(0): 'const cellOutputMappers = new Map<Out…' > Code 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>();
  2 | cellOutputMappers.set('display_data', translateDisplayDataOutput);
"
`;

exports[`invalid(0): 'const cellOutputMappers = new Map<Out…' > Error 1/1 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>();
> 2 | cellOutputMappers.set('display_data', translateDisplayDataOutput);
    | ^^^^^^^^^^^^^^^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(0): 'const cellOutputMappers = new Map<Out…' > Output 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>([['display_data', translateDisplayDataOutput]]);
"
`;

exports[`invalid(0): 'const map = new Map([["foo", 1]]);\\nm…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 | map.set("bar", 2);
"
`;

exports[`invalid(0): 'const map = new Map([["foo", 1]]);\\nm…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(0): 'const map = new Map([["foo", 1]]);\\nm…' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], ["bar", 2]]);
"
`;

exports[`invalid(0): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, bar);
"
`;

exports[`invalid(0): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, bar);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(0): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar};
"
`;

exports[`invalid(0): 'const object = {foo: 1};\\nobject.bar …' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object.bar = 2;
"
`;

exports[`invalid(0): 'const object = {foo: 1};\\nobject.bar …' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object.bar = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(0): 'const object = {foo: 1};\\nobject.bar …' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,};
"
`;

exports[`invalid(0): 'const set = new Set([1, 2]);\\nset.add…' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 | set.add(3);
"
`;

exports[`invalid(0): 'const set = new Set([1, 2]);\\nset.add…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(0): 'const set = new Set([1, 2]);\\nset.add…' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 3]);
"
`;

exports[`invalid(1): 'const cellOutputMappers = new Map<Out…' > Code 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>([]);
  2 | cellOutputMappers.set('display_data', translateDisplayDataOutput);
"
`;

exports[`invalid(1): 'const cellOutputMappers = new Map<Out…' > Error 1/1 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>([]);
> 2 | cellOutputMappers.set('display_data', translateDisplayDataOutput);
    | ^^^^^^^^^^^^^^^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(1): 'const cellOutputMappers = new Map<Out…' > Output 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>([ ['display_data', translateDisplayDataOutput]]);
"
`;

exports[`invalid(1): 'let array;\\narray = [1, 2];\\narray.pu…' > Code 1`] = `
"
  1 | let array;
  2 | array = [1, 2];
  3 | array.push(3, 4);
"
`;

exports[`invalid(1): 'let array;\\narray = [1, 2];\\narray.pu…' > Error 1/1 1`] = `
"
  1 | let array;
  2 | array = [1, 2];
> 3 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(1): 'let array;\\narray = [1, 2];\\narray.pu…' > Output 1`] = `
"
  1 | let array;
  2 | array = [1, 2, 3, 4];
"
`;

exports[`invalid(1): 'let map;\\nmap = new Map([["foo", 1]])…' > Code 1`] = `
"
  1 | let map;
  2 | map = new Map([["foo", 1]]);
  3 | map.set("bar", 2);
"
`;

exports[`invalid(1): 'let map;\\nmap = new Map([["foo", 1]])…' > Error 1/1 1`] = `
"
  1 | let map;
  2 | map = new Map([["foo", 1]]);
> 3 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(1): 'let map;\\nmap = new Map([["foo", 1]])…' > Output 1`] = `
"
  1 | let map;
  2 | map = new Map([["foo", 1], ["bar", 2]]);
"
`;

exports[`invalid(1): 'let object;\\nobject = {foo: 1};\\nObje…' > Code 1`] = `
"
  1 | let object;
  2 | object = {foo: 1};
  3 | Object.assign(object, bar);
"
`;

exports[`invalid(1): 'let object;\\nobject = {foo: 1};\\nObje…' > Error 1/1 1`] = `
"
  1 | let object;
  2 | object = {foo: 1};
> 3 | Object.assign(object, bar);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(1): 'let object;\\nobject = {foo: 1};\\nObje…' > Output 1`] = `
"
  1 | let object;
  2 | object = {foo: 1, ...bar};
"
`;

exports[`invalid(1): 'let object;\\nobject = {foo: 1};\\nobje…' > Code 1`] = `
"
  1 | let object;
  2 | object = {foo: 1};
  3 | object.bar = 2;
"
`;

exports[`invalid(1): 'let object;\\nobject = {foo: 1};\\nobje…' > Error 1/1 1`] = `
"
  1 | let object;
  2 | object = {foo: 1};
> 3 | object.bar = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(1): 'let object;\\nobject = {foo: 1};\\nobje…' > Output 1`] = `
"
  1 | let object;
  2 | object = {foo: 1, bar: 2,};
"
`;

exports[`invalid(1): 'let set;\\nset = new Set([1, 2]);\\nset…' > Code 1`] = `
"
  1 | let set;
  2 | set = new Set([1, 2]);
  3 | set.add(3);
"
`;

exports[`invalid(1): 'let set;\\nset = new Set([1, 2]);\\nset…' > Error 1/1 1`] = `
"
  1 | let set;
  2 | set = new Set([1, 2]);
> 3 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(1): 'let set;\\nset = new Set([1, 2]);\\nset…' > Output 1`] = `
"
  1 | let set;
  2 | set = new Set([1, 2, 3]);
"
`;

exports[`invalid(2): 'const array = [3, 4];\\narray.unshift(…' > Code 1`] = `
"
  1 | const array = [3, 4];
  2 | array.unshift(1, 2);
"
`;

exports[`invalid(2): 'const array = [3, 4];\\narray.unshift(…' > Error 1/1 1`] = `
"
  1 | const array = [3, 4];
> 2 | array.unshift(1, 2);
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(2): 'const array = [3, 4];\\narray.unshift(…' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4];
"
`;

exports[`invalid(2): 'const cellOutputMappers = new Map<Out…' > Code 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>;
  2 | cellOutputMappers.set('display_data', translateDisplayDataOutput);
"
`;

exports[`invalid(2): 'const cellOutputMappers = new Map<Out…' > Error 1/1 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>;
> 2 | cellOutputMappers.set('display_data', translateDisplayDataOutput);
    | ^^^^^^^^^^^^^^^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(2): 'const cellOutputMappers = new Map<Out…' > Output 1`] = `
"
  1 | const cellOutputMappers = new Map<OutputType, (output: any) => NotebookCellOutput>([['display_data', translateDisplayDataOutput]]);
"
`;

exports[`invalid(2): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, {bar: 2});
"
`;

exports[`invalid(2): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, {bar: 2});
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(2): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2};
"
`;

exports[`invalid(2): 'const object = {foo: 1};\\nobject[bar]…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object[bar] = 2;
"
`;

exports[`invalid(2): 'const object = {foo: 1};\\nobject[bar]…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object[bar] = 2;
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(2): 'const object = {foo: 1};\\nobject[bar]…' > Output 1`] = `
"
  1 | const object = {foo: 1, [bar]: 2,};
"
`;

exports[`invalid(2): 'const weakMap = new WeakMap([[foo, 1]…' > Code 1`] = `
"
  1 | const weakMap = new WeakMap([[foo, 1]]);
  2 | weakMap.set(bar, 2);
"
`;

exports[`invalid(2): 'const weakMap = new WeakMap([[foo, 1]…' > Error 1/1 1`] = `
"
  1 | const weakMap = new WeakMap([[foo, 1]]);
> 2 | weakMap.set(bar, 2);
    | ^^^^^^^^^^^ Immediate mutation on \`WeakMap\` is not allowed.
"
`;

exports[`invalid(2): 'const weakMap = new WeakMap([[foo, 1]…' > Output 1`] = `
"
  1 | const weakMap = new WeakMap([[foo, 1], [bar, 2]]);
"
`;

exports[`invalid(2): 'const weakSet = new WeakSet([a, b]);\\…' > Code 1`] = `
"
  1 | const weakSet = new WeakSet([a, b]);
  2 | weakSet.add(c);
"
`;

exports[`invalid(2): 'const weakSet = new WeakSet([a, b]);\\…' > Error 1/1 1`] = `
"
  1 | const weakSet = new WeakSet([a, b]);
> 2 | weakSet.add(c);
    | ^^^^^^^^^^^ Immediate mutation on \`WeakSet\` is not allowed.
"
`;

exports[`invalid(2): 'const weakSet = new WeakSet([a, b]);\\…' > Output 1`] = `
"
  1 | const weakSet = new WeakSet([a, b, c]);
"
`;

exports[`invalid(3): 'const array = [];\\narray.push(3, 4,);' > Code 1`] = `
"
  1 | const array = [];
  2 | array.push(3, 4,);
"
`;

exports[`invalid(3): 'const array = [];\\narray.push(3, 4,);' > Error 1/1 1`] = `
"
  1 | const array = [];
> 2 | array.push(3, 4,);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(3): 'const array = [];\\narray.push(3, 4,);' > Output 1`] = `
"
  1 | const array = [ 3, 4];
"
`;

exports[`invalid(3): 'const map = new Map([]);\\nmap.set("ba…' > Code 1`] = `
"
  1 | const map = new Map([]);
  2 | map.set("bar", 2);
"
`;

exports[`invalid(3): 'const map = new Map([]);\\nmap.set("ba…' > Error 1/1 1`] = `
"
  1 | const map = new Map([]);
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(3): 'const map = new Map([]);\\nmap.set("ba…' > Output 1`] = `
"
  1 | const map = new Map([ ["bar", 2]]);
"
`;

exports[`invalid(3): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, {bar, baz,});
"
`;

exports[`invalid(3): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, {bar, baz,});
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(3): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar, baz};
"
`;

exports[`invalid(3): 'const object = {foo: 1};\\nobject[(( 0…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object[(( 0, bar ))] = (( baz ));
"
`;

exports[`invalid(3): 'const object = {foo: 1};\\nobject[(( 0…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object[(( 0, bar ))] = (( baz ));
    | ^^^^^^^^^^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(3): 'const object = {foo: 1};\\nobject[(( 0…' > Output 1`] = `
"
  1 | const object = {foo: 1, [(( 0, bar ))]: (( baz )),};
"
`;

exports[`invalid(3): 'const set = new Set([]);\\nset.add(3);' > Code 1`] = `
"
  1 | const set = new Set([]);
  2 | set.add(3);
"
`;

exports[`invalid(3): 'const set = new Set([]);\\nset.add(3);' > Error 1/1 1`] = `
"
  1 | const set = new Set([]);
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(3): 'const set = new Set([]);\\nset.add(3);' > Output 1`] = `
"
  1 | const set = new Set([ 3]);
"
`;

exports[`invalid(4): 'const array = [];\\narray.unshift(1, 2…' > Code 1`] = `
"
  1 | const array = [];
  2 | array.unshift(1, 2,);
"
`;

exports[`invalid(4): 'const array = [];\\narray.unshift(1, 2…' > Error 1/1 1`] = `
"
  1 | const array = [];
> 2 | array.unshift(1, 2,);
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(4): 'const array = [];\\narray.unshift(1, 2…' > Output 1`] = `
"
  1 | const array = [1, 2, ];
"
`;

exports[`invalid(4): 'const map = new Map();\\nmap.set("bar"…' > Code 1`] = `
"
  1 | const map = new Map();
  2 | map.set("bar", 2);
"
`;

exports[`invalid(4): 'const map = new Map();\\nmap.set("bar"…' > Error 1/1 1`] = `
"
  1 | const map = new Map();
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(4): 'const map = new Map();\\nmap.set("bar"…' > Output 1`] = `
"
  1 | const map = new Map([["bar", 2]]);
"
`;

exports[`invalid(4): 'const object = {};\\nobject.bar = 2;' > Code 1`] = `
"
  1 | const object = {};
  2 | object.bar = 2;
"
`;

exports[`invalid(4): 'const object = {};\\nobject.bar = 2;' > Error 1/1 1`] = `
"
  1 | const object = {};
> 2 | object.bar = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(4): 'const object = {};\\nobject.bar = 2;' > Output 1`] = `
"
  1 | const object = { bar: 2,};
"
`;

exports[`invalid(4): 'const object = {foo: 1,};\\nObject.ass…' > Code 1`] = `
"
  1 | const object = {foo: 1,};
  2 | Object.assign(object, {bar, baz,});
"
`;

exports[`invalid(4): 'const object = {foo: 1,};\\nObject.ass…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1,};
> 2 | Object.assign(object, {bar, baz,});
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(4): 'const object = {foo: 1,};\\nObject.ass…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar, baz};
"
`;

exports[`invalid(4): 'const set = new Set();\\nset.add(3);' > Code 1`] = `
"
  1 | const set = new Set();
  2 | set.add(3);
"
`;

exports[`invalid(4): 'const set = new Set();\\nset.add(3);' > Error 1/1 1`] = `
"
  1 | const set = new Set();
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(4): 'const set = new Set();\\nset.add(3);' > Output 1`] = `
"
  1 | const set = new Set([3]);
"
`;

exports[`invalid(5): 'const array = [1, 2,];\\narray.push(3,…' > Code 1`] = `
"
  1 | const array = [1, 2,];
  2 | array.push(3, 4);
"
`;

exports[`invalid(5): 'const array = [1, 2,];\\narray.push(3,…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2,];
> 2 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(5): 'const array = [1, 2,];\\narray.push(3,…' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4];
"
`;

exports[`invalid(5): 'const map = new Map;\\nmap.set("bar", …' > Code 1`] = `
"
  1 | const map = new Map;
  2 | map.set("bar", 2);
"
`;

exports[`invalid(5): 'const map = new Map;\\nmap.set("bar", …' > Error 1/1 1`] = `
"
  1 | const map = new Map;
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(5): 'const map = new Map;\\nmap.set("bar", …' > Output 1`] = `
"
  1 | const map = new Map([["bar", 2]]);
"
`;

exports[`invalid(5): 'const object = {};\\nObject.assign(obj…' > Code 1`] = `
"
  1 | const object = {};
  2 | Object.assign(object, {bar, baz,});
"
`;

exports[`invalid(5): 'const object = {};\\nObject.assign(obj…' > Error 1/1 1`] = `
"
  1 | const object = {};
> 2 | Object.assign(object, {bar, baz,});
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(5): 'const object = {};\\nObject.assign(obj…' > Output 1`] = `
"
  1 | const object = { bar, baz};
"
`;

exports[`invalid(5): 'const object = {foo: 1,};\\nobject.bar…' > Code 1`] = `
"
  1 | const object = {foo: 1,};
  2 | object.bar = 2;
"
`;

exports[`invalid(5): 'const object = {foo: 1,};\\nobject.bar…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1,};
> 2 | object.bar = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(5): 'const object = {foo: 1,};\\nobject.bar…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,};
"
`;

exports[`invalid(5): 'const set = new Set;\\nset.add(3);' > Code 1`] = `
"
  1 | const set = new Set;
  2 | set.add(3);
"
`;

exports[`invalid(5): 'const set = new Set;\\nset.add(3);' > Error 1/1 1`] = `
"
  1 | const set = new Set;
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(5): 'const set = new Set;\\nset.add(3);' > Output 1`] = `
"
  1 | const set = new Set([3]);
"
`;

exports[`invalid(6): 'const array = [3, 4,];\\narray.unshift…' > Code 1`] = `
"
  1 | const array = [3, 4,];
  2 | array.unshift(1, 2);
"
`;

exports[`invalid(6): 'const array = [3, 4,];\\narray.unshift…' > Error 1/1 1`] = `
"
  1 | const array = [3, 4,];
> 2 | array.unshift(1, 2);
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(6): 'const array = [3, 4,];\\narray.unshift…' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4,];
"
`;

exports[`invalid(6): 'const map = (( new Map ));\\nmap.set("…' > Code 1`] = `
"
  1 | const map = (( new Map ));
  2 | map.set("bar", 2);
"
`;

exports[`invalid(6): 'const map = (( new Map ));\\nmap.set("…' > Error 1/1 1`] = `
"
  1 | const map = (( new Map ));
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(6): 'const map = (( new Map ));\\nmap.set("…' > Output 1`] = `
"
  1 | const map = (( new Map([["bar", 2]]) ));
"
`;

exports[`invalid(6): 'const object = {};\\nObject.assign(obj…' > Code 1`] = `
"
  1 | const object = {};
  2 | Object.assign(object, {});
"
`;

exports[`invalid(6): 'const object = {};\\nObject.assign(obj…' > Error 1/1 1`] = `
"
  1 | const object = {};
> 2 | Object.assign(object, {});
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(6): 'const object = {};\\nObject.assign(obj…' > Output 1`] = `
"
  1 | const object = {};
"
`;

exports[`invalid(6): 'const otherVariable = 1,\\n\\tobject = …' > Code 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	object = {foo: 1};
  3 | object.bar = 2;
"
`;

exports[`invalid(6): 'const otherVariable = 1,\\n\\tobject = …' > Error 1/1 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	object = {foo: 1};
> 3 | object.bar = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(6): 'const otherVariable = 1,\\n\\tobject = …' > Output 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	object = {foo: 1, bar: 2,};
"
`;

exports[`invalid(6): 'const set = (( new Set ));\\nset.add(3…' > Code 1`] = `
"
  1 | const set = (( new Set ));
  2 | set.add(3);
"
`;

exports[`invalid(6): 'const set = (( new Set ));\\nset.add(3…' > Error 1/1 1`] = `
"
  1 | const set = (( new Set ));
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(6): 'const set = (( new Set ));\\nset.add(3…' > Output 1`] = `
"
  1 | const set = (( new Set([3]) ));
"
`;

exports[`invalid(7): 'const map = new (( Map ));\\nmap.set("…' > Code 1`] = `
"
  1 | const map = new (( Map ));
  2 | map.set("bar", 2);
"
`;

exports[`invalid(7): 'const map = new (( Map ));\\nmap.set("…' > Error 1/1 1`] = `
"
  1 | const map = new (( Map ));
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(7): 'const map = new (( Map ));\\nmap.set("…' > Output 1`] = `
"
  1 | const map = new (( Map ))([["bar", 2]]);
"
`;

exports[`invalid(7): 'const object = {};\\nObject.assign((( …' > Code 1`] = `
"
  1 | const object = {};
  2 | Object.assign((( object )), (( 0, bar)));
"
`;

exports[`invalid(7): 'const object = {};\\nObject.assign((( …' > Error 1/1 1`] = `
"
  1 | const object = {};
> 2 | Object.assign((( object )), (( 0, bar)));
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(7): 'const object = {};\\nObject.assign((( …' > Output 1`] = `
"
  1 | const object = { ...(( 0, bar))};
"
`;

exports[`invalid(7): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 |  	 	 	 	 	object.bar = 2; 	 	 	 	 	
  3 | foo()
"
`;

exports[`invalid(7): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 |  	 	 	 	 	object.bar = 2; 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | foo()
"
`;

exports[`invalid(7): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,};
  2 | foo()
"
`;

exports[`invalid(7): 'const otherVariable = 1,\\n\\tarray = […' > Code 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	array = [1, 2,];
  3 | array.push(3, 4);
"
`;

exports[`invalid(7): 'const otherVariable = 1,\\n\\tarray = […' > Error 1/1 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	array = [1, 2,];
> 3 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(7): 'const otherVariable = 1,\\n\\tarray = […' > Output 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	array = [1, 2, 3, 4];
"
`;

exports[`invalid(7): 'const set = new (( Set ));\\nset.add(3…' > Code 1`] = `
"
  1 | const set = new (( Set ));
  2 | set.add(3);
"
`;

exports[`invalid(7): 'const set = new (( Set ));\\nset.add(3…' > Error 1/1 1`] = `
"
  1 | const set = new (( Set ));
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(7): 'const set = new (( Set ));\\nset.add(3…' > Output 1`] = `
"
  1 | const set = new (( Set ))([3]);
"
`;

exports[`invalid(8): 'const array = [1, 2];\\narray.push( ((…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push( (( 0, 3 )), (( 0, 4 )) );
"
`;

exports[`invalid(8): 'const array = [1, 2];\\narray.push( ((…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push( (( 0, 3 )), (( 0, 4 )) );
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(8): 'const array = [1, 2];\\narray.push( ((…' > Output 1`] = `
"
  1 | const array = [1, 2,  (( 0, 3 )), (( 0, 4 )) ];
"
`;

exports[`invalid(8): 'const object = {};\\nObject.assign((( …' > Code 1`] = `
"
  1 | const object = {};
  2 | Object.assign((( object )), (( {bar: 2} )));
"
`;

exports[`invalid(8): 'const object = {};\\nObject.assign((( …' > Error 1/1 1`] = `
"
  1 | const object = {};
> 2 | Object.assign((( object )), (( {bar: 2} )));
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(8): 'const object = {};\\nObject.assign((( …' > Output 1`] = `
"
  1 | const object = { bar: 2};
"
`;

exports[`invalid(8): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 |  	 	 	 	 	object.bar = 2; 	 	 	 	 	
"
`;

exports[`invalid(8): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 |  	 	 	 	 	object.bar = 2; 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(8): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,};
"
`;

exports[`invalid(8): 'const otherVariable = 1,\\n\\tmap = new…' > Code 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	map = new Map;
  3 | map.set("bar", 2);
"
`;

exports[`invalid(8): 'const otherVariable = 1,\\n\\tmap = new…' > Error 1/1 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	map = new Map;
> 3 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(8): 'const otherVariable = 1,\\n\\tmap = new…' > Output 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	map = new Map([["bar", 2]]);
"
`;

exports[`invalid(8): 'const otherVariable = 1,\\n\\tset = new…' > Code 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	set = new Set;
  3 | set.add(3);
"
`;

exports[`invalid(8): 'const otherVariable = 1,\\n\\tset = new…' > Error 1/1 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	set = new Set;
> 3 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(8): 'const otherVariable = 1,\\n\\tset = new…' > Output 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	set = new Set([3]);
"
`;

exports[`invalid(9): 'const array = [1, 2];\\n \\t \\t \\t \\t \\…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 |  	 	 	 	 	array.push(3, 4); 	 	 	 	 	
  3 | foo()
"
`;

exports[`invalid(9): 'const array = [1, 2];\\n \\t \\t \\t \\t \\…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 |  	 	 	 	 	array.push(3, 4); 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | foo()
"
`;

exports[`invalid(9): 'const array = [1, 2];\\n \\t \\t \\t \\t \\…' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4];
  2 | foo()
"
`;

exports[`invalid(9): 'const map = new Map([["foo",1]]);\\nma…' > Code 1`] = `
"
  1 | const map = new Map([["foo",1]]);
  2 | map.set( ((0, "bar")), ((0, 2)), );
"
`;

exports[`invalid(9): 'const map = new Map([["foo",1]]);\\nma…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo",1]]);
> 2 | map.set( ((0, "bar")), ((0, 2)), );
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(9): 'const map = new Map([["foo",1]]);\\nma…' > Output 1`] = `
"
  1 | const map = new Map([["foo",1], [ ((0, "bar")), ((0, 2))]]);
"
`;

exports[`invalid(9): 'const object = {foo: 1};\\nobject.bar …' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object.bar = 2; // comment
"
`;

exports[`invalid(9): 'const object = {foo: 1};\\nobject.bar …' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object.bar = 2; // comment
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(9): 'const object = {foo: 1};\\nobject.bar …' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,};
  2 |  // comment
"
`;

exports[`invalid(9): 'const otherVariable = 1,\\n\\tobject = …' > Code 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	object = {foo: 1};
  3 | Object.assign(object, bar);
"
`;

exports[`invalid(9): 'const otherVariable = 1,\\n\\tobject = …' > Error 1/1 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	object = {foo: 1};
> 3 | Object.assign(object, bar);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(9): 'const otherVariable = 1,\\n\\tobject = …' > Output 1`] = `
"
  1 | const otherVariable = 1,
  2 | 	object = {foo: 1, ...bar};
"
`;

exports[`invalid(9): 'const set = new Set([1, 2]);\\nset.add…' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 | set.add( ((0, 3)), );
"
`;

exports[`invalid(9): 'const set = new Set([1, 2]);\\nset.add…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 | set.add( ((0, 3)), );
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(9): 'const set = new Set([1, 2]);\\nset.add…' > Output 1`] = `
"
  1 | const set = new Set([1, 2,  ((0, 3))]);
"
`;

exports[`invalid(10): 'const array = [1, 2];\\n \\t \\t \\t \\t \\…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 |  	 	 	 	 	array.push(3, 4); 	 	 	 	 	
"
`;

exports[`invalid(10): 'const array = [1, 2];\\n \\t \\t \\t \\t \\…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 |  	 	 	 	 	array.push(3, 4); 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(10): 'const array = [1, 2];\\n \\t \\t \\t \\t \\…' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4];
"
`;

exports[`invalid(10): 'const map = new Map([["foo", 1]]);\\n …' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 |  	 	 	 	 	map.set("bar", 2); 	 	 	 	 	
  3 | foo()
"
`;

exports[`invalid(10): 'const map = new Map([["foo", 1]]);\\n …' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 |  	 	 	 	 	map.set("bar", 2); 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^ Immediate mutation on \`Map\` is not allowed.
  3 | foo()
"
`;

exports[`invalid(10): 'const map = new Map([["foo", 1]]);\\n …' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], ["bar", 2]]);
  2 | foo()
"
`;

exports[`invalid(10): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 |  	 	 	 	 	Object.assign(object, bar) 	 	 	 	 	
  3 | foo()
"
`;

exports[`invalid(10): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 |  	 	 	 	 	Object.assign(object, bar) 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | foo()
"
`;

exports[`invalid(10): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar};
  2 | foo()
"
`;

exports[`invalid(10): 'const object = {foo: 1};\\nobject.bar …' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object.bar = 2;
  3 | object.baz = 2;
"
`;

exports[`invalid(10): 'const object = {foo: 1};\\nobject.bar …' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object.bar = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | object.baz = 2;
"
`;

exports[`invalid(10): 'const object = {foo: 1};\\nobject.bar …' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2, baz: 2,};
"
`;

exports[`invalid(10): 'const set = new Set([1, 2]);\\n \\t \\t …' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 |  	 	 	 	 	set.add(3); 	 	 	 	 	
  3 | foo()
"
`;

exports[`invalid(10): 'const set = new Set([1, 2]);\\n \\t \\t …' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 |  	 	 	 	 	set.add(3); 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^ Immediate mutation on \`Set\` is not allowed.
  3 | foo()
"
`;

exports[`invalid(10): 'const set = new Set([1, 2]);\\n \\t \\t …' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 3]);
  2 | foo()
"
`;

exports[`invalid(11): 'const array = [1, 2];\\narray.push(3, …' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push(3, 4); // comment
"
`;

exports[`invalid(11): 'const array = [1, 2];\\narray.push(3, …' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push(3, 4); // comment
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(11): 'const array = [1, 2];\\narray.push(3, …' > Output 1`] = `
"
  1 | const array = [1, 2, 3, 4];
  2 |  // comment
"
`;

exports[`invalid(11): 'const map = new Map([["foo", 1]]);\\n …' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 |  	 	 	 	 	map.set("bar", 2); 	 	 	 	 	
"
`;

exports[`invalid(11): 'const map = new Map([["foo", 1]]);\\n …' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 |  	 	 	 	 	map.set("bar", 2); 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(11): 'const map = new Map([["foo", 1]]);\\n …' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], ["bar", 2]]);
"
`;

exports[`invalid(11): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 |  	 	 	 	 	Object.assign(object, bar) 	 	 	 	 	
"
`;

exports[`invalid(11): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 |  	 	 	 	 	Object.assign(object, bar) 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(11): 'const object = {foo: 1};\\n \\t \\t \\t \\…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar};
"
`;

exports[`invalid(11): 'const object = {foo: 1};\\nobject.bar …' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object.bar = anotherObject.baz = 2;
"
`;

exports[`invalid(11): 'const object = {foo: 1};\\nobject.bar …' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object.bar = anotherObject.baz = 2;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Move this property to the declaration.
  1 | const object = {foo: 1, bar: anotherObject.baz = 2,};
"
`;

exports[`invalid(11): 'const set = new Set([1, 2]);\\n \\t \\t …' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 |  	 	 	 	 	set.add(3); 	 	 	 	 	
"
`;

exports[`invalid(11): 'const set = new Set([1, 2]);\\n \\t \\t …' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 |  	 	 	 	 	set.add(3); 	 	 	 	 	
    |  	 	 	 	 	^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(11): 'const set = new Set([1, 2]);\\n \\t \\t …' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 3]);
"
`;

exports[`invalid(12): 'const array = [1, 2];\\narray.push(3, …' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push(3, 4);
  3 | array.unshift(1, 2);
"
`;

exports[`invalid(12): 'const array = [1, 2];\\narray.push(3, …' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | array.unshift(1, 2);
"
`;

exports[`invalid(12): 'const array = [1, 2];\\narray.push(3, …' > Output 1`] = `
"
  1 | const array = [1, 2, 1, 2, 3, 4];
"
`;

exports[`invalid(12): 'const map = new Map([["foo", 1]]);\\nm…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 | map.set("bar", 2); // comment
"
`;

exports[`invalid(12): 'const map = new Map([["foo", 1]]);\\nm…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 | map.set("bar", 2); // comment
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(12): 'const map = new Map([["foo", 1]]);\\nm…' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], ["bar", 2]]);
  2 |  // comment
"
`;

exports[`invalid(12): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, bar) // comment
"
`;

exports[`invalid(12): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, bar) // comment
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(12): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar};
  2 |  // comment
"
`;

exports[`invalid(12): 'const object = {foo: 1};\\nobject.bar …' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object.bar = (object) => object.foo;
"
`;

exports[`invalid(12): 'const object = {foo: 1};\\nobject.bar …' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object.bar = (object) => object.foo;
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(12): 'const object = {foo: 1};\\nobject.bar …' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: (object) => object.foo,};
"
`;

exports[`invalid(12): 'const set = new Set([1, 2]);\\nset.add…' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 | set.add(3); // comment
"
`;

exports[`invalid(12): 'const set = new Set([1, 2]);\\nset.add…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 | set.add(3); // comment
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(12): 'const set = new Set([1, 2]);\\nset.add…' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 3]);
  2 |  // comment
"
`;

exports[`invalid(13): 'const array = [1, 2];\\narray.push(...…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push(...bar);
"
`;

exports[`invalid(13): 'const array = [1, 2];\\narray.push(...…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push(...bar);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(13): 'const array = [1, 2];\\narray.push(...…' > Output 1`] = `
"
  1 | const array = [1, 2, ...bar];
"
`;

exports[`invalid(13): 'const map = new Map([["foo", 1]]);\\nm…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 | map.set("bar", foo());
"
`;

exports[`invalid(13): 'const map = new Map([["foo", 1]]);\\nm…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 | map.set("bar", foo());
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Move the entry to the declaration.
  1 | const map = new Map([["foo", 1], ["bar", foo()]]);
"
`;

exports[`invalid(13): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, bar)
  3 | Object.assign(object, {baz})
"
`;

exports[`invalid(13): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, bar)
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | Object.assign(object, {baz})
"
`;

exports[`invalid(13): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar, baz};
"
`;

exports[`invalid(13): 'const object = {foo: 1};\\nobject.obje…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | object.object = 2;
"
`;

exports[`invalid(13): 'const object = {foo: 1};\\nobject.obje…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | object.object = 2;
    | ^^^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(13): 'const object = {foo: 1};\\nobject.obje…' > Output 1`] = `
"
  1 | const object = {foo: 1, object: 2,};
"
`;

exports[`invalid(13): 'const set = new Set([1, 2]);\\nset.add…' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 | set.add(foo());
"
`;

exports[`invalid(13): 'const set = new Set([1, 2]);\\nset.add…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 | set.add(foo());
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Move the element to the declaration.
  1 | const set = new Set([1, 2, foo()]);
"
`;

exports[`invalid(14): 'const array = [1, 2];\\narray.unshift(…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.unshift(...bar);
"
`;

exports[`invalid(14): 'const array = [1, 2];\\narray.unshift(…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.unshift(...bar);
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(14): 'const array = [1, 2];\\narray.unshift(…' > Output 1`] = `
"
  1 | const array = [...bar, 1, 2];
"
`;

exports[`invalid(14): 'const map = new Map([["foo", 1]]);\\nm…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 | map.set(bar(), 2);
"
`;

exports[`invalid(14): 'const map = new Map([["foo", 1]]);\\nm…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 | map.set(bar(), 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Move the entry to the declaration.
  1 | const map = new Map([["foo", 1], [bar(), 2]]);
"
`;

exports[`invalid(14): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, {baz(object){return object}})
"
`;

exports[`invalid(14): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, {baz(object){return object}})
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(14): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, baz(object){return object}};
"
`;

exports[`invalid(14): 'const object = {foo: 1}\\nobject.bar =…' > Code 1`] = `
"
  1 | const object = {foo: 1}
  2 | object.bar = 2
  3 | ;[0].map()
"
`;

exports[`invalid(14): 'const object = {foo: 1}\\nobject.bar =…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1}
> 2 | object.bar = 2
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | ;[0].map()
"
`;

exports[`invalid(14): 'const object = {foo: 1}\\nobject.bar =…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,}
  2 | ;[0].map()
"
`;

exports[`invalid(14): 'const set = new Set([1, 2]);\\nset\\n\\t…' > Code 1`] = `
"
  1 | const set = new Set([1, 2]);
  2 | set
  3 | 	.add(
  4 | 		3,
  5 | );
"
`;

exports[`invalid(14): 'const set = new Set([1, 2]);\\nset\\n\\t…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2]);
> 2 | set
    | ^^^
> 3 | 	.add(
    | ^^^^^^ Immediate mutation on \`Set\` is not allowed.
  4 | 		3,
  5 | );
"
`;

exports[`invalid(14): 'const set = new Set([1, 2]);\\nset\\n\\t…' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 
  2 | 		3]);
"
`;

exports[`invalid(15): 'const array = [1, 2];\\narray.unshift(…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.unshift(foo());
"
`;

exports[`invalid(15): 'const array = [1, 2];\\narray.unshift(…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.unshift(foo());
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Prepend the elements to the declaration.
  1 | const array = [foo(), 1, 2];
"
`;

exports[`invalid(15): 'const map = new Map([["foo", 1]]);\\nm…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
  2 | map
  3 | 	.set(
  4 | 		"bar",
  5 | 		2,
  6 | );
"
`;

exports[`invalid(15): 'const map = new Map([["foo", 1]]);\\nm…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]]);
> 2 | map
    | ^^^
> 3 | 	.set(
    | ^^^^^^ Immediate mutation on \`Map\` is not allowed.
  4 | 		"bar",
  5 | 		2,
  6 | );
"
`;

exports[`invalid(15): 'const map = new Map([["foo", 1]]);\\nm…' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], [
  2 | 		"bar",
  3 | 		2]]);
"
`;

exports[`invalid(15): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, bar());
"
`;

exports[`invalid(15): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, bar());
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Spread properties in the declaration.
  1 | const object = {foo: 1, ...bar()};
"
`;

exports[`invalid(15): 'const object = {foo: 1}\\nobject.bar =…' > Code 1`] = `
"
  1 | const object = {foo: 1}
  2 | object.bar = 2
  3 | ;notNeeded.map()
"
`;

exports[`invalid(15): 'const object = {foo: 1}\\nobject.bar =…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1}
> 2 | object.bar = 2
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | ;notNeeded.map()
"
`;

exports[`invalid(15): 'const object = {foo: 1}\\nobject.bar =…' > Output 1`] = `
"
  1 | const object = {foo: 1, bar: 2,}
  2 | ;notNeeded.map()
"
`;

exports[`invalid(15): 'let set = new Set([1, 2]);\\nset.add(3…' > Code 1`] = `
"
  1 | let set = new Set([1, 2]);
  2 | set.add(3);
"
`;

exports[`invalid(15): 'let set = new Set([1, 2]);\\nset.add(3…' > Error 1/1 1`] = `
"
  1 | let set = new Set([1, 2]);
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(15): 'let set = new Set([1, 2]);\\nset.add(3…' > Output 1`] = `
"
  1 | let set = new Set([1, 2, 3]);
"
`;

exports[`invalid(16): 'const array = [1, 2];\\narray.unshift(…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.unshift(...foo());
"
`;

exports[`invalid(16): 'const array = [1, 2];\\narray.unshift(…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.unshift(...foo());
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Prepend the elements to the declaration.
  1 | const array = [...foo(), 1, 2];
"
`;

exports[`invalid(16): 'let map = new Map([["foo", 1]]);\\nmap…' > Code 1`] = `
"
  1 | let map = new Map([["foo", 1]]);
  2 | map.set("bar", 2);
"
`;

exports[`invalid(16): 'let map = new Map([["foo", 1]]);\\nmap…' > Error 1/1 1`] = `
"
  1 | let map = new Map([["foo", 1]]);
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(16): 'let map = new Map([["foo", 1]]);\\nmap…' > Output 1`] = `
"
  1 | let map = new Map([["foo", 1], ["bar", 2]]);
"
`;

exports[`invalid(16): 'let object = {foo: 1};\\nObject.assign…' > Code 1`] = `
"
  1 | let object = {foo: 1};
  2 | Object.assign(object, bar);
"
`;

exports[`invalid(16): 'let object = {foo: 1};\\nObject.assign…' > Error 1/1 1`] = `
"
  1 | let object = {foo: 1};
> 2 | Object.assign(object, bar);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(16): 'let object = {foo: 1};\\nObject.assign…' > Output 1`] = `
"
  1 | let object = {foo: 1, ...bar};
"
`;

exports[`invalid(16): 'let object\\nobject = {foo: 1}\\nobject…' > Code 1`] = `
"
  1 | let object
  2 | object = {foo: 1}
  3 | object.bar = 2
  4 | ;[0].map()
"
`;

exports[`invalid(16): 'let object\\nobject = {foo: 1}\\nobject…' > Error 1/1 1`] = `
"
  1 | let object
  2 | object = {foo: 1}
> 3 | object.bar = 2
    | ^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  4 | ;[0].map()
"
`;

exports[`invalid(16): 'let object\\nobject = {foo: 1}\\nobject…' > Output 1`] = `
"
  1 | let object
  2 | object = {foo: 1, bar: 2,}
  3 | ;[0].map()
"
`;

exports[`invalid(16): 'var set = new Set([1, 2]);\\nset.add(3…' > Code 1`] = `
"
  1 | var set = new Set([1, 2]);
  2 | set.add(3);
"
`;

exports[`invalid(16): 'var set = new Set([1, 2]);\\nset.add(3…' > Error 1/1 1`] = `
"
  1 | var set = new Set([1, 2]);
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
"
`;

exports[`invalid(16): 'var set = new Set([1, 2]);\\nset.add(3…' > Output 1`] = `
"
  1 | var set = new Set([1, 2, 3]);
"
`;

exports[`invalid(17): 'const array = [1, 2];\\narray.unshift(…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.unshift([foo()]);
"
`;

exports[`invalid(17): 'const array = [1, 2];\\narray.unshift(…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.unshift([foo()]);
    | ^^^^^^^^^^^^^ Immediate mutation on array is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Prepend the elements to the declaration.
  1 | const array = [[foo()], 1, 2];
"
`;

exports[`invalid(17): 'const set = new Set([1, 2])\\nset.add(…' > Code 1`] = `
"
  1 | const set = new Set([1, 2])
  2 | set.add(3);
  3 | [0].map()
"
`;

exports[`invalid(17): 'const set = new Set([1, 2])\\nset.add(…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2])
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
  3 | [0].map()
"
`;

exports[`invalid(17): 'const set = new Set([1, 2])\\nset.add(…' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 3])
  2 | ;
  3 | [0].map()
"
`;

exports[`invalid(17): 'var map = new Map([["foo", 1]]);\\nmap…' > Code 1`] = `
"
  1 | var map = new Map([["foo", 1]]);
  2 | map.set("bar", 2);
"
`;

exports[`invalid(17): 'var map = new Map([["foo", 1]]);\\nmap…' > Error 1/1 1`] = `
"
  1 | var map = new Map([["foo", 1]]);
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
"
`;

exports[`invalid(17): 'var map = new Map([["foo", 1]]);\\nmap…' > Output 1`] = `
"
  1 | var map = new Map([["foo", 1], ["bar", 2]]);
"
`;

exports[`invalid(17): 'var object = {foo: 1};\\nObject.assign…' > Code 1`] = `
"
  1 | var object = {foo: 1};
  2 | Object.assign(object, bar);
"
`;

exports[`invalid(17): 'var object = {foo: 1};\\nObject.assign…' > Error 1/1 1`] = `
"
  1 | var object = {foo: 1};
> 2 | Object.assign(object, bar);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(17): 'var object = {foo: 1};\\nObject.assign…' > Output 1`] = `
"
  1 | var object = {foo: 1, ...bar};
"
`;

exports[`invalid(18): 'const array = [1, 2];\\narray.push(\\n\\…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push(
  3 | 	3,
  4 | 	4,
  5 | );
"
`;

exports[`invalid(18): 'const array = [1, 2];\\narray.push(\\n\\…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push(
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | 	3,
  4 | 	4,
  5 | );
"
`;

exports[`invalid(18): 'const array = [1, 2];\\narray.push(\\n\\…' > Output 1`] = `
"
  1 | const array = [1, 2, 
  2 | 	3,
  3 | 	4];
"
`;

exports[`invalid(18): 'const map = new Map([["foo", 1]])\\nma…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]])
  2 | map.set("bar", 2);
  3 | [0].map()
"
`;

exports[`invalid(18): 'const map = new Map([["foo", 1]])\\nma…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]])
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
  3 | [0].map()
"
`;

exports[`invalid(18): 'const map = new Map([["foo", 1]])\\nma…' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], ["bar", 2]])
  2 | ;
  3 | [0].map()
"
`;

exports[`invalid(18): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, bar, baz);
"
`;

exports[`invalid(18): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, bar, baz);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(18): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar, ...baz};
"
`;

exports[`invalid(18): 'const set = new Set([1, 2])\\nset.add(…' > Code 1`] = `
"
  1 | const set = new Set([1, 2])
  2 | set.add(3);
  3 | notNeeded.map()
"
`;

exports[`invalid(18): 'const set = new Set([1, 2])\\nset.add(…' > Error 1/1 1`] = `
"
  1 | const set = new Set([1, 2])
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
  3 | notNeeded.map()
"
`;

exports[`invalid(18): 'const set = new Set([1, 2])\\nset.add(…' > Output 1`] = `
"
  1 | const set = new Set([1, 2, 3])
  2 | ;
  3 | notNeeded.map()
"
`;

exports[`invalid(19): 'const array = [1, 2];\\narray.push(((a…' > Code 1`] = `
"
  1 | const array = [1, 2];
  2 | array.push(((array) => foo(array.length))());
"
`;

exports[`invalid(19): 'const array = [1, 2];\\narray.push(((a…' > Error 1/1 1`] = `
"
  1 | const array = [1, 2];
> 2 | array.push(((array) => foo(array.length))());
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.

--------------------------------------------------------------------------------
Suggestion 1/1: Append the elements to the declaration.
  1 | const array = [1, 2, ((array) => foo(array.length))()];
"
`;

exports[`invalid(19): 'const map = new Map([["foo", 1]])\\nma…' > Code 1`] = `
"
  1 | const map = new Map([["foo", 1]])
  2 | map.set("bar", 2);
  3 | notNeeded.map()
"
`;

exports[`invalid(19): 'const map = new Map([["foo", 1]])\\nma…' > Error 1/1 1`] = `
"
  1 | const map = new Map([["foo", 1]])
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
  3 | notNeeded.map()
"
`;

exports[`invalid(19): 'const map = new Map([["foo", 1]])\\nma…' > Output 1`] = `
"
  1 | const map = new Map([["foo", 1], ["bar", 2]])
  2 | ;
  3 | notNeeded.map()
"
`;

exports[`invalid(19): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, {}, baz);
"
`;

exports[`invalid(19): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, {}, baz);
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(19): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...baz};
"
`;

exports[`invalid(19): 'const set = new Set\\nset.add(3);\\n[0]…' > Code 1`] = `
"
  1 | const set = new Set
  2 | set.add(3);
  3 | [0].map()
"
`;

exports[`invalid(19): 'const set = new Set\\nset.add(3);\\n[0]…' > Error 1/1 1`] = `
"
  1 | const set = new Set
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
  3 | [0].map()
"
`;

exports[`invalid(19): 'const set = new Set\\nset.add(3);\\n[0]…' > Output 1`] = `
"
  1 | const set = new Set([3])
  2 | ;
  3 | [0].map()
"
`;

exports[`invalid(20): 'const map = new Map\\nmap.set("bar", 2…' > Code 1`] = `
"
  1 | const map = new Map
  2 | map.set("bar", 2);
  3 | [0].map()
"
`;

exports[`invalid(20): 'const map = new Map\\nmap.set("bar", 2…' > Error 1/1 1`] = `
"
  1 | const map = new Map
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
  3 | [0].map()
"
`;

exports[`invalid(20): 'const map = new Map\\nmap.set("bar", 2…' > Output 1`] = `
"
  1 | const map = new Map([["bar", 2]])
  2 | ;
  3 | [0].map()
"
`;

exports[`invalid(20): 'const object = {foo: 1};\\nObject.assi…' > Code 1`] = `
"
  1 | const object = {foo: 1};
  2 | Object.assign(object, bar, ...baz, {bar: 2});
"
`;

exports[`invalid(20): 'const object = {foo: 1};\\nObject.assi…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1};
> 2 | Object.assign(object, bar, ...baz, {bar: 2});
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
"
`;

exports[`invalid(20): 'const object = {foo: 1};\\nObject.assi…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar};
  2 | Object.assign(object, ...baz, {bar: 2});
"
`;

exports[`invalid(20): 'const set = new Set\\nset.add(3);\\nnot…' > Code 1`] = `
"
  1 | const set = new Set
  2 | set.add(3);
  3 | notNeeded.map()
"
`;

exports[`invalid(20): 'const set = new Set\\nset.add(3);\\nnot…' > Error 1/1 1`] = `
"
  1 | const set = new Set
> 2 | set.add(3);
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
  3 | notNeeded.map()
"
`;

exports[`invalid(20): 'const set = new Set\\nset.add(3);\\nnot…' > Output 1`] = `
"
  1 | const set = new Set([3])
  2 | ;
  3 | notNeeded.map()
"
`;

exports[`invalid(20): 'let array= [1, 2];\\narray.push(3, 4);' > Code 1`] = `
"
  1 | let array= [1, 2];
  2 | array.push(3, 4);
"
`;

exports[`invalid(20): 'let array= [1, 2];\\narray.push(3, 4);' > Error 1/1 1`] = `
"
  1 | let array= [1, 2];
> 2 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(20): 'let array= [1, 2];\\narray.push(3, 4);' > Output 1`] = `
"
  1 | let array= [1, 2, 3, 4];
"
`;

exports[`invalid(21): 'const map = new Map\\nmap.set("bar", 2…' > Code 1`] = `
"
  1 | const map = new Map
  2 | map.set("bar", 2);
  3 | notNeeded.map()
"
`;

exports[`invalid(21): 'const map = new Map\\nmap.set("bar", 2…' > Error 1/1 1`] = `
"
  1 | const map = new Map
> 2 | map.set("bar", 2);
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
  3 | notNeeded.map()
"
`;

exports[`invalid(21): 'const map = new Map\\nmap.set("bar", 2…' > Output 1`] = `
"
  1 | const map = new Map([["bar", 2]])
  2 | ;
  3 | notNeeded.map()
"
`;

exports[`invalid(21): 'const object = {foo: 1}\\nObject.assig…' > Code 1`] = `
"
  1 | const object = {foo: 1}
  2 | Object.assign(object, bar)
  3 | ;[0].map()
"
`;

exports[`invalid(21): 'const object = {foo: 1}\\nObject.assig…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1}
> 2 | Object.assign(object, bar)
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | ;[0].map()
"
`;

exports[`invalid(21): 'const object = {foo: 1}\\nObject.assig…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar}
  2 | ;[0].map()
"
`;

exports[`invalid(21): 'let set\\nset = new Set([1, 2])\\nset.a…' > Code 1`] = `
"
  1 | let set
  2 | set = new Set([1, 2])
  3 | set.add(3)
  4 | ;[0].map()
"
`;

exports[`invalid(21): 'let set\\nset = new Set([1, 2])\\nset.a…' > Error 1/1 1`] = `
"
  1 | let set
  2 | set = new Set([1, 2])
> 3 | set.add(3)
    | ^^^^^^^ Immediate mutation on \`Set\` is not allowed.
  4 | ;[0].map()
"
`;

exports[`invalid(21): 'let set\\nset = new Set([1, 2])\\nset.a…' > Output 1`] = `
"
  1 | let set
  2 | set = new Set([1, 2, 3])
  3 | ;[0].map()
"
`;

exports[`invalid(21): 'var array = [1, 2];\\narray.push(3, 4);' > Code 1`] = `
"
  1 | var array = [1, 2];
  2 | array.push(3, 4);
"
`;

exports[`invalid(21): 'var array = [1, 2];\\narray.push(3, 4);' > Error 1/1 1`] = `
"
  1 | var array = [1, 2];
> 2 | array.push(3, 4);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
"
`;

exports[`invalid(21): 'var array = [1, 2];\\narray.push(3, 4);' > Output 1`] = `
"
  1 | var array = [1, 2, 3, 4];
"
`;

exports[`invalid(22): 'const array = [1]\\narray.push(2);\\n[0…' > Code 1`] = `
"
  1 | const array = [1]
  2 | array.push(2);
  3 | [0].map()
"
`;

exports[`invalid(22): 'const array = [1]\\narray.push(2);\\n[0…' > Error 1/1 1`] = `
"
  1 | const array = [1]
> 2 | array.push(2);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | [0].map()
"
`;

exports[`invalid(22): 'const array = [1]\\narray.push(2);\\n[0…' > Output 1`] = `
"
  1 | const array = [1, 2]
  2 | ;
  3 | [0].map()
"
`;

exports[`invalid(22): 'const object = {foo: 1}\\nObject.assig…' > Code 1`] = `
"
  1 | const object = {foo: 1}
  2 | Object.assign(object, bar)
  3 | ;notNeeded.map()
"
`;

exports[`invalid(22): 'const object = {foo: 1}\\nObject.assig…' > Error 1/1 1`] = `
"
  1 | const object = {foo: 1}
> 2 | Object.assign(object, bar)
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  3 | ;notNeeded.map()
"
`;

exports[`invalid(22): 'const object = {foo: 1}\\nObject.assig…' > Output 1`] = `
"
  1 | const object = {foo: 1, ...bar}
  2 | ;notNeeded.map()
"
`;

exports[`invalid(22): 'let map\\nmap = new Map([["foo", 1]])\\…' > Code 1`] = `
"
  1 | let map
  2 | map = new Map([["foo", 1]])
  3 | map.set("bar", 2)
  4 | ;[0].map()
"
`;

exports[`invalid(22): 'let map\\nmap = new Map([["foo", 1]])\\…' > Error 1/1 1`] = `
"
  1 | let map
  2 | map = new Map([["foo", 1]])
> 3 | map.set("bar", 2)
    | ^^^^^^^ Immediate mutation on \`Map\` is not allowed.
  4 | ;[0].map()
"
`;

exports[`invalid(22): 'let map\\nmap = new Map([["foo", 1]])\\…' > Output 1`] = `
"
  1 | let map
  2 | map = new Map([["foo", 1], ["bar", 2]])
  3 | ;[0].map()
"
`;

exports[`invalid(23): 'const array = [1]\\n;(( array.push(2) …' > Code 1`] = `
"
  1 | const array = [1]
  2 | ;(( array.push(2) ))
  3 | ;[0].map()
"
`;

exports[`invalid(23): 'const array = [1]\\n;(( array.push(2) …' > Error 1/1 1`] = `
"
  1 | const array = [1]
> 2 | ;(( array.push(2) ))
    |     ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | ;[0].map()
"
`;

exports[`invalid(23): 'const array = [1]\\n;(( array.push(2) …' > Output 1`] = `
"
  1 | const array = [1, 2]
  2 | ;[0].map()
"
`;

exports[`invalid(23): 'let object\\nobject = {foo: 1}\\nObject…' > Code 1`] = `
"
  1 | let object
  2 | object = {foo: 1}
  3 | Object.assign(object, bar)
  4 | ;[0].map()
"
`;

exports[`invalid(23): 'let object\\nobject = {foo: 1}\\nObject…' > Error 1/1 1`] = `
"
  1 | let object
  2 | object = {foo: 1}
> 3 | Object.assign(object, bar)
    | ^^^^^^^^^^^^^ Immediate mutation on object is not allowed.
  4 | ;[0].map()
"
`;

exports[`invalid(23): 'let object\\nobject = {foo: 1}\\nObject…' > Output 1`] = `
"
  1 | let object
  2 | object = {foo: 1, ...bar}
  3 | ;[0].map()
"
`;

exports[`invalid(24): 'const array = [1]\\narray.push(2);\\nno…' > Code 1`] = `
"
  1 | const array = [1]
  2 | array.push(2);
  3 | notNeeded.map()
"
`;

exports[`invalid(24): 'const array = [1]\\narray.push(2);\\nno…' > Error 1/1 1`] = `
"
  1 | const array = [1]
> 2 | array.push(2);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | notNeeded.map()
"
`;

exports[`invalid(24): 'const array = [1]\\narray.push(2);\\nno…' > Output 1`] = `
"
  1 | const array = [1, 2]
  2 | ;
  3 | notNeeded.map()
"
`;

exports[`invalid(25): 'const array = [1]\\narray.push(2);\\nar…' > Code 1`] = `
"
  1 | const array = [1]
  2 | array.push(2);
  3 | array.push(3);
  4 | [0].map()
"
`;

exports[`invalid(25): 'const array = [1]\\narray.push(2);\\nar…' > Error 1/1 1`] = `
"
  1 | const array = [1]
> 2 | array.push(2);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | array.push(3);
  4 | [0].map()
"
`;

exports[`invalid(25): 'const array = [1]\\narray.push(2);\\nar…' > Output 1`] = `
"
  1 | const array = [1, 2, 3]
  2 | ;
  3 | [0].map()
"
`;

exports[`invalid(26): 'const array = [1]\\narray.push(2);\\nar…' > Code 1`] = `
"
  1 | const array = [1]
  2 | array.push(2);
  3 | array.push(3);
  4 | notNeeded.map()
"
`;

exports[`invalid(26): 'const array = [1]\\narray.push(2);\\nar…' > Error 1/1 1`] = `
"
  1 | const array = [1]
> 2 | array.push(2);
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  3 | array.push(3);
  4 | notNeeded.map()
"
`;

exports[`invalid(26): 'const array = [1]\\narray.push(2);\\nar…' > Output 1`] = `
"
  1 | const array = [1, 2, 3]
  2 | ;
  3 | notNeeded.map()
"
`;

exports[`invalid(27): 'if(1) {\\n\\tconst array = [1]\\n\\tarray…' > Code 1`] = `
"
  1 | if(1) {
  2 | 	const array = [1]
  3 | 	array.push(2);
  4 | 	[0].map()
  5 | }
"
`;

exports[`invalid(27): 'if(1) {\\n\\tconst array = [1]\\n\\tarray…' > Error 1/1 1`] = `
"
  1 | if(1) {
  2 | 	const array = [1]
> 3 | 	array.push(2);
    | 	^^^^^^^^^^ Immediate mutation on array is not allowed.
  4 | 	[0].map()
  5 | }
"
`;

exports[`invalid(27): 'if(1) {\\n\\tconst array = [1]\\n\\tarray…' > Output 1`] = `
"
  1 | if(1) {
  2 | 	const array = [1, 2]
  3 | 	;
  4 | 	[0].map()
  5 | }
"
`;

exports[`invalid(28): 'let array\\narray = [1, 2]\\narray.push…' > Code 1`] = `
"
  1 | let array
  2 | array = [1, 2]
  3 | array.push(3, 4)
  4 | ;[0].map()
"
`;

exports[`invalid(28): 'let array\\narray = [1, 2]\\narray.push…' > Error 1/1 1`] = `
"
  1 | let array
  2 | array = [1, 2]
> 3 | array.push(3, 4)
    | ^^^^^^^^^^ Immediate mutation on array is not allowed.
  4 | ;[0].map()
"
`;

exports[`invalid(28): 'let array\\narray = [1, 2]\\narray.push…' > Output 1`] = `
"
  1 | let array
  2 | array = [1, 2, 3, 4]
  3 | ;[0].map()
"
`;
