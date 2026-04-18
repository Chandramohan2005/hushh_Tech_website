import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import { readFileSync } from 'fs'
import { execSync } from 'child_process'

// Read version from package.json at build time
const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'))

// Capture git commit hash at build time for deployment verification
let gitCommitHash = 'unknown'
try {
  gitCommitHash = execSync('git rev-parse --short HEAD').toString().trim()
} catch {
  gitCommitHash = 'unknown'
}

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_TIMESTAMP__: JSON.stringify(new Date().toISOString()),
    __GIT_COMMIT__: JSON.stringify(gitCommitHash),
  },
  plugins: [
    react(),
    mdx({
      // ensure MDX compiles to React JSX
      jsxImportSource: 'react',
      providerImportSource: '@mdx-js/react',
      remarkPlugins: [remarkFrontmatter, remarkGfm],
      rehypePlugins: [rehypeSlug],
      // optional: treat .md files as MDX too
      // format: 'detect'
    }),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2017',
    chunkSizeWarningLimit: 2000,
    // Security: Strip ALL console statements in production builds
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.warn', 'console.info', 'console.debug'],
        // Additional compression
        passes: 2,
        unsafe_math: true,
      },
      format: {
        comments: false,
      },
    },
    rollupOptions: {
      output: {
        // Split heavy vendors into separate cacheable chunks
        manualChunks(id) {
          // React core — tiny, keep together
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          // React Router
          if (id.includes('node_modules/react-router')) {
            return 'vendor-router';
          }
          // Chakra UI + Emotion (very large)
          if (id.includes('@chakra-ui') || id.includes('@emotion')) {
            return 'vendor-chakra';
          }
          // Framer Motion
          if (id.includes('framer-motion')) {
            return 'vendor-framer';
          }
          // Ant Design / Antd (large)
          if (id.includes('node_modules/antd') || id.includes('@ant-design')) {
            return 'vendor-antd';
          }
          // Recharts / D3
          if (id.includes('recharts') || id.includes('d3-')) {
            return 'vendor-charts';
          }
          // Supabase
          if (id.includes('@supabase')) {
            return 'vendor-supabase';
          }
          // All other node_modules go into a shared vendor chunk
          if (id.includes('node_modules')) {
            return 'vendor-misc';
          }
        },
      },
    },
  },
  server: {
    proxy: {
      // Forward API calls to the serverless host in dev (vercel dev runs on 3000 by default)
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        bypass: (req, _res, _options) => {
          // Do not proxy internal shared model imports so Vite can handle them natively
          if (req.url && req.url.includes('/api/shared/')) {
            return req.url;
          }
        }
      },
    },
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.mdx'],
  },
})
