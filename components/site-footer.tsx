import Link from 'next/link';

const footerNav = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: 'https://www.linkedin.com/company/ramply' }
    ]
  },
  {
    title: 'Platform',
    links: [
      { label: 'Platform overview', href: '#platform' },
      { label: 'Customer stories', href: '#stories' },
      { label: 'Pricing', href: '#services' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Tool library', href: '/tools' },
      { label: 'Status', href: 'https://status.ramply.com' },
      { label: 'Privacy', href: '/privacy' }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-meta">
            <span className="tag" style={{ fontWeight: 600 }}>
              Ramply
            </span>
            <p>
              Ramply is the revenue operations operating system. We connect your go-to-market stack, surface the moments that
              matter, and orchestrate action across the entire lifecycle.
            </p>
          </div>
          {footerNav.map((section) => (
            <div key={section.title} className="footer-nav">
              <span>{section.title}</span>
              {section.links.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ramply. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
