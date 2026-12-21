export function classifyPreview(scriptPaths) {
  const paths = [...new Set(scriptPaths)].sort()
  const development = paths.filter(file => file === '/@vite/client' || file === '/@react-refresh' || file.startsWith('/src/'))
  if (development.length) return {
    mode: 'development',
    description: 'Vite development/source UI; not a production or native build capture',
    evidence: development,
  }
  const bundles = paths.filter(file => /^\/assets\/.+-[\w-]{6,}\.js$/.test(file))
  if (bundles.length) return {
    mode: 'production-bundle',
    description: 'Production-bundle browser preview (hashed /assets/ JavaScript, no Vite development markers); not a native capture',
    evidence: bundles,
  }
  return {
    mode: 'unverified',
    description: 'Local browser preview with unverified build mode; not a native capture',
    evidence: paths,
  }
}
