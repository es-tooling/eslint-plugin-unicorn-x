import {Linter} from 'eslint';
import {test, assert} from 'vitest';
import {
	isBooleanExpression,
	isControlFlowTest,
	isBooleanNode,
	getBooleanAncestor,
} from '../../rules/utils/boolean.js';

const linter = new Linter();
const testConfig = {
	languageOptions: {
		ecmaVersion: 'latest',
		sourceType: 'module',
	},
	plugins: {
		test: {
			rules: {
				capture: {
					create() {
						return {
							MemberExpression(node) {
								memberExpressionNode ||= node;
							},
						};
					},
				},
			},
		},
	},
	rules: {
		'test/capture': 'error',
	},
};
let memberExpressionNode;

function findFirstMemberExpression(code) {
	memberExpressionNode = undefined;
	linter.verify(code, testConfig);

	if (!memberExpressionNode) {
		throw new Error('Expected to find a MemberExpression node.');
	}

	return memberExpressionNode;
}

test('`isBooleanExpression` returns `true` for boolean-producing expressions', () => {
	assert.isTrue(
		isBooleanExpression(
			findFirstMemberExpression('const value = !foo.length;'),
		),
	);
	assert.isTrue(
		isBooleanExpression(
			findFirstMemberExpression('const value = Boolean(foo.length);'),
		),
	);
	assert.isTrue(
		isBooleanExpression(
			findFirstMemberExpression('const value = Boolean(foo.length || bar);'),
		),
	);
	assert.isTrue(
		isBooleanExpression(
			findFirstMemberExpression('const value = !Boolean(foo.length);'),
		),
	);
});

test('`isBooleanExpression` returns `false` for control-flow-only contexts', () => {
	assert.isFalse(
		isBooleanExpression(findFirstMemberExpression('if (foo.length) {}')),
	);
	assert.isFalse(
		isBooleanExpression(
			findFirstMemberExpression('const value = foo.length ? 1 : 2;'),
		),
	);
	assert.isFalse(
		isBooleanExpression(findFirstMemberExpression('while (foo.length) {}')),
	);
	assert.isFalse(
		isBooleanExpression(
			findFirstMemberExpression('const value = foo.length || bar;'),
		),
	);
	assert.isFalse(
		isBooleanExpression(
			findFirstMemberExpression('const value = foo.length ?? bar;'),
		),
	);
	assert.isFalse(
		isBooleanExpression(findFirstMemberExpression('const value = foo.length;')),
	);
});

test('`isControlFlowTest` returns `true` for control-flow test contexts', () => {
	assert.isTrue(
		isControlFlowTest(findFirstMemberExpression('if (foo.length) {}')),
	);
	assert.isTrue(
		isControlFlowTest(
			findFirstMemberExpression('const value = foo.length ? 1 : 2;'),
		),
	);
	assert.isTrue(
		isControlFlowTest(findFirstMemberExpression('while (foo.length) {}')),
	);
	assert.isTrue(
		isControlFlowTest(findFirstMemberExpression('do {} while (foo.length);')),
	);
	assert.isTrue(
		isControlFlowTest(findFirstMemberExpression('for (; foo.length; ) {}')),
	);
	assert.isTrue(
		isControlFlowTest(findFirstMemberExpression('if (foo.length && bar) {}')),
	);
});

test('`isControlFlowTest` returns `false` for non-control-flow contexts', () => {
	assert.isFalse(
		isControlFlowTest(findFirstMemberExpression('const value = !foo.length;')),
	);
	assert.isFalse(
		isControlFlowTest(
			findFirstMemberExpression('const value = Boolean(foo.length);'),
		),
	);
	assert.isFalse(
		isControlFlowTest(
			findFirstMemberExpression('const value = foo.length || bar;'),
		),
	);
	assert.isFalse(
		isControlFlowTest(findFirstMemberExpression('const value = foo.length;')),
	);
});

test('`getBooleanAncestor` returns the boolean coercion ancestor', () => {
	const negatedNode = findFirstMemberExpression('const value = !!!foo.length;');
	const negatedResult = getBooleanAncestor(negatedNode);
	assert.strictEqual(negatedResult.node.type, 'UnaryExpression');
	assert.isTrue(negatedResult.isNegative);

	const booleanCallNode = findFirstMemberExpression(
		'const value = Boolean(Boolean(foo.length));',
	);
	const booleanCallResult = getBooleanAncestor(booleanCallNode);
	assert.strictEqual(booleanCallResult.node.type, 'CallExpression');
	assert.isFalse(booleanCallResult.isNegative);

	const mixedNode = findFirstMemberExpression(
		'const value = !Boolean(foo.length);',
	);
	const mixedResult = getBooleanAncestor(mixedNode);
	assert.strictEqual(mixedResult.node.type, 'UnaryExpression');
	assert.isTrue(mixedResult.isNegative);
});

test('`isBooleanNode` is the union of both, in a single walk', () => {
	// Boolean-producing expressions
	assert.isTrue(
		isBooleanNode(findFirstMemberExpression('const value = !foo.length;')),
	);
	assert.isTrue(
		isBooleanNode(
			findFirstMemberExpression('const value = Boolean(foo.length);'),
		),
	);
	// Control-flow tests
	assert.isTrue(isBooleanNode(findFirstMemberExpression('if (foo.length) {}')));
	assert.isTrue(
		isBooleanNode(findFirstMemberExpression('if (foo.length && bar) {}')),
	);
	// Neither
	assert.isFalse(
		isBooleanNode(findFirstMemberExpression('const value = foo.length;')),
	);
	assert.isFalse(
		isBooleanNode(
			findFirstMemberExpression('const value = foo.length || bar;'),
		),
	);
});
