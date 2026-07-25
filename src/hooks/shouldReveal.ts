// Função pura, sem tipos de DOM — extraída à parte para poder ser importada
// pelo teste (que roda no projeto TS "node", sem lib DOM) sem arrastar o
// resto do hook (que usa `window`/`IntersectionObserver`) para o mesmo
// contexto de compilação.
export function shouldReveal(
  entries: readonly { isIntersecting: boolean }[],
): boolean {
  return entries.some((entry) => entry.isIntersecting);
}
