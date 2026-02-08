export function runPrompt(mode: string, query: string) {
  switch (mode) {
    case "zero": return query;
    case "few": return `Example: Q:2+2 A:4\nQ:${query}`;
    case "cot": return `Think step by step:\n${query}`;
    case "rag": return `Context:[DB DATA]\n${query}`;
    default: throw new Error("Invalid mode");
  }
}
