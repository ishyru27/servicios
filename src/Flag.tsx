import type { Lang } from './language'

const stripes = [0, 2, 4, 6, 8, 10, 12]
const stars = [4, 8, 12].flatMap((x) => [4, 8, 12].map((y) => ({ x, y })))

/** Banderas dibujadas: los emojis de banderas no se ven en Windows. */
export function Flag({ of }: { of: Lang }) {
  return (
    <svg className="flag" viewBox="0 0 32 32" aria-hidden="true">
      {of === 'es' && (
        <>
          <path fill="#fff" d="M0 0h32v32H0z" />
          <path fill="#74acdf" d="M0 0h32v10.7H0zM0 21.3h32V32H0z" />
          <circle cx="16" cy="16" r="3.4" fill="#f6b40e" />
        </>
      )}
      {of === 'en' && (
        <>
          <path fill="#fff" d="M0 0h32v32H0z" />
          {stripes.map((n) => <path key={n} fill="#c8313e" d={`M0 ${(n * 32) / 13}h32v${32 / 13}H0z`} />)}
          <path fill="#2f3f78" d="M0 0h16v17.2H0z" />
          {stars.map((s) => <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y + 0.6} r="1.1" fill="#fff" />)}
        </>
      )}
      {of === 'br' && (
        <>
          <path fill="#009c3b" d="M0 0h32v32H0z" />
          <path fill="#ffdf00" d="M16 5l13 11-13 11L3 16z" />
          <circle cx="16" cy="16" r="5.8" fill="#002776" />
          <path fill="none" stroke="#fff" strokeWidth="1.3" d="M10.6 14.6c3.8-.7 7.8.4 10.6 3.2" />
        </>
      )}
    </svg>
  )
}
