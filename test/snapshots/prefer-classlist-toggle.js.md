// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'condition ? element.classList.add(cla…' > Code 1`] = `
"
  1 | condition ? element.classList.add(className) : element.classList.remove(className)
"
`;

exports[`invalid(0): 'condition ? element.classList.add(cla…' > Error 1/1 1`] = `
"
> 1 | condition ? element.classList.add(className) : element.classList.remove(className)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(0): 'condition ? element.classList.add(cla…' > Output 1`] = `
"
  1 | element.classList.toggle(className, condition)
"
`;

exports[`invalid(0): 'element.classList[condition ? "add" :…' > Code 1`] = `
"
  1 | element.classList[condition ? "add" : "remove"](className)
"
`;

exports[`invalid(0): 'element.classList[condition ? "add" :…' > Error 1/1 1`] = `
"
> 1 | element.classList[condition ? "add" : "remove"](className)
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(0): 'element.classList[condition ? "add" :…' > Output 1`] = `
"
  1 | element.classList.toggle(className, condition)
"
`;

exports[`invalid(0): 'if (condition) {\\n\\telement.classList…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	element.classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(0): 'if (condition) {\\n\\telement.classList…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(0): 'if (condition) {\\n\\telement.classList…' > Output 1`] = `
"
  1 | element.classList.toggle('className', condition);
"
`;

exports[`invalid(1): 'condition ? element?.classList.add(cl…' > Code 1`] = `
"
  1 | condition ? element?.classList.add(className) : element.classList.remove(className)
"
`;

exports[`invalid(1): 'condition ? element?.classList.add(cl…' > Error 1/1 1`] = `
"
> 1 | condition ? element?.classList.add(className) : element.classList.remove(className)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(1): 'condition ? element?.classList.add(cl…' > Output 1`] = `
"
  1 | element?.classList.toggle(className, condition)
"
`;

exports[`invalid(1): 'element.classList[condition ? "remove…' > Code 1`] = `
"
  1 | element.classList[condition ? "remove": "add"](className)
"
`;

exports[`invalid(1): 'element.classList[condition ? "remove…' > Error 1/1 1`] = `
"
> 1 | element.classList[condition ? "remove": "add"](className)
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(1): 'element.classList[condition ? "remove…' > Output 1`] = `
"
  1 | element.classList.toggle(className, !condition)
"
`;

exports[`invalid(1): 'if (condition)\\n\\telement.classList.a…' > Code 1`] = `
"
  1 | if (condition)
  2 | 	element.classList.add('className');
  3 | else
  4 | 	element.classList.remove('className');
"
`;

exports[`invalid(1): 'if (condition)\\n\\telement.classList.a…' > Error 1/1 1`] = `
"
> 1 | if (condition)
    | ^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | else
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(1): 'if (condition)\\n\\telement.classList.a…' > Output 1`] = `
"
  1 | element.classList.toggle('className', condition);
"
`;

exports[`invalid(2): 'condition ? element.classList.add(cla…' > Code 1`] = `
"
  1 | condition ? element.classList.add(className) : element?.classList.remove(className)
"
`;

exports[`invalid(2): 'condition ? element.classList.add(cla…' > Error 1/1 1`] = `
"
> 1 | condition ? element.classList.add(className) : element?.classList.remove(className)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(2): 'condition ? element.classList.add(cla…' > Output 1`] = `
"
  1 | element?.classList.toggle(className, condition)
"
`;

exports[`invalid(2): 'element?.classList[condition ? "add" …' > Code 1`] = `
"
  1 | element?.classList[condition ? "add" : "remove"](className)
"
`;

exports[`invalid(2): 'element?.classList[condition ? "add" …' > Error 1/1 1`] = `
"
> 1 | element?.classList[condition ? "add" : "remove"](className)
    |                    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(2): 'element?.classList[condition ? "add" …' > Output 1`] = `
"
  1 | element?.classList.toggle(className, condition)
"
`;

exports[`invalid(2): 'if (condition)\\n\\telement.classList.a…' > Code 1`] = `
"
  1 | if (condition)
  2 | 	element.classList.add('className');
  3 | else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(2): 'if (condition)\\n\\telement.classList.a…' > Error 1/1 1`] = `
"
> 1 | if (condition)
    | ^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(2): 'if (condition)\\n\\telement.classList.a…' > Output 1`] = `
"
  1 | element.classList.toggle('className', condition);
"
`;

exports[`invalid(3): 'condition ? element.classList.remove(…' > Code 1`] = `
"
  1 | condition ? element.classList.remove(className) : element.classList.add(className)
"
`;

exports[`invalid(3): 'condition ? element.classList.remove(…' > Error 1/1 1`] = `
"
> 1 | condition ? element.classList.remove(className) : element.classList.add(className)
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(3): 'condition ? element.classList.remove(…' > Output 1`] = `
"
  1 | element.classList.toggle(className, !condition)
"
`;

exports[`invalid(3): 'const toggle = (element) => element.c…' > Code 1`] = `
"
  1 | const toggle = (element) => element.classList[condition ? "add" : "remove"](className)
"
`;

exports[`invalid(3): 'const toggle = (element) => element.c…' > Error 1/1 1`] = `
"
> 1 | const toggle = (element) => element.classList[condition ? "add" : "remove"](className)
    |                                               ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`Element#classList.toggle()\`.
  1 | const toggle = (element) => element.classList.toggle(className, condition)
"
`;

exports[`invalid(3): 'if (condition) {\\n\\telement?.classLis…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	element?.classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(3): 'if (condition) {\\n\\telement?.classLis…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	element?.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(3): 'if (condition) {\\n\\telement?.classLis…' > Output 1`] = `
"
  1 | element?.classList.toggle('className', condition);
"
`;

exports[`invalid(4): 'element.classList[condition ? "add" :…' > Code 1`] = `
"
  1 | element.classList[condition ? "add" : "remove"](((className)))
"
`;

exports[`invalid(4): 'element.classList[condition ? "add" :…' > Error 1/1 1`] = `
"
> 1 | element.classList[condition ? "add" : "remove"](((className)))
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(4): 'element.classList[condition ? "add" :…' > Output 1`] = `
"
  1 | element.classList.toggle(((className, condition)))
"
`;

exports[`invalid(4): 'if (condition ? element.classList.add…' > Code 1`] = `
"
  1 | if (condition ? element.classList.add(className) : element.classList.remove(className));
"
`;

exports[`invalid(4): 'if (condition ? element.classList.add…' > Error 1/1 1`] = `
"
> 1 | if (condition ? element.classList.add(className) : element.classList.remove(className));
    |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`Element#classList.toggle()\`.
  1 | if (element.classList.toggle(className, condition));
"
`;

exports[`invalid(4): 'if (condition)\\n\\telement.classList.a…' > Code 1`] = `
"
  1 | if (condition)
  2 | 	element.classList.add('className');
  3 | else
  4 | 	element?.classList.remove('className');
"
`;

exports[`invalid(4): 'if (condition)\\n\\telement.classList.a…' > Error 1/1 1`] = `
"
> 1 | if (condition)
    | ^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | else
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element?.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(4): 'if (condition)\\n\\telement.classList.a…' > Output 1`] = `
"
  1 | element?.classList.toggle('className', condition);
"
`;

exports[`invalid(5): 'element.classList[index % 2 ? "remove…' > Code 1`] = `
"
  1 | element.classList[index % 2 ? "remove" : "add"](className)
"
`;

exports[`invalid(5): 'element.classList[index % 2 ? "remove…' > Error 1/1 1`] = `
"
> 1 | element.classList[index % 2 ? "remove" : "add"](className)
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(5): 'element.classList[index % 2 ? "remove…' > Output 1`] = `
"
  1 | element.classList.toggle(className, !(index % 2))
"
`;

exports[`invalid(5): 'function foo() {\\n\\treturn!foo ? elem…' > Code 1`] = `
"
  1 | function foo() {
  2 | 	return!foo ? element.classList.add(className) : element.classList.remove(className)
  3 | }
"
`;

exports[`invalid(5): 'function foo() {\\n\\treturn!foo ? elem…' > Error 1/1 1`] = `
"
  1 | function foo() {
> 2 | 	return!foo ? element.classList.add(className) : element.classList.remove(className)
    | 	      ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
  3 | }

--------------------------------------------------------------------------------
Suggestion 1/1: Replace with \`Element#classList.toggle()\`.
  1 | function foo() {
  2 | 	return element.classList.toggle(className, !foo)
  3 | }
"
`;

exports[`invalid(5): 'if (condition) {\\n\\telement.classList…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	element.classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(5): 'if (condition) {\\n\\telement.classList…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(5): 'if (condition) {\\n\\telement.classList…' > Output 1`] = `
"
  1 | element.classList.toggle('className', condition);
"
`;

exports[`invalid(6): 'element.classList[(index % 2) ? "remo…' > Code 1`] = `
"
  1 | element.classList[(index % 2) ? "remove" : "add"](className)
"
`;

exports[`invalid(6): 'element.classList[(index % 2) ? "remo…' > Error 1/1 1`] = `
"
> 1 | element.classList[(index % 2) ? "remove" : "add"](className)
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(6): 'element.classList[(index % 2) ? "remo…' > Output 1`] = `
"
  1 | element.classList.toggle(className, !(index % 2))
"
`;

exports[`invalid(6): 'foo\\n\\ncondition ? (( element )).clas…' > Code 1`] = `
"
  1 | foo
  2 |
  3 | condition ? (( element )).classList.add(className) : element.classList.remove(className);
"
`;

exports[`invalid(6): 'foo\\n\\ncondition ? (( element )).clas…' > Error 1/1 1`] = `
"
  1 | foo
  2 |
> 3 | condition ? (( element )).classList.add(className) : element.classList.remove(className);
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(6): 'foo\\n\\ncondition ? (( element )).clas…' > Output 1`] = `
"
  1 | foo
  2 |
  3 | ;(( element )).classList.toggle(className, condition);
"
`;

exports[`invalid(6): 'if (condition) {\\n\\telement.classList…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(6): 'if (condition) {\\n\\telement.classList…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(6): 'if (condition) {\\n\\telement.classList…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !condition);
"
`;

exports[`invalid(7): 'element.classList.contains(\\'classNam…' > Code 1`] = `
"
  1 | element.classList.contains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(7): 'element.classList.contains(\\'classNam…' > Error 1/1 1`] = `
"
> 1 | element.classList.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(7): 'element.classList.contains(\\'classNam…' > Output 1`] = `
"
  1 | element.classList.toggle('className')
"
`;

exports[`invalid(7): 'element.classList[(0, condition) ? "a…' > Code 1`] = `
"
  1 | element.classList[(0, condition) ? "add" : "remove"](className)
"
`;

exports[`invalid(7): 'element.classList[(0, condition) ? "a…' > Error 1/1 1`] = `
"
> 1 | element.classList[(0, condition) ? "add" : "remove"](className)
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(7): 'element.classList[(0, condition) ? "a…' > Output 1`] = `
"
  1 | element.classList.toggle(className, (0, condition))
"
`;

exports[`invalid(7): 'if (condition) {\\n\\t(( element )).cla…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	(( element )).classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(7): 'if (condition) {\\n\\t(( element )).cla…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	(( element )).classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(7): 'if (condition) {\\n\\t(( element )).cla…' > Output 1`] = `
"
  1 | (( element )).classList.toggle('className', condition);
"
`;

exports[`invalid(8): 'element.classList[element.classList.c…' > Code 1`] = `
"
  1 | element.classList[element.classList.contains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(8): 'element.classList[element.classList.c…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.classList.contains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(8): 'element.classList[element.classList.c…' > Output 1`] = `
"
  1 | element.classList.toggle("className")
"
`;

exports[`invalid(8): 'element?.classList.contains(\\'classNa…' > Code 1`] = `
"
  1 | element?.classList.contains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(8): 'element?.classList.contains(\\'classNa…' > Error 1/1 1`] = `
"
> 1 | element?.classList.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(8): 'element?.classList.contains(\\'classNa…' > Output 1`] = `
"
  1 | element?.classList.toggle('className')
"
`;

exports[`invalid(8): 'if (0, condition) {\\n\\telement.classL…' > Code 1`] = `
"
  1 | if (0, condition) {
  2 | 	element.classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(8): 'if (0, condition) {\\n\\telement.classL…' > Error 1/1 1`] = `
"
> 1 | if (0, condition) {
    | ^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(8): 'if (0, condition) {\\n\\telement.classL…' > Output 1`] = `
"
  1 | element.classList.toggle('className', (0, condition));
"
`;

exports[`invalid(9): 'element.classList.contains?.(\\'classN…' > Code 1`] = `
"
  1 | element.classList.contains?.('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(9): 'element.classList.contains?.(\\'classN…' > Error 1/1 1`] = `
"
> 1 | element.classList.contains?.('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(9): 'element.classList.contains?.(\\'classN…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList.contains?.('className'))
"
`;

exports[`invalid(9): 'element.classList[element?.classList.…' > Code 1`] = `
"
  1 | element.classList[element?.classList.contains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(9): 'element.classList[element?.classList.…' > Error 1/1 1`] = `
"
> 1 | element.classList[element?.classList.contains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(9): 'element.classList[element?.classList.…' > Output 1`] = `
"
  1 | element.classList.toggle("className")
"
`;

exports[`invalid(9): 'if (0, condition) {\\n\\telement.classL…' > Code 1`] = `
"
  1 | if (0, condition) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(9): 'if (0, condition) {\\n\\telement.classL…' > Error 1/1 1`] = `
"
> 1 | if (0, condition) {
    | ^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(9): 'if (0, condition) {\\n\\telement.classL…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !(0, condition));
"
`;

exports[`invalid(10): 'element.classList?.contains(\\'classNa…' > Code 1`] = `
"
  1 | element.classList?.contains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(10): 'element.classList?.contains(\\'classNa…' > Error 1/1 1`] = `
"
> 1 | element.classList?.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(10): 'element.classList?.contains(\\'classNa…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList?.contains('className'))
"
`;

exports[`invalid(10): 'element.classList[element.classList.c…' > Code 1`] = `
"
  1 | element.classList[element.classList.contains?.("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(10): 'element.classList[element.classList.c…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.classList.contains?.("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(10): 'element.classList[element.classList.c…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !element.classList.contains?.("className"))
"
`;

exports[`invalid(10): 'if (condition) {\\n\\telement.classList…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	element.classList.remove(((className)));
  3 | } else {
  4 | 	element.classList.add(((className)));
  5 | }
"
`;

exports[`invalid(10): 'if (condition) {\\n\\telement.classList…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove(((className)));
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add(((className)));
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(10): 'if (condition) {\\n\\telement.classList…' > Output 1`] = `
"
  1 | element.classList.toggle(((className)), !condition);
"
`;

exports[`invalid(11): 'element.classList.notContains(\\'class…' > Code 1`] = `
"
  1 | element.classList.notContains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(11): 'element.classList.notContains(\\'class…' > Error 1/1 1`] = `
"
> 1 | element.classList.notContains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(11): 'element.classList.notContains(\\'class…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList.notContains('className'))
"
`;

exports[`invalid(11): 'element.classList[element.classList?.…' > Code 1`] = `
"
  1 | element.classList[element.classList?.contains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(11): 'element.classList[element.classList?.…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.classList?.contains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(11): 'element.classList[element.classList?.…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !element.classList?.contains("className"))
"
`;

exports[`invalid(11): 'foo\\n\\nif (condition) {\\n\\t(( element…' > Code 1`] = `
"
  1 | foo
  2 |
  3 | if (condition) {
  4 | 	(( element )).classList.add('className')
  5 | } else {
  6 | 	element.classList.remove('className')
  7 | }
"
`;

exports[`invalid(11): 'foo\\n\\nif (condition) {\\n\\t(( element…' > Error 1/1 1`] = `
"
  1 | foo
  2 |
> 3 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 4 | 	(( element )).classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 6 | 	element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 7 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(11): 'foo\\n\\nif (condition) {\\n\\t(( element…' > Output 1`] = `
"
  1 | foo
  2 |
  3 | ;(( element )).classList.toggle('className', condition);
"
`;

exports[`invalid(12): 'element.classList.contains(\\'not-same…' > Code 1`] = `
"
  1 | element.classList.contains('not-same-class-name')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(12): 'element.classList.contains(\\'not-same…' > Error 1/1 1`] = `
"
> 1 | element.classList.contains('not-same-class-name')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(12): 'element.classList.contains(\\'not-same…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList.contains('not-same-class-name'))
"
`;

exports[`invalid(12): 'element.classList[element.classList.n…' > Code 1`] = `
"
  1 | element.classList[element.classList.notContains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(12): 'element.classList[element.classList.n…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.classList.notContains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(12): 'element.classList[element.classList.n…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !element.classList.notContains("className"))
"
`;

exports[`invalid(12): 'if (condition) {\\n\\t(( element )).cla…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	(( element )).classList.add('className')
  3 | } else {
  4 | 	element.classList.remove('className')
  5 | }
  6 |
  7 | [].forEach(foo);
"
`;

exports[`invalid(12): 'if (condition) {\\n\\t(( element )).cla…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	(( element )).classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
  6 |
  7 | [].forEach(foo);
"
`;

exports[`invalid(12): 'if (condition) {\\n\\t(( element )).cla…' > Output 1`] = `
"
  1 | (( element )).classList.toggle('className', condition);
  2 |
  3 | [].forEach(foo);
"
`;

exports[`invalid(13): 'element.classList[element.classList.c…' > Code 1`] = `
"
  1 | element.classList[element.classList.contains("not-same-class-name") ? "remove" : "add"]("className")
"
`;

exports[`invalid(13): 'element.classList[element.classList.c…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.classList.contains("not-same-class-name") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(13): 'element.classList[element.classList.c…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !element.classList.contains("not-same-class-name"))
"
`;

exports[`invalid(13): 'element.notClassList.contains(\\'class…' > Code 1`] = `
"
  1 | element.notClassList.contains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(13): 'element.notClassList.contains(\\'class…' > Error 1/1 1`] = `
"
> 1 | element.notClassList.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(13): 'element.notClassList.contains(\\'class…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.notClassList.contains('className'))
"
`;

exports[`invalid(13): 'if (element.classList.contains(\\'clas…' > Code 1`] = `
"
  1 | if (element.classList.contains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(13): 'if (element.classList.contains(\\'clas…' > Error 1/1 1`] = `
"
> 1 | if (element.classList.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(13): 'if (element.classList.contains(\\'clas…' > Output 1`] = `
"
  1 | element.classList.toggle('className');
"
`;

exports[`invalid(14): 'contains(\\'className\\')\\n\\t? element.…' > Code 1`] = `
"
  1 | contains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(14): 'contains(\\'className\\')\\n\\t? element.…' > Error 1/1 1`] = `
"
> 1 | contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(14): 'contains(\\'className\\')\\n\\t? element.…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !contains('className'))
"
`;

exports[`invalid(14): 'element.classList[element.notClassLis…' > Code 1`] = `
"
  1 | element.classList[element.notClassList.contains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(14): 'element.classList[element.notClassLis…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.notClassList.contains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(14): 'element.classList[element.notClassLis…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !element.notClassList.contains("className"))
"
`;

exports[`invalid(14): 'if (element?.classList.contains(\\'cla…' > Code 1`] = `
"
  1 | if (element?.classList.contains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(14): 'if (element?.classList.contains(\\'cla…' > Error 1/1 1`] = `
"
> 1 | if (element?.classList.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(14): 'if (element?.classList.contains(\\'cla…' > Output 1`] = `
"
  1 | element?.classList.toggle('className');
"
`;

exports[`invalid(15): 'element.classList[contains("className…' > Code 1`] = `
"
  1 | element.classList[contains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(15): 'element.classList[contains("className…' > Error 1/1 1`] = `
"
> 1 | element.classList[contains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(15): 'element.classList[contains("className…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !contains("className"))
"
`;

exports[`invalid(15): 'if (element.classList.contains?.(\\'cl…' > Code 1`] = `
"
  1 | if (element.classList.contains?.('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(15): 'if (element.classList.contains?.(\\'cl…' > Error 1/1 1`] = `
"
> 1 | if (element.classList.contains?.('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(15): 'if (element.classList.contains?.(\\'cl…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList.contains?.('className'));
"
`;

exports[`invalid(15): 'notSameElement.classList.contains(\\'c…' > Code 1`] = `
"
  1 | notSameElement.classList.contains('className')
  2 | 	? element.classList.remove('className')
  3 | 	: element.classList.add('className')
"
`;

exports[`invalid(15): 'notSameElement.classList.contains(\\'c…' > Error 1/1 1`] = `
"
> 1 | notSameElement.classList.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(15): 'notSameElement.classList.contains(\\'c…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !notSameElement.classList.contains('className'))
"
`;

exports[`invalid(16): 'element.classList.contains(\\'classNam…' > Code 1`] = `
"
  1 | element.classList.contains('className')
  2 | 	? element.classList.add('className')
  3 | 	: element.classList.remove('className')
"
`;

exports[`invalid(16): 'element.classList.contains(\\'classNam…' > Error 1/1 1`] = `
"
> 1 | element.classList.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(16): 'element.classList.contains(\\'classNam…' > Output 1`] = `
"
  1 | element.classList.toggle('className', element.classList.contains('className'))
"
`;

exports[`invalid(16): 'element.classList[notSameElement.clas…' > Code 1`] = `
"
  1 | element.classList[notSameElement.classList.contains("className") ? "remove" : "add"]("className")
"
`;

exports[`invalid(16): 'element.classList[notSameElement.clas…' > Error 1/1 1`] = `
"
> 1 | element.classList[notSameElement.classList.contains("className") ? "remove" : "add"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(16): 'element.classList[notSameElement.clas…' > Output 1`] = `
"
  1 | element.classList.toggle("className", !notSameElement.classList.contains("className"))
"
`;

exports[`invalid(16): 'if (element.classList?.contains(\\'cla…' > Code 1`] = `
"
  1 | if (element.classList?.contains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(16): 'if (element.classList?.contains(\\'cla…' > Error 1/1 1`] = `
"
> 1 | if (element.classList?.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(16): 'if (element.classList?.contains(\\'cla…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList?.contains('className'));
"
`;

exports[`invalid(17): '!element.classList.contains(\\'classNa…' > Code 1`] = `
"
  1 | !element.classList.contains('className')
  2 | 	? element.classList.add('className')
  3 | 	: element.classList.remove('className')
"
`;

exports[`invalid(17): '!element.classList.contains(\\'classNa…' > Error 1/1 1`] = `
"
> 1 | !element.classList.contains('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	? element.classList.add('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | 	: element.classList.remove('className')
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(17): '!element.classList.contains(\\'classNa…' > Output 1`] = `
"
  1 | element.classList.toggle('className')
"
`;

exports[`invalid(17): 'element.classList[element.classList.c…' > Code 1`] = `
"
  1 | element.classList[element.classList.contains("className") ? "add": "remove"]("className")
"
`;

exports[`invalid(17): 'element.classList[element.classList.c…' > Error 1/1 1`] = `
"
> 1 | element.classList[element.classList.contains("className") ? "add": "remove"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(17): 'element.classList[element.classList.c…' > Output 1`] = `
"
  1 | element.classList.toggle("className", element.classList.contains("className"))
"
`;

exports[`invalid(17): 'if (element.classList.notContains(\\'c…' > Code 1`] = `
"
  1 | if (element.classList.notContains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(17): 'if (element.classList.notContains(\\'c…' > Error 1/1 1`] = `
"
> 1 | if (element.classList.notContains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(17): 'if (element.classList.notContains(\\'c…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList.notContains('className'));
"
`;

exports[`invalid(18): 'element.classList[!element.classList.…' > Code 1`] = `
"
  1 | element.classList[!element.classList.contains("className") ? "add": "remove"]("className")
"
`;

exports[`invalid(18): 'element.classList[!element.classList.…' > Error 1/1 1`] = `
"
> 1 | element.classList[!element.classList.contains("className") ? "add": "remove"]("className")
    |                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(18): 'element.classList[!element.classList.…' > Output 1`] = `
"
  1 | element.classList.toggle("className")
"
`;

exports[`invalid(18): 'if (element.classList.contains(\\'not-…' > Code 1`] = `
"
  1 | if (element.classList.contains('not-same-class-name')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(18): 'if (element.classList.contains(\\'not-…' > Error 1/1 1`] = `
"
> 1 | if (element.classList.contains('not-same-class-name')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(18): 'if (element.classList.contains(\\'not-…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.classList.contains('not-same-class-name'));
"
`;

exports[`invalid(19): 'if (element.notClassList.contains(\\'c…' > Code 1`] = `
"
  1 | if (element.notClassList.contains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(19): 'if (element.notClassList.contains(\\'c…' > Error 1/1 1`] = `
"
> 1 | if (element.notClassList.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(19): 'if (element.notClassList.contains(\\'c…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !element.notClassList.contains('className'));
"
`;

exports[`invalid(20): 'if (contains(\\'className\\')) {\\n\\tele…' > Code 1`] = `
"
  1 | if (contains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(20): 'if (contains(\\'className\\')) {\\n\\tele…' > Error 1/1 1`] = `
"
> 1 | if (contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(20): 'if (contains(\\'className\\')) {\\n\\tele…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !contains('className'));
"
`;

exports[`invalid(21): 'if (notSameElement.classList.contains…' > Code 1`] = `
"
  1 | if (notSameElement.classList.contains('className')) {
  2 | 	element.classList.remove('className');
  3 | } else {
  4 | 	element.classList.add('className');
  5 | }
"
`;

exports[`invalid(21): 'if (notSameElement.classList.contains…' > Error 1/1 1`] = `
"
> 1 | if (notSameElement.classList.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(21): 'if (notSameElement.classList.contains…' > Output 1`] = `
"
  1 | element.classList.toggle('className', !notSameElement.classList.contains('className'));
"
`;

exports[`invalid(22): 'if (element.classList.contains(\\'clas…' > Code 1`] = `
"
  1 | if (element.classList.contains('className')) {
  2 | 	element.classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(22): 'if (element.classList.contains(\\'clas…' > Error 1/1 1`] = `
"
> 1 | if (element.classList.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(22): 'if (element.classList.contains(\\'clas…' > Output 1`] = `
"
  1 | element.classList.toggle('className', element.classList.contains('className'));
"
`;

exports[`invalid(23): 'if (!element.classList.contains(\\'cla…' > Code 1`] = `
"
  1 | if (!element.classList.contains('className')) {
  2 | 	element.classList.add('className');
  3 | } else {
  4 | 	element.classList.remove('className');
  5 | }
"
`;

exports[`invalid(23): 'if (!element.classList.contains(\\'cla…' > Error 1/1 1`] = `
"
> 1 | if (!element.classList.contains('className')) {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 2 | 	element.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(23): 'if (!element.classList.contains(\\'cla…' > Output 1`] = `
"
  1 | element.classList.toggle('className');
"
`;

exports[`invalid(24): 'if (condition) {\\n\\t(element as Eleme…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	(element as Element).classList.add('className');
  3 | } else {
  4 | 	(element as Element).classList.remove('className');
  5 | }
"
`;

exports[`invalid(24): 'if (condition) {\\n\\t(element as Eleme…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	(element as Element).classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	(element as Element).classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(24): 'if (condition) {\\n\\t(element as Eleme…' > Output 1`] = `
"
  1 | (element as Element).classList.toggle('className', condition);
"
`;

exports[`invalid(25): 'if (condition) {\\n\\telement!.classLis…' > Code 1`] = `
"
  1 | if (condition) {
  2 | 	element!.classList.add('className');
  3 | } else {
  4 | 	element!.classList.remove('className');
  5 | }
"
`;

exports[`invalid(25): 'if (condition) {\\n\\telement!.classLis…' > Error 1/1 1`] = `
"
> 1 | if (condition) {
    | ^^^^^^^^^^^^^^^^
> 2 | 	element!.classList.add('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 3 | } else {
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 4 | 	element!.classList.remove('className');
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
> 5 | }
    | ^^ Prefer using \`Element#classList.toggle()\` to toggle class names.
"
`;

exports[`invalid(25): 'if (condition) {\\n\\telement!.classLis…' > Output 1`] = `
"
  1 | element!.classList.toggle('className', condition);
"
`;
