import React from 'react'

const pages = [
  { path: '/', label: 'Overview' },
  { path: '/mps', label: 'Matrix Product States' },
  { path: '/dmrg', label: 'DMRG Algorithm' },
  { path: '/results', label: 'Results' },
  { path: '/code', label: 'Code' },
  { path: '/frontend', label: 'Frontend' },
]

export default function Layout({ children }) {
  return (
    <div style={layoutStyle}>
      <nav style={sidebarStyle}>
        <h2 style={navTitleStyle}>Tensor Networks</h2>
        <ul style={navListStyle}>
          {pages.map(p => (
            <li key={p.path} style={navItemStyle}>
              <a href={p.path} style={navLinkStyle}>{p.label}</a>
            </li>
          ))}
        </ul>
        <div style={navFooterStyle}>
          <a href="https://github.com/anomalyco/opencode" style={footerLinkStyle}>Built with opencode</a>
        </div>
      </nav>
      <main style={mainStyle}>
        <div style={contentStyle}>
          <div id="math-styles" />
          {children}
        </div>
      </main>
      <style>{globalCss}</style>
    </div>
  )
}

const globalCss = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0d1117; color: #c9d1d9; line-height: 1.7; }
  a { color: #58a6ff; text-decoration: none; }
  a:hover { text-decoration: underline; }
  pre { background: #161b22; border: 1px solid #30363d; border-radius: 6px; padding: 16px; overflow-x: auto; font-size: 14px; }
  code { background: #161b22; padding: 2px 6px; border-radius: 4px; font-size: 0.9em; }
  pre code { background: none; padding: 0; }
  h1 { font-size: 2.2rem; margin: 1.5rem 0 1rem; color: #f0f6fc; }
  h2 { font-size: 1.6rem; margin: 2rem 0 0.8rem; color: #e6edf3; border-bottom: 1px solid #30363d; padding-bottom: 0.3rem; }
  h3 { font-size: 1.25rem; margin: 1.5rem 0 0.5rem; color: #e6edf3; }
  p, li { margin: 0.8rem 0; }
  ul, ol { padding-left: 1.5rem; }
  .highlight { background: #1c2333; border-left: 3px solid #58a6ff; padding: 12px 16px; border-radius: 0 6px 6px 0; margin: 1rem 0; }
  .math { color: #79c0ff; font-family: 'Times New Roman', serif; font-style: italic; }
  img { max-width: 100%; border-radius: 6px; border: 1px solid #30363d; }
`

const layoutStyle = { display: 'flex', minHeight: '100vh' }

const sidebarStyle = {
  width: 260, background: '#161b22', borderRight: '1px solid #30363d',
  padding: '24px 0', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh',
}

const navTitleStyle = { fontSize: '1.1rem', padding: '0 20px 16px', color: '#f0f6fc', borderBottom: '1px solid #30363d' }

const navListStyle = { listStyle: 'none', padding: '16px 0' }

const navItemStyle = { margin: 0 }

const navLinkStyle = {
  display: 'block', padding: '8px 20px', color: '#8b949e', fontSize: '0.9rem',
  transition: 'all 0.15s',
}

const mainStyle = { flex: 1, padding: '40px', maxWidth: 860 }

const contentStyle = { margin: '0 auto' }

const navFooterStyle = { marginTop: 'auto', padding: '16px 20px', borderTop: '1px solid #30363d' }

const footerLinkStyle = { fontSize: '0.8rem', color: '#484f58' }
