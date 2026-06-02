import { Helmet } from 'react-helmet-async'

const SEO = ({ title, description, image, url }) => {
  const siteName = 'Graphic Side Designer'
  const defaultDesc = 'Agence créative & digitale à Libreville — Design graphique, développement web, marketing digital et imprimerie.'
  const defaultImage = '/og-image.jpg'
  const baseUrl = 'https://gsd.com'

  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const metaDesc = description || defaultDesc
  const metaImage = image || defaultImage
  const metaUrl = url ? `${baseUrl}${url}` : baseUrl

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />

      <link rel="canonical" href={metaUrl} />
    </Helmet>
  )
}

export default SEO
