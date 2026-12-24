/** "1 like", "3 likes". Only for English nouns that take a plain "s". */
export function pluralize(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
