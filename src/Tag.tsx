/** Etiqueta numerada que abre cada sección. */
export function Tag({ n, children }: { n: number; children: string }) {
  return <p className="tag"><span>{String(n).padStart(2, '0')}</span> {children}</p>
}
