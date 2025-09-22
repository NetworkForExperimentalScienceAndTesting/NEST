import type { FileNode } from '../types';

export function flatten(root: FileNode): FileNode[] {
  const out: FileNode[] = [];
  const walk = (n: FileNode) => {
    out.push(n);
    if (n.children) n.children.forEach(walk);
  };
  walk(root);
  return out;
}

export function findFile(root: FileNode, path: string): FileNode | undefined {
  const nodes = flatten(root);
  return nodes.find(n => n.type === 'file' && n.path === path);
}

export function search(root: FileNode, term: string): {path:string, line:number, excerpt:string}[] {
  const out: {path:string, line:number, excerpt:string}[] = [];
  const nodes = flatten(root).filter(n => n.type==='file' && n.content);
  const t = term.toLowerCase();
  for (const n of nodes) {
    const lines = (n.content as string).split('\n');
    lines.forEach((ln, i) => {
      if (ln.toLowerCase().includes(t)) {
        out.push({ path: n.path, line: i+1, excerpt: ln.trim().slice(0, 160) });
      }
    });
  }
  return out;
}
