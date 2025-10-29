import Link from 'next/link';
import { navigation } from '@/lib/data';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" aria-label="Ramply home" className="tag" style={{ fontWeight: 600 }}>
          Ramply
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-links" style={{ gap: '0.75rem' }}>
          <Link href="/contact" style={{ color: 'var(--color-text-muted)' }}>
            Talk to us
          </Link>
          <Link href="#tools" className="button" style={{ padding: '0.6rem 1.1rem' }}>
            Launch console
          </Link>
        </div>
      </div>
    </header>
  );
}
