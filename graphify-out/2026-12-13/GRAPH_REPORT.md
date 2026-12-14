# Graph Report - mcp-home-demo  (2026-12-08)

## Corpus Check
- 8 files · ~1,104,667 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 717 nodes · 1397 edges · 38 communities (26 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87cbc6cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- ks
- app.js
- U
- ar
- q
- it
- tn
- .z
- V
- .intersectMeshes
- zt
- pt
- ke
- .copy
- le
- MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub
- sr
- media-cache-manager.js
- .addAttribute
- .update
- .sub
- media-compressor.js
- ct
- W
- zs
- vt
- .constructor
- .draw
- vercel.json
- Fs
- oe
- ue
- sw.js
- rr
- .multiply
- ji

## God Nodes (most connected - your core abstractions)
1. `_` - 208 edges
2. `requestAnimationFrame()` - 42 edges
3. `U` - 35 edges
4. `V` - 33 edges
5. `getOptimizedDPR()` - 31 edges
6. `resize()` - 29 edges
7. `ks` - 25 edges
8. `tn` - 23 edges
9. `W` - 19 edges
10. `sr()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `j()` --indirect_call--> `v()`  [INFERRED]
  js/ogl.js → js/ogl.js  _Bridges community 18 → community 28_
- `he()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 15_
- `ke` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 14_
- `sr()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 18_
- `R()` --calls--> `_`  [EXTRACTED]
  js/ogl.js → js/ogl.js  _Bridges community 1 → community 28_

## Import Cycles
- None detected.

## Communities (38 total, 12 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (60): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+52 more)

### Community 1 - "_"
Cohesion: 0.04
Nodes (41): _, ae(), at, bs(), ce(), dt, Ei, Et (+33 more)

### Community 2 - "ks"
Cohesion: 0.09
Nodes (4): ci(), ge(), ks, me()

### Community 3 - "app.js"
Cohesion: 0.06
Nodes (53): applyBackground(), applyHashRoute(), BG_TITLES, closeDockerLogsModal(), DemoSimulationEngine, fetchContainerLogs(), fetchDockerTelemetry(), fetchGlancesTelemetry() (+45 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (15): ai(), di(), gi(), hi(), ii(), li(), mi(), ni() (+7 more)

### Community 5 - "ar"
Cohesion: 0.08
Nodes (7): ar, dr(), kt(), mr, pr(), Ut(), yr

### Community 6 - "q"
Cohesion: 0.05
Nodes (13): As(), br, en, gr, K, kr, nr, q (+5 more)

### Community 7 - "it"
Cohesion: 0.14
Nodes (3): Ds(), it, St

### Community 8 - "tn"
Cohesion: 0.14
Nodes (7): fr(), A(), E(), m(), p(), ns(), tn

### Community 9 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 10 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 11 - ".intersectMeshes"
Cohesion: 0.17
Nodes (3): cr, Ee(), ki()

### Community 12 - "zt"
Cohesion: 0.11
Nodes (11): be(), gt, Ie(), Ne(), nn(), or, rn, l() (+3 more)

### Community 13 - "pt"
Cohesion: 0.12
Nodes (7): bi(), _i(), pt, Se(), Si(), Ti(), vi()

### Community 14 - "ke"
Cohesion: 0.15
Nodes (4): er, ke, we(), xe()

### Community 15 - ".copy"
Cohesion: 0.17
Nodes (4): he(), Ot, ri(), ye()

### Community 17 - "MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub"
Cohesion: 0.22
Nodes (8): 🏗️ Arquitetura de Serviços Demonstrada, 👤 Autor & Engenharia, ☁️ Deploy Imediato na Vercel, 🌟 Destaques do Projeto, 🚀 Execução Local Rápida, MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub, 🚀 Portfolio Demo Edition — Enterprise Software Engineering, 🕹️ Serviços e Placeholders Integrados

### Community 18 - "sr"
Cohesion: 0.19
Nodes (8): sr(), C(), et(), j(), L(), N(), tt(), xs()

### Community 19 - "media-cache-manager.js"
Cohesion: 0.36
Nodes (11): checkIntegrity(), forceFullResync(), _formatSpeed(), getClient(), init(), initNetworkSaverWidget(), notifyNewMediaCached(), preloadMediaUrls() (+3 more)

### Community 23 - "media-compressor.js"
Cohesion: 0.43
Nodes (4): _audioBufferToWav(), compressAudio(), compressImage(), processForUpload()

### Community 24 - "ct"
Cohesion: 0.29
Nodes (3): ct(), fi(), ve

### Community 25 - "W"
Cohesion: 0.25
Nodes (3): on, un, W

### Community 26 - "zs"
Cohesion: 0.33
Nodes (3): bt(), Tt(), zs

### Community 27 - "vt"
Cohesion: 0.33
Nodes (3): Es(), Ms(), vt()

### Community 28 - ".constructor"
Cohesion: 0.40
Nodes (3): v(), tr, R()

### Community 30 - "vercel.json"
Cohesion: 0.33
Nodes (5): cleanUrls, headers, rewrites, $schema, trailingSlash

## Knowledge Gaps
- **50 isolated node(s):** `DemoSimulationEngine`, `state`, `WEBGL_SHADERS`, `BG_TITLES`, `GALLERIES` (+45 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 184 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `ks`, `U`, `ar`, `q`, `it`, `tn`, `.z`, `V`, `.intersectMeshes`, `zt`, `pt`, `ke`, `.copy`, `le`, `sr`, `.addAttribute`, `.update`, `.sub`, `ct`, `W`, `zs`, `vt`, `.constructor`, `.draw`, `Fs`, `oe`, `ue`, `rr`, `.multiply`, `ji`?**
  _High betweenness centrality (0.611) - this node is a cross-community bridge._
- **Why does `V` connect `V` to `webgl-backgrounds.js`, `_`, `ar`, `ji`, `.intersectMeshes`, `zt`, `.copy`, `sr`, `.update`, `.sub`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `ks` connect `ks` to `webgl-backgrounds.js`, `_`, `q`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **What connects `DemoSimulationEngine`, `state`, `WEBGL_SHADERS` to the rest of the system?**
  _50 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06413730803974707 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.041742286751361164 - nodes in this community are weakly interconnected._
- **Should `ks` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._