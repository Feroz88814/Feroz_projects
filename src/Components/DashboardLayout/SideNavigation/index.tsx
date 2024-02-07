// components/dashboard/SideNavigation.js
import React from 'react';
import Link from 'next/link';

const dashboardPages = [
  { name: 'Dashboard', slug: 'dashboard' },
  { name: 'Insights', slug: 'insights' },
  { name: 'Portfolio', slug: 'portfolio' },
  { name: 'News', slug: 'news' },
  // Add more dashboard pages if needed
];

const SideNavigation = () => {
  return (
    <nav>
      <ul>
        {dashboardPages.map((page) => (
          <li key={page.slug}>
            <Link href={`/${page.slug}`}>
              <a>{page.name}</a>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default SideNavigation;
