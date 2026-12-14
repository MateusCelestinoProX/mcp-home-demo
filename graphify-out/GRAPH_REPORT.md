# Graph Report - mcp-home-demo  (2026-12-14)

## Corpus Check
- 9 files · ~1,125,833 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2320 nodes · 5315 edges · 115 communities (55 shown, 53 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 339 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7e684db`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- webgl-backgrounds.js
- _
- ks
- app.js
- U
- ar
- K
- W
- tn
- .z
- V
- ke
- zt
- pt
- Ce
- .copy
- le
- MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub
- sr
- media-cache-manager.js
- three.min.js
- .update
- .multiplyScalar
- media-compressor.js
- Lt
- ws
- At
- constructor
- vt
- St
- vercel.json
- e
- sn
- .setAttribute
- sw.js
- Lc
- updateMatrixWorld
- .constructor
- update
- copy
- xc
- pt
- no
- yc
- parseObject
- .applyMatrix4
- jc
- tn
- pi
- eh
- nc
- se
- yt
- Wn
- .toJSON
- .getX
- bl
- nl
- en
- us
- .fromJSON
- Kn
- jt
- mr
- .dispatchEvent
- Xe
- ct
- be
- ya
- ml
- yo
- .fromArray
- en
- Na
- wo
- ls
- .x
- zl
- .distanceTo
- ec
- gr
- _s
- as
- qc
- fl
- q
- Ll
- .setHSL
- ia
- .updateProjectionMatrix
- Rl
- mo
- rh
- bind
- el
- ic
- .getRenderList
- ms
- qo
- ss
- vl
- .copyLinearToSRGB
- fo
- .convertSRGBToLinear
- rc
- uc
- Zc
- fn

## God Nodes (most connected - your core abstractions)
1. `_` - 208 edges
2. `Lt` - 135 edges
3. `copy()` - 128 edges
4. `vt` - 90 edges
5. `ws()` - 70 edges
6. `tn` - 65 edges
7. `St` - 60 edges
8. `Ce` - 59 edges
9. `sn` - 53 edges
10. `se` - 49 edges

## Surprising Connections (you probably didn't know these)
- `xi()` --indirect_call--> `f()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `ws()` --indirect_call--> `R()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `j()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `gt()` --indirect_call--> `j()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `et()` --indirect_call--> `S()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js

## Import Cycles
- None detected.

## Communities (115 total, 53 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (61): gt, buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity() (+53 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (50): _, ae(), at, bs(), bt(), ce(), ct(), dt (+42 more)

### Community 3 - "app.js"
Cohesion: 0.06
Nodes (53): applyBackground(), applyHashRoute(), BG_TITLES, closeDockerLogsModal(), DemoSimulationEngine, fetchContainerLogs(), fetchDockerTelemetry(), fetchGlancesTelemetry() (+45 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (16): ai(), di(), fi(), gi(), hi(), ii(), li(), mi() (+8 more)

### Community 5 - "ar"
Cohesion: 0.13
Nodes (4): ar, dr(), pr(), _r

### Community 6 - "K"
Cohesion: 0.13
Nodes (4): br, K, kr, nr

### Community 7 - "W"
Cohesion: 0.08
Nodes (9): Ds(), Fs(), it, on, pn, rr, un, W (+1 more)

### Community 8 - "tn"
Cohesion: 0.14
Nodes (7): fr(), A(), E(), m(), p(), ns(), tn

### Community 9 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 10 - "V"
Cohesion: 0.09
Nodes (4): De(), ji(), qi(), V

### Community 11 - "ke"
Cohesion: 0.10
Nodes (5): cr, er, ke, ki(), we()

### Community 12 - "zt"
Cohesion: 0.24
Nodes (4): Ie(), Ne(), or, zt

### Community 13 - "pt"
Cohesion: 0.11
Nodes (7): bi(), _i(), pt, Si(), Ti(), vi(), zi()

### Community 14 - "Ce"
Cohesion: 0.08
Nodes (5): Ee(), Te(), xe(), Ce, sh

### Community 15 - ".copy"
Cohesion: 0.13
Nodes (5): he(), Lt, Ot, ur(), ye()

### Community 17 - "MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub"
Cohesion: 0.22
Nodes (8): 🏗️ Arquitetura de Serviços Demonstrada, 👤 Autor & Engenharia, ☁️ Deploy Imediato na Vercel, 🌟 Destaques do Projeto, 🚀 Execução Local Rápida, MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub, 🚀 Portfolio Demo Edition — Enterprise Software Engineering, 🕹️ Serviços e Placeholders Integrados

### Community 18 - "sr"
Cohesion: 0.11
Nodes (10): v(), sr(), C(), et(), j(), N(), xs(), St (+2 more)

### Community 19 - "media-cache-manager.js"
Cohesion: 0.36
Nodes (11): checkIntegrity(), forceFullResync(), _formatSpeed(), getClient(), init(), initNetworkSaverWidget(), notifyNewMediaCached(), preloadMediaUrls() (+3 more)

### Community 20 - "three.min.js"
Cohesion: 0.03
Nodes (40): Vr(), bi(), bs, $c(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), er() (+32 more)

### Community 22 - ".multiplyScalar"
Cohesion: 0.05
Nodes (7): S(), A(), ht(), Ne, re, setDirection(), setFromCamera()

### Community 23 - "media-compressor.js"
Cohesion: 0.43
Nodes (4): _audioBufferToWav(), compressAudio(), compressImage(), processForUpload()

### Community 25 - "ws"
Cohesion: 0.08
Nodes (40): L(), tt(), dispose(), ds(), G(), k(), V(), s() (+32 more)

### Community 26 - "At"
Cohesion: 0.05
Nodes (5): pe, At, F(), fe, ge

### Community 27 - "constructor"
Cohesion: 0.13
Nodes (32): ze, br(), constructor(), d(), u(), i(), y(), t() (+24 more)

### Community 30 - "vercel.json"
Cohesion: 0.33
Nodes (5): cleanUrls, headers, rewrites, $schema, trailingSlash

### Community 31 - "e"
Cohesion: 0.10
Nodes (19): bindSkeletons(), cl, hl, il(), load(), oc, ol, or() (+11 more)

### Community 32 - "sn"
Cohesion: 0.05
Nodes (10): an, cn, dn, hn, ln, on, pn, sn (+2 more)

### Community 33 - ".setAttribute"
Cohesion: 0.11
Nodes (10): ca, co(), Da, v(), gn(), o(), v(), mn (+2 more)

### Community 35 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 36 - "updateMatrixWorld"
Cohesion: 0.14
Nodes (4): _e(), qn, _sceneToCubeUV(), updateMatrixWorld()

### Community 37 - ".constructor"
Cohesion: 0.06
Nodes (7): Aa, bt, li(), Ra, rt, Tt, Mt()

### Community 38 - "update"
Cohesion: 0.09
Nodes (15): z(), fi(), mi(), f(), m(), y(), oi(), V() (+7 more)

### Community 39 - "copy"
Cohesion: 0.10
Nodes (7): copy(), hs, Rs, sc, w(), Vs, b()

### Community 42 - "no"
Cohesion: 0.12
Nodes (13): ao(), eo(), ho(), io(), ja(), no(), oo(), pc (+5 more)

### Community 44 - "parseObject"
Cohesion: 0.09
Nodes (7): fa, gs, $l, parseObject(), ta, tc, Wl

### Community 45 - ".applyMatrix4"
Cohesion: 0.15
Nodes (3): ri(), ai, h()

### Community 48 - "pi"
Cohesion: 0.10
Nodes (11): ci, ei, ii, ni, parseTextures(), pi(), p(), Si() (+3 more)

### Community 53 - "Wn"
Cohesion: 0.13
Nodes (16): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), Et, fromCubemap(), fromEquirectangular(), fromScene() (+8 more)

### Community 54 - ".toJSON"
Cohesion: 0.12
Nodes (3): ac, Al, r()

### Community 59 - "us"
Cohesion: 0.16
Nodes (5): clone(), kl, Ql, us(), b()

### Community 60 - ".fromJSON"
Cohesion: 0.12
Nodes (3): dl, parseShapes(), pl

### Community 61 - "Kn"
Cohesion: 0.14
Nodes (3): fs, Kn, Yl

### Community 63 - "mr"
Cohesion: 0.15
Nodes (4): kt(), mr, Ut(), yr

### Community 64 - ".dispatchEvent"
Cohesion: 0.14
Nodes (4): Re(), ts(), v(), ys

### Community 65 - "Xe"
Cohesion: 0.12
Nodes (6): _a, cs, Do, go, Xe(), zo

### Community 66 - "ct"
Cohesion: 0.15
Nodes (3): ct(), es(), ns()

### Community 67 - "be"
Cohesion: 0.16
Nodes (8): be(), nn(), rn, l(), Se(), zr, h(), l()

### Community 68 - "ya"
Cohesion: 0.14
Nodes (7): Ah, fh, hh, lo(), Mh, uo(), ya

### Community 73 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 75 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 82 - "_s"
Cohesion: 0.25
Nodes (3): Ys(), _s(), n()

### Community 83 - "as"
Cohesion: 0.22
Nodes (3): as(), is(), os()

### Community 89 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

### Community 94 - "mo"
Cohesion: 0.38
Nodes (3): mo(), l(), po

### Community 96 - "bind"
Cohesion: 0.40
Nodes (3): bind(), getValue(), setValue()

## Knowledge Gaps
- **50 isolated node(s):** `DemoSimulationEngine`, `state`, `WEBGL_SHADERS`, `BG_TITLES`, `GALLERIES` (+45 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 672 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `ks`, `U`, `ar`, `K`, `W`, `tn`, `.z`, `V`, `ke`, `zt`, `pt`, `Ce`, `.copy`, `le`, `sr`, `three.min.js`, `.update`, `At`, `constructor`, `updateMatrixWorld`, `.applyMatrix4`, `mr`, `.dispatchEvent`, `be`, `en`, `.x`, `gr`, `_s`, `q`, `.getRenderList`?**
  _High betweenness centrality (0.367) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `sr`, `three.min.js`, `.multiplyScalar`, `Lt`, `constructor`, `vt`, `St`, `e`, `.setAttribute`, `updateMatrixWorld`, `.constructor`, `update`, `copy`, `.applyMatrix4`, `tn`, `nc`, `se`, `Wn`, `.dispatchEvent`, `Xe`, `yo`, `.distanceTo`, `ia`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Why does `R()` connect `sr` to `_`, `ke`, `ws`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DemoSimulationEngine`, `state`, `WEBGL_SHADERS` to the rest of the system?**
  _50 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06167527251864601 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03255813953488372 - nodes in this community are weakly interconnected._