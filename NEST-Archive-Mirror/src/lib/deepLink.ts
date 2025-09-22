export function makeLink(filePath: string, line?: number) {
  const params = new URLSearchParams();
  params.set('file', filePath);
  if (line && line > 0) params.set('line', String(line));
  return `${location.origin}${location.pathname}?${params.toString()}`;
}

export function parseLink() {
  const url = new URL(location.href);
  const file = url.searchParams.get('file') || '';
  const lineStr = url.searchParams.get('line');
  const line = lineStr ? parseInt(lineStr, 10) : undefined;
  return { file, line };
}
