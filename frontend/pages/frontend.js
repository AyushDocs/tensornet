export default function FrontendPage() {
  return (
    <>
      <h1>Frontend Architecture</h1>
      <p>
        This educational site is a <strong>statically exported Next.js</strong> application.
        Every page is pre-rendered at build time into HTML + JS — no server or API needed to serve it.
      </p>

      <div className="highlight">
        <strong>No Python backend.</strong> The data points in the charts are hardcoded from
        our simulation runs. This keeps deployment trivial: any static host (GitHub Pages, Vercel,
        Netlify, S3) can serve the site.
      </div>

      <h2>Tech stack</h2>
      <table style={tableStyle}>
        <thead>
          <tr><th style={thStyle}>Layer</th><th style={thStyle}>Choice</th><th style={thStyle}>Why</th></tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>Framework</td><td style={tdStyle}>Next.js (Pages Router)</td><td style={tdStyle}>Simple file-based routing, built-in static export</td></tr>
          <tr><td style={tdStyle}>UI</td><td style={tdStyle}>React (inline JSX)</td><td style={tdStyle}>No extra dependencies, one-file components</td></tr>
          <tr><td style={tdStyle}>Charts</td><td style={tdStyle}>Recharts</td><td style={tdStyle}>Pure React chart library, composable with JSX</td></tr>
          <tr><td style={tdStyle}>Styling</td><td style={tdStyle}>Inline styles + CSS-in-JS</td><td style={tdStyle}>Zero build config, co-located with components</td></tr>
          <tr><td style={tdStyle}>Build</td><td style={tdStyle}><code>next build && next export</code></td><td style={tdStyle}>Produces a static <code>out/</code> directory</td></tr>
        </tbody>
      </table>

      <h2>Project structure</h2>
      <p>
        The frontend files are organized under the <code>frontend/</code> directory:
      </p>
      <ul>
        <li><code>pages/</code> — each React file corresponds to a route (e.g., <code>mps.js</code> maps to <code>/mps</code>).</li>
        <li><code>components/Layout.js</code> — manages the sidebar layout, styling, and global theme.</li>
        <li><code>next.config.js</code> — configures the Next.js static export settings.</li>
      </ul>
      <p>
        For the full project structure and files, see the <a href="https://github.com/AyushDocs/tensornet/tree/main/frontend" target="_blank" rel="noopener noreferrer">frontend source directory on GitHub</a>.
      </p>

      <h2>Layout & navigation</h2>
      <p>
        Every page wraps in a <code>&lt;Layout&gt;</code> component that provides:
      </p>
      <ul>
        <li>A <strong>fixed sidebar</strong> with links to all pages</li>
        <li><strong>Global CSS</strong> injected via a <code>&lt;style&gt;</code> tag — dark theme, typography, code blocks</li>
        <li>A <strong>content area</strong> with constrained width (860px) for readability</li>
      </ul>
      <p>
        The sidebar navigation links and routing paths are configured inside the layout component. You can view the layout configuration in <a href="https://github.com/AyushDocs/tensornet/blob/main/frontend/components/Layout.js" target="_blank" rel="noopener noreferrer">components/Layout.js on GitHub</a>.
      </p>

      <h2>Static export</h2>
      <p>
        Next.js's <code>output: 'export'</code> mode pre-renders every page at build time. The build process compiles the pages router files into a self-contained static directory, allowing pages to load instantly without a server.
      </p>

      <h2>Charts</h2>
      <p>
        The <a href="/results">Results page</a> uses <a href="https://recharts.org">Recharts</a>, a declarative React charting library, to render the DMRG simulation outputs. The charts are composed using high-level React elements mapping directly to data points.
      </p>

      <p>
        Data is embedded directly in the page source — no fetch calls, no loading states.
        This makes the site fast (instant navigation) and simple to deploy.
      </p>

      <h2>Dark theme</h2>
      <p>
        The design follows <strong>GitHub Dark</strong> colors (<code>#0d1117</code> background,
        <code>#161b22</code> surfaces, <code>#58a6ff</code> accent). Code blocks use a subtle
        border and monospace font. All styles are defined inline in <code>Layout.js</code> —
        no CSS framework, no preprocessor, no build step.
      </p>

      <h2>Running locally</h2>
      <p>
        To run the development server or build the static site locally, follow the instructions in the main project repository README.
      </p>
    </>
  )
}

const tableStyle = {
  width: '100%', borderCollapse: 'collapse',
  margin: '1rem 0', fontSize: '0.9rem',
}

const thStyle = {
  textAlign: 'left', padding: '10px 12px',
  borderBottom: '2px solid #30363d', color: '#e6edf3',
  background: '#161b22',
}

const tdStyle = {
  padding: '10px 12px',
  borderBottom: '1px solid #30363d',
}
