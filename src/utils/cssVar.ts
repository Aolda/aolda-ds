export function cssVar(token: string): string {
  return `var(--${token.replace(/\./g, '-')})`;
}

export function colorVar(token: string): string {
  return `var(--color-${token})`;
}

export function fontSizeVar(token: string): string {
  return `var(--font-size-${token})`;
}
