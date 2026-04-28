import type { ReactNode } from 'react';
import styles from './page.module.css';

/**
 * Home Page — /
 *
 * Server Component (default in App Router).
 * Presents project info and links to the available API routes.
 */
export default function HomePage(): ReactNode {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.accent}>testchachenodev1</span>
        </h1>
        <p className={styles.subtitle}>
          Next.js · TypeScript · Clean Architecture
        </p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🚀 REST API</h2>
        <p className={styles.sectionDesc}>
          A fully-wired Users resource is available at <code>/api/users</code>.
        </p>
        <div className={styles.endpointGrid}>
          <Endpoint method="GET"    path="/api/users"         desc="List all users" />
          <Endpoint method="POST"   path="/api/users"         desc="Create a user" />
          <Endpoint method="GET"    path="/api/users/:id"     desc="Get user by ID" />
          <Endpoint method="PATCH"  path="/api/users/:id"     desc="Update a user" />
          <Endpoint method="DELETE" path="/api/users/:id"     desc="Delete a user" />
          <Endpoint method="GET"    path="/api/products"      desc="List all products" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>📦 Screens</h2>
        <p className={styles.sectionDesc}>
          Browse the product catalogue with search, category filter and critical-stock toggle.
        </p>
        <div className={styles.endpointGrid}>
          <Endpoint method="PAGE" path="/inventory" desc="Inventory table (TanStack Table)" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🏛️ Architecture Layers</h2>
        <div className={styles.layerGrid}>
          <Layer
            name="domain/"
            color="#6366f1"
            items={['Entities', 'Value Objects', 'Repository Interfaces', 'Domain Services']}
          />
          <Layer
            name="application/"
            color="#22c55e"
            items={['Use Cases', 'DTOs', 'Mappers', 'Port Interfaces']}
          />
          <Layer
            name="infrastructure/"
            color="#f59e0b"
            items={['Repository Implementations', 'ID Generator', 'Logger', 'DI Container']}
          />
          <Layer
            name="interfaces/"
            color="#ec4899"
            items={['API Route Handlers', 'Response Helpers', 'Input Validation']}
          />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>⚡ Quick Start</h2>
        <pre className={styles.codeBlock}>{`# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check
npm run type-check

# Lint
npm run lint

# Run tests
npm test`}</pre>
      </section>

      <footer className={styles.footer}>
        <p>Built with ❤️ using Next.js 14 &amp; TypeScript</p>
      </footer>
    </main>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Endpoint({
  method,
  path,
  desc,
}: {
  method: string;
  path: string;
  desc: string;
}): ReactNode {
  const methodColors: Record<string, string> = {
    GET: '#22c55e',
    POST: '#6366f1',
    PATCH: '#f59e0b',
    DELETE: '#ef4444',
  };

  return (
    <div className={styles.endpoint}>
      <span className={styles.method} style={{ color: methodColors[method] ?? '#fff' }}>
        {method}
      </span>
      <code className={styles.path}>{path}</code>
      <span className={styles.endpointDesc}>{desc}</span>
    </div>
  );
}

function Layer({
  name,
  color,
  items,
}: {
  name: string;
  color: string;
  items: string[];
}): ReactNode {
  return (
    <div className={styles.layer}>
      <h3 className={styles.layerName} style={{ borderLeftColor: color }}>
        <code>{name}</code>
      </h3>
      <ul className={styles.layerItems}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
