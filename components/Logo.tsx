import Link from 'next/link'

type LogoProps = {
  /** Background the logo sits on */
  tone?: 'light' | 'dark'
  /** horizontal = mark + wordmark, stacked = mark above wordmark, mark = mark only */
  variant?: 'horizontal' | 'stacked' | 'mark'
  /** Rendered height in px */
  height?: number
  href?: string | null
  className?: string
}

const FILES = {
  horizontal: { light: '/brand/raven-logo-light.svg', dark: '/brand/raven-logo-dark.svg', ratio: 2.75 },
  stacked: { light: '/brand/raven-logo-stacked-light.svg', dark: '/brand/raven-logo-stacked-dark.svg', ratio: 0.83 },
  mark: { light: '/brand/raven-mark-light.svg', dark: '/brand/raven-mark-dark.svg', ratio: 0.8 },
} as const

export default function Logo({
  tone = 'light',
  variant = 'horizontal',
  height = 40,
  href = '/',
  className,
}: LogoProps) {
  const f = FILES[variant]
  const img = (
    // eslint-disable-next-line @next/next/no-img-element -- brand SVGs; pack requires native img for crisp SVG + fixed ratio
    <img
      src={f[tone]}
      alt="Raven Tech Group"
      height={height}
      width={Math.round(height * f.ratio)}
      style={{ height, width: 'auto' }}
      className={className}
      decoding="async"
    />
  )
  return href ? (
    <Link href={href} aria-label="Raven Tech Group, home" className="inline-flex items-center">
      {img}
    </Link>
  ) : (
    img
  )
}
