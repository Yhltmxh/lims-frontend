export type TreeNode<T> = T & { children?: TreeNode<T>[] };

export const flattenTree = <T>(items: TreeNode<T>[]): T[] =>
  items.flatMap((item) => [item, ...flattenTree(item.children ?? [])]);
