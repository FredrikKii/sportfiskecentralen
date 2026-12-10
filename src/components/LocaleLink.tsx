import { Link, NavLink, type LinkProps, type NavLinkProps } from 'react-router-dom'
import { useLocalize } from '../i18n/LocaleProvider'

type LocaleLinkProps = Omit<LinkProps, 'to'> & { to: string }
type LocaleNavLinkProps = Omit<NavLinkProps, 'to'> & { to: string }

export function LocaleLink({ to, ...props }: LocaleLinkProps) {
  const localize = useLocalize()
  return <Link to={localize(to)} {...props} />
}

export function LocaleNavLink({ to, ...props }: LocaleNavLinkProps) {
  const localize = useLocalize()
  return <NavLink to={localize(to)} {...props} />
}
