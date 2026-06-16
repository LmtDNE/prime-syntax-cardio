// ─── Recursion: 6 challenges (3 easy, 2 medium, 1 hard) ───

export type TreeNode = {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
};

export type NestedNumber = number | NestedNumber[];

/** Build a binary tree from a level-order array (`null` = missing child). */
export function treeFromLevelOrder(values: (number | null)[]): TreeNode | null {
  if (values.length === 0 || values[0] === null) return null;

  const root: TreeNode = { val: values[0], left: null, right: null };
  const queue: TreeNode[] = [root];
  let i = 1;

  while (i < values.length) {
    const node = queue.shift()!;

    if (i < values.length && values[i] !== null) {
      node.left = { val: values[i]!, left: null, right: null };
      queue.push(node.left);
    }
    i++;

    if (i < values.length && values[i] !== null) {
      node.right = { val: values[i]!, left: null, right: null };
      queue.push(node.right);
    }
    i++;
  }

  return root;
}

// ─── Easy ───────────────────────────────────────────────────────────────────────────

/** EASY: Return the nth Fibonacci number (fib(0) = 0, fib(1) = 1). */
export function fibonacci(n: number): number {
  return 0;
}

/** EASY: Return the sum 1 + 2 + … + n (Gauss sum). Return 0 for n <= 0. */
export function gaussSum(n: number): number {
  return 0;
}

/** EASY: Return n! (0! = 1). */
export function factorial(n: number): number {
  return 0;
}

// ─── Medium ───────────────────────────────────────────────────────────────────

/** MEDIUM: Return the maximum depth of a binary tree (empty tree has depth 0). */
export function maxDepth(root: TreeNode | null): number {
  return 0;
}

/** MEDIUM: Flatten a nested array of numbers into a single-level array (preserve order). */
export function flattenNestedArray(items: NestedNumber[]): number[] {
  return [];
}

// ─── Hard ──────────────────────────────────────────────────────────────────────

/** HARD: Return the maximum path sum in a binary tree (path may start/end at any node). */
export function maxPathSum(root: TreeNode | null): number {
  return 0;
}
