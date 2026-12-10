import type { ReactNode } from 'react'
import { LocaleLink } from './LocaleLink'

export default function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={index} className="font-semibold text-cream">
              {part.slice(2, -2)}
            </strong>
          )
        }

        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!link) return <span key={index}>{part}</span>

        const [, label, href] = link
        const className =
          'text-sand underline decoration-sand/40 underline-offset-2 transition-colors hover:text-cream'

        if (href.startsWith('/')) {
          return (
            <LocaleLink key={index} to={href} className={className}>
              {label}
            </LocaleLink>
          )
        }

        const external = href.startsWith('http')
        return (
          <a
            key={index}
            href={href}
            className={className}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {label}
          </a>
        )
      })}
    </>
  )
}

export function fillSite(text: string, siteName: string, siteUrl: string): string {
  return text.replaceAll('{siteName}', siteName).replaceAll('{siteUrl}', siteUrl)
}

export function textNode(text: string, siteName: string, siteUrl: string): ReactNode {
  return <InlineText text={fillSite(text, siteName, siteUrl)} />
}
