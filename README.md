# Graphics Notes

A knowledge base of conversational walkthroughs covering real-time graphics + Rust/WebAssembly concepts. Each file is a self-contained tutorial: analogy, named steps with prose between, worked numerical examples, a mental-model summary, and an explain-back question with my recorded answer.

The rendered site is built with VitePress. Once GitHub Pages is enabled on this repo, it will be live at **https://codesavory.github.io/graphics-notes/**.

## Topics covered (12 concepts)

**SDF / ray-marching**
- [SDF sphere marching](P0-C1-sdf-sphere-marching.md) — t starts at camera, step by d, hit when d<eps, miss when t>MAX
- [SDF composition](M2-C1-sdf-composition.md) — why `min` works, why "march each separately" doesn't (esp. for smin)
- [Central-difference normals](M2-C2-central-difference-normals.md) — gradient of the SDF field IS the normal
- [Box half-extents](M2-C3-box-half-extents.md) — the parametric handle that makes the `abs(p)` mirror fold work

**Disney BRDF / shading**
- [GGX distribution (D)](M-mat-C1-ggx-distribution.md) — heavy-tailed microfacet NDF, histogram intuition
- [Smith height-correlated G](M-mat-C2-smith-height-correlated.md) — masking/shadowing + the 1/(4·NdotL·NdotV) packaging trick
- [Schlick Fresnel + F0](M-mat-C3-schlick-fresnel.md) — why dielectric rims are dramatic and metallic rims are subtle

**Web / wasm / Rust ecosystem**
- [wgpu pipeline model](P0-C2-wgpu-pipeline-model.md) — Device / Queue / Surface / Pipeline / BindGroup; the startup-vs-per-frame split
- [wasm-bindgen bridge](P0-C4-wasm-bindgen-bridge.md) — single-wasm-crate architecture, one wasm call per frame
- [serde-wasm-bindgen](S1-serde-wasm-bindgen.md) — trait-based design, why `to_value` skips JSON.parse
- [console_error_panic_hook](S2-console-error-panic-hook.md) — stderr→`console.error` redirect

**Collaboration / data model**
- [Yrs / CRDT basics](P0-C3-yrs-crdt-basics.md) — Doc + MapRef + Transactions + Observers

## How to use this

- **Skim the [topic index](by-topic.md)** to find a concept by interview-question shape
- **Read the walkthrough** — the "Step N" prose is the actual teaching
- **Try the explain-back cold** before peeking — there's a Quiz mode toggle in the rendered site that hides the answer sections

## Running locally

```bash
pnpm install
pnpm dev      # opens http://localhost:4173
```

Or build the static site:

```bash
pnpm build    # output at .vitepress/dist/
```
