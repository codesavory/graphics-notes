---
layout: home

hero:
  name: "Graphics Notes"
  text: "Graphics + Rust/WASM concept knowledge base"
  tagline: "Twelve concepts taught in conversational walkthroughs during Web-Motion-Grapher development. Built for interview prep."
  actions:
    - theme: brand
      text: Browse by milestone →
      link: /P0-C1-sdf-sphere-marching
    - theme: alt
      text: Browse by topic →
      link: /by-topic

features:
  - icon: 🌐
    title: SDF / ray-marching
    details: How the march loop works, why min() composes, gradient-as-normal, box half-extents, smin blending. Foundational to this engine and to most modern stylized renderers.
    link: /P0-C1-sdf-sphere-marching
  - icon: 💎
    title: BRDF / shading
    details: Disney microfacet BRDF — GGX distribution, Smith height-correlated G (with the double-divide bug to watch for), Schlick Fresnel + F0 derivation, energy conservation.
    link: /M-mat-C1-ggx-distribution
  - icon: 🦀
    title: Rust ↔ Web bridge
    details: wgpu pipeline model, wasm-bindgen architectural rule (one wasm crate), serde-wasm-bindgen for structured data, panic hooks for actually-debuggable wasm.
    link: /P0-C2-wgpu-pipeline-model
  - icon: 🤝
    title: Collaboration / data
    details: Yrs/CRDT for "from day 1" multiplayer-ready state. The transaction/observer pattern that makes single-user code multiplayer-additive later.
    link: /P0-C3-yrs-crdt-basics
---

## Why this exists

Each concept here was taught during a real teaching session — analogy first, then named steps with prose between, worked numerical examples with real values from the codebase, mental-model summaries, and an explain-back question with my actual answer + the judgment it received.

Each concept follows the same shape: opening framing, named steps with prose between, worked numerical examples, mental-model summary, then an explain-back question with my recorded answer.

## How to use this for interview prep

1. **Skim the milestone sidebar** to find the concept you want to brush up on
2. **Read the walkthrough** — the "Step N" prose is the actual teaching
3. **Cover the explain-back answer** and try the question yourself first
4. **Compare your answer** to the one logged below — these were on-the-record passes

Search (top-right or `/`) covers all 12 concepts. Code blocks are syntax-highlighted for Rust, WGSL, TypeScript.
