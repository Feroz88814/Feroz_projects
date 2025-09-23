import type { GetServerSideProps } from 'next'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const isProd =
    process.env.NODE_ENV === 'production' ||
    process.env.VERCEL_ENV === 'production' ||
    process.env.NEXT_PUBLIC_ENV === 'production'

  const content = isProd
    ? `User-agent: *
Allow: /

Sitemap: https://actualized.ai/sitemap.xml
`
    : `User-agent: *
Disallow: /
`

  res.setHeader('Content-Type', 'text/plain')
  res.write(content)
  res.end()

  return { props: {} }
}

export default function Robots() {
  return null
}
