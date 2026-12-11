export const SITE_NAME = 'Sportfiskecentralen'

const siteEnv = import.meta.env
export const SITE_URL = siteEnv?.VITE_SITE_URL ?? 'https://sportfiskecentralen.se'

export const DEFAULT_DESCRIPTION =
  'Sportfiskecentralen – guider, fiskerapporter och lokala vatten för sportfiskare i centrala Skåne.'

export const DEFAULT_OG_IMAGE_PATH = '/og-image.png'

export const DEFAULT_OG_IMAGE = `${SITE_URL.replace(/\/$/, '')}${DEFAULT_OG_IMAGE_PATH}`

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  const base = SITE_URL.replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}
