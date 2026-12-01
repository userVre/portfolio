import type { NextConfig } from 'next'

const nextConfig: NextConfig = { output: 'export', trailingSlash: true, experimental: { cpus: 1, webpackBuildWorker: false } }
export default nextConfig
