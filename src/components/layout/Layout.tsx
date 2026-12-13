import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import Header from './Header'

const SITE_URL = 'https://siddharthsaini.github.io'

interface LayoutProps {
  children?: React.ReactNode
  title?: string
  description?: string
}

export default function Layout({ children, title, description }: LayoutProps) {
  const { pathname } = useLocation()
  const pageTitle = title ? `${title} - Siddharth Saini` : 'Siddharth Saini'
  const pageDesc = description ?? "Siddharth Saini's Personal Site"
  const pageUrl = `${SITE_URL}${pathname}`

  return (
    <div className="mx-auto flex max-w-[62.4rem] flex-col gap-8 px-6 pt-8 pb-6">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={pageUrl} />
      </Helmet>
      <Header />
      {children}
    </div>
  )
}
