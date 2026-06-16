import { describe, expect, it } from 'vitest';
import {
  factorial,
  fibonacci,
  flattenNestedArray,
  gaussSum,
  maxDepth,
  maxPathSum,
  treeFromLevelOrder,
} from './recursion';

// ─── Easy ───────────────────────────────────────────────────────────────────────────

describe('EASY — fibonacci', () => {
  it('returns the nth Fibonacci number', () => {
    expect(fibonacci(0)).toBe(0);
    expect(fibonacci(1)).toBe(1);
    expect(fibonacci(7)).toBe(13);
    expect(fibonacci(10)).toBe(55);
  });
});

describe('EASY — gauss sum', () => {
  it('sums 1 through n', () => {
    expect(gaussSum(0)).toBe(0);
    expect(gaussSum(1)).toBe(1);
    expect(gaussSum(10)).toBe(55);
    expect(gaussSum(100)).toBe(5050);
  });
});

describe('EASY — factorial', () => {
  it('returns n!', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
    expect(factorial(5)).toBe(120);
    expect(factorial(6)).toBe(720);
  });
});

// ─── Medium ─────────────────────────────────────────────────────────────────

describe('MEDIUM — max depth', () => {
  it('returns the deepest level in a binary tree', () => {
    expect(maxDepth(null)).toBe(0);
    expect(maxDepth(treeFromLevelOrder([3, 9, 20, null, null, 15, 7]))).toBe(3);
    expect(maxDepth(treeFromLevelOrder([1, null, 2]))).toBe(2);
  });
});

describe('MEDIUM — flatten nested array', () => {
  it('flattens nested numbers in order', () => {
    expect(flattenNestedArray([1, [2, [3, 4], 5], 6])).toEqual([1, 2, 3, 4, 5, 6]);
    expect(flattenNestedArray([])).toEqual([]);
    expect(flattenNestedArray([42])).toEqual([42]);
  });
});

// ─── Hard ──────────────────────────────────────────────────────────────────────

describe('HARD — max path sum', () => {
  it('finds the maximum path sum in a binary tree', () => {
    expect(maxPathSum(treeFromLevelOrder([1, 2, 3]))).toBe(6);
    expect(maxPathSum(treeFromLevelOrder([-10, 9, 20, null, null, 15, 7]))).toBe(42);
    expect(maxPathSum(treeFromLevelOrder([-3]))).toBe(-3);
  });
});
