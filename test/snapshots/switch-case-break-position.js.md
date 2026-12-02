// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html

exports[`invalid(0): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Code 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 	}
  5 | 	break;
  6 | }
"
`;

exports[`invalid(0): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Error 1/1 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 	}
> 5 | 	break;
    | 	^^^^^^ Move \`break\` inside the block statement.
  6 | }
"
`;

exports[`invalid(0): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Output 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 		break;
  5 | 	}
  6 | }
"
`;

exports[`invalid(1): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Code 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
  6 | 		return;
  7 | 	}
  8 | }
"
`;

exports[`invalid(1): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Error 1/1 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
> 6 | 		return;
    | 		^^^^^^^ Move \`return\` inside the block statement.
  7 | 	}
  8 | }
"
`;

exports[`invalid(2): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Code 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
  6 | 		return result;
  7 | 	}
  8 | }
"
`;

exports[`invalid(2): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Error 1/1 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
> 6 | 		return result;
    | 		^^^^^^^^^^^^^^ Move \`return\` inside the block statement.
  7 | 	}
  8 | }
"
`;

exports[`invalid(3): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Code 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 	}
  5 | 	throw new Error('bad');
  6 | }
"
`;

exports[`invalid(3): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Error 1/1 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 	}
> 5 | 	throw new Error('bad');
    | 	^^^^^^^^^^^^^^^^^^^^^^^ Move \`throw\` inside the block statement.
  6 | }
"
`;

exports[`invalid(4): 'switch(foo) {\\n\\tdefault: {\\n\\t\\tdoSt…' > Code 1`] = `
"
  1 | switch(foo) {
  2 | 	default: {
  3 | 		doStuff();
  4 | 	}
  5 | 	break;
  6 | }
"
`;

exports[`invalid(4): 'switch(foo) {\\n\\tdefault: {\\n\\t\\tdoSt…' > Error 1/1 1`] = `
"
  1 | switch(foo) {
  2 | 	default: {
  3 | 		doStuff();
  4 | 	}
> 5 | 	break;
    | 	^^^^^^ Move \`break\` inside the block statement.
  6 | }
"
`;

exports[`invalid(4): 'switch(foo) {\\n\\tdefault: {\\n\\t\\tdoSt…' > Output 1`] = `
"
  1 | switch(foo) {
  2 | 	default: {
  3 | 		doStuff();
  4 | 		break;
  5 | 	}
  6 | }
"
`;

exports[`invalid(5): 'switch(foo) {\\n\\tcase 1:\\n\\t\\t{\\n\\t\\t…' > Code 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1:
  3 | 		{
  4 | 			doStuff();
  5 | 		}
  6 | 		break;
  7 | }
"
`;

exports[`invalid(5): 'switch(foo) {\\n\\tcase 1:\\n\\t\\t{\\n\\t\\t…' > Error 1/1 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1:
  3 | 		{
  4 | 			doStuff();
  5 | 		}
> 6 | 		break;
    | 		^^^^^^ Move \`break\` inside the block statement.
  7 | }
"
`;

exports[`invalid(5): 'switch(foo) {\\n\\tcase 1:\\n\\t\\t{\\n\\t\\t…' > Output 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1:
  3 | 		{
  4 | 			doStuff();
  5 | 			break;
  6 | 		}
  7 | }
"
`;

exports[`invalid(6): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Code 1`] = `
"
   1 | switch(foo) {
   2 | 	case 1: {
   3 | 		doStuff();
   4 | 		break;
   5 | 	}
   6 | 	case 2: {
   7 | 		doOtherStuff();
   8 | 	}
   9 | 	break;
  10 | }
"
`;

exports[`invalid(6): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Error 1/1 1`] = `
"
   1 | switch(foo) {
   2 | 	case 1: {
   3 | 		doStuff();
   4 | 		break;
   5 | 	}
   6 | 	case 2: {
   7 | 		doOtherStuff();
   8 | 	}
>  9 | 	break;
     | 	^^^^^^ Move \`break\` inside the block statement.
  10 | }
"
`;

exports[`invalid(6): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Output 1`] = `
"
   1 | switch(foo) {
   2 | 	case 1: {
   3 | 		doStuff();
   4 | 		break;
   5 | 	}
   6 | 	case 2: {
   7 | 		doOtherStuff();
   8 | 		break;
   9 | 	}
  10 | }
"
`;

exports[`invalid(7): 'for (const foo of items) {\\n\\tswitch(…' > Code 1`] = `
"
  1 | for (const foo of items) {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
  6 | 		continue;
  7 | 	}
  8 | }
"
`;

exports[`invalid(7): 'for (const foo of items) {\\n\\tswitch(…' > Error 1/1 1`] = `
"
  1 | for (const foo of items) {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
> 6 | 		continue;
    | 		^^^^^^^^^ Move \`continue\` inside the block statement.
  7 | 	}
  8 | }
"
`;

exports[`invalid(7): 'for (const foo of items) {\\n\\tswitch(…' > Output 1`] = `
"
  1 | for (const foo of items) {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 			continue;
  6 | 		}
  7 | 	}
  8 | }
"
`;

exports[`invalid(8): 'outer: for (let i = 0; i < 3; i++) {\\…' > Code 1`] = `
"
  1 | outer: for (let i = 0; i < 3; i++) {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
  6 | 		break outer;
  7 | 	}
  8 | }
"
`;

exports[`invalid(8): 'outer: for (let i = 0; i < 3; i++) {\\…' > Error 1/1 1`] = `
"
  1 | outer: for (let i = 0; i < 3; i++) {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 		}
> 6 | 		break outer;
    | 		^^^^^^^^^^^^ Move \`break\` inside the block statement.
  7 | 	}
  8 | }
"
`;

exports[`invalid(8): 'outer: for (let i = 0; i < 3; i++) {\\…' > Output 1`] = `
"
  1 | outer: for (let i = 0; i < 3; i++) {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			doStuff();
  5 | 			break outer;
  6 | 		}
  7 | 	}
  8 | }
"
`;

exports[`invalid(9): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Code 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 	}
  5 | 	// This break is intentional
  6 | 	break;
  7 | }
"
`;

exports[`invalid(9): 'switch(foo) {\\n\\tcase 1: {\\n\\t\\tdoStu…' > Error 1/1 1`] = `
"
  1 | switch(foo) {
  2 | 	case 1: {
  3 | 		doStuff();
  4 | 	}
  5 | 	// This break is intentional
> 6 | 	break;
    | 	^^^^^^ Move \`break\` inside the block statement.
  7 | }
"
`;

exports[`invalid(10): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Code 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			const value = 1;
  5 | 		}
  6 | 		return value;
  7 | 	}
  8 | }
"
`;

exports[`invalid(10): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Error 1/1 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			const value = 1;
  5 | 		}
> 6 | 		return value;
    | 		^^^^^^^^^^^^^ Move \`return\` inside the block statement.
  7 | 	}
  8 | }
"
`;

exports[`invalid(11): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Code 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			const error = new Error('inner');
  5 | 		}
  6 | 		throw error;
  7 | 	}
  8 | }
"
`;

exports[`invalid(11): 'function bar() {\\n\\tswitch(foo) {\\n\\t…' > Error 1/1 1`] = `
"
  1 | function bar() {
  2 | 	switch(foo) {
  3 | 		case 1: {
  4 | 			const error = new Error('inner');
  5 | 		}
> 6 | 		throw error;
    | 		^^^^^^^^^^^^ Move \`throw\` inside the block statement.
  7 | 	}
  8 | }
"
`;
