import { defineConfig } from 'vitepress'

// Graphics Notes — VitePress config for a public knowledge base.
//
// The site root IS the repo root. Markdown files (P0-C1-*, M-mat-C1-*, etc.)
// sit alongside this config; VitePress reads them as pages directly.

export default defineConfig({
  title: 'Graphics Notes',
  description: 'Real-time graphics + Rust/WebAssembly concept walkthroughs — SDF rendering, Disney BRDF, wgpu, wasm-bindgen, CRDTs',
  // Set base for GitHub Pages deploy under https://<user>.github.io/graphics-notes/
  base: process.env.GITHUB_PAGES === 'true' ? '/graphics-notes/' : '/',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'Graphics Notes',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'By Topic', link: '/by-topic' },
    ],

    sidebar: [
      {
        text: 'Foundations',
        collapsed: false,
        items: [
          { text: 'SDF sphere marching', link: '/P0-C1-sdf-sphere-marching' },
          { text: 'wgpu pipeline model', link: '/P0-C2-wgpu-pipeline-model' },
          { text: 'Yrs / CRDT basics', link: '/P0-C3-yrs-crdt-basics' },
          { text: 'wasm-bindgen bridge', link: '/P0-C4-wasm-bindgen-bridge' },
        ],
      },
      {
        text: 'WASM ecosystem',
        collapsed: false,
        items: [
          { text: 'serde-wasm-bindgen', link: '/S1-serde-wasm-bindgen' },
          { text: 'console_error_panic_hook', link: '/S2-console-error-panic-hook' },
        ],
      },
      {
        text: 'SDF composition',
        collapsed: false,
        items: [
          { text: 'SDF composition', link: '/M2-C1-sdf-composition' },
          { text: 'Central-difference normals', link: '/M2-C2-central-difference-normals' },
          { text: 'Box half-extents', link: '/M2-C3-box-half-extents' },
        ],
      },
      {
        text: 'Disney BRDF',
        collapsed: false,
        items: [
          { text: 'GGX distribution (D)', link: '/M-mat-C1-ggx-distribution' },
          { text: 'Smith height-correlated G', link: '/M-mat-C2-smith-height-correlated' },
          { text: 'Schlick Fresnel + F0', link: '/M-mat-C3-schlick-fresnel' },
        ],
      },
    ],

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 1 },
          },
        },
      },
    },

    footer: {
      message: 'Conversational walkthroughs of real-time graphics + Rust/WASM concepts.',
      copyright: 'Notes by Suriya Dakshina Murthy · interview-prep mode',
    },
  },

  markdown: {
    lineNumbers: false,
    theme: { light: 'github-light', dark: 'github-dark' },
    languages: [
      'rust', 'wgsl', 'typescript', 'javascript', 'bash', 'toml',
    ],
  },
})
