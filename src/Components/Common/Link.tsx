import React from 'react'
import Link from 'next/link'
const LinkHref = ({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) => {
  return (
    <>{href ? <Link href={href}>{children}</Link> : <div>{children}</div>}</>
  )
}

export default LinkHref
