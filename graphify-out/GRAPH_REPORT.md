# Graph Report - mcp-home-demo  (2026-12-17)

## Corpus Check
- 9 files · ~1,126,385 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2323 nodes · 5327 edges · 109 communities (56 shown, 46 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 339 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85b64faa`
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
- .intersectMeshes
- ws
- Ne
- Ce
- .copy
- le
- MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub
- it
- media-cache-manager.js
- three.min.js
- .update
- .multiplyScalar
- media-compressor.js
- Lt
- gt
- At
- constructor
- vt
- St
- vercel.json
- load
- sn
- .setAttribute
- sw.js
- Lc
- copy
- bt
- mi
- Wn
- xc
- pt
- ya
- yc
- parseObject
- .applyMatrix4
- jc
- tn
- update
- eh
- nc
- se
- yt
- _allocateTargets
- .toJSON
- bl
- nl
- en
- .constructor
- dl
- Kn
- jt
- .normalize
- .dispatchEvent
- Xe
- .fromArray
- be
- Mh
- ml
- yo
- la
- en
- Na
- ._update
- ls
- .x
- zl
- .distanceTo
- re
- gr
- e
- .rotateOnAxis
- Jr
- fl
- q
- ge
- fa
- ia
- ys
- .addAttribute
- pl
- mo
- rh
- bind
- .fromJSON
- ic
- .getRenderList
- Yl
- ms
- qo
- ol
- Zc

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
- `ws()` --indirect_call--> `L()`  [INFERRED]
  js/vendor/three.min.js → js/ogl.js
- `et()` --indirect_call--> `S()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js
- `et()` --indirect_call--> `Y()`  [INFERRED]
  js/ogl.js → js/vendor/three.min.js

## Import Cycles
- None detected.

## Communities (109 total, 46 thin omitted)

### Community 0 - "webgl-backgrounds.js"
Cohesion: 0.06
Nodes (63): buildStrandsPalette(), easePower2InOut(), flushResumeCallbacks(), getOptimizedDPR(), getTargetBgFps(), hexToRgb(), hexToRgbArr(), initAcidSquares() (+55 more)

### Community 1 - "_"
Cohesion: 0.03
Nodes (50): _, ae(), at, bs(), bt(), ce(), ct(), dt (+42 more)

### Community 3 - "app.js"
Cohesion: 0.06
Nodes (53): applyBackground(), applyHashRoute(), BG_TITLES, closeDockerLogsModal(), DemoSimulationEngine, fetchContainerLogs(), fetchDockerTelemetry(), fetchGlancesTelemetry() (+45 more)

### Community 4 - "U"
Cohesion: 0.05
Nodes (15): ai(), di(), fi(), gi(), hi(), ii(), li(), mi() (+7 more)

### Community 5 - "ar"
Cohesion: 0.16
Nodes (3): ar, dr(), pr()

### Community 6 - "K"
Cohesion: 0.13
Nodes (4): br, K, kr, nr

### Community 7 - "W"
Cohesion: 0.06
Nodes (14): bi(), Fs(), _i(), on, pn, pt, rn, Si() (+6 more)

### Community 8 - "tn"
Cohesion: 0.14
Nodes (7): fr(), A(), E(), m(), p(), ns(), tn

### Community 9 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 10 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 12 - "ws"
Cohesion: 0.13
Nodes (14): C(), oi(), r(), J(), uh(), M(), ws(), At() (+6 more)

### Community 14 - "Ce"
Cohesion: 0.12
Nodes (3): Ce, Ql, sh

### Community 15 - ".copy"
Cohesion: 0.06
Nodes (16): er, he(), Ie(), ke, Lt, Ne(), or, Ot (+8 more)

### Community 17 - "MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub"
Cohesion: 0.22
Nodes (8): 🏗️ Arquitetura de Serviços Demonstrada, 👤 Autor & Engenharia, ☁️ Deploy Imediato na Vercel, 🌟 Destaques do Projeto, 🚀 Execução Local Rápida, MCP OS // Virtual Cloud Infrastructure & Live Telemetry Hub, 🚀 Portfolio Demo Edition — Enterprise Software Engineering, 🕹️ Serviços e Placeholders Integrados

### Community 18 - "it"
Cohesion: 0.14
Nodes (4): Ds(), it, St, ui()

### Community 19 - "media-cache-manager.js"
Cohesion: 0.36
Nodes (11): checkIntegrity(), forceFullResync(), _formatSpeed(), getClient(), init(), initNetworkSaverWidget(), notifyNewMediaCached(), preloadMediaUrls() (+3 more)

### Community 20 - "three.min.js"
Cohesion: 0.04
Nodes (33): bi(), bs, $c(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), $h(), Hi() (+25 more)

### Community 21 - ".update"
Cohesion: 0.16
Nodes (4): cs, is, rr, Ys()

### Community 22 - ".multiplyScalar"
Cohesion: 0.10
Nodes (3): S(), A(), ht()

### Community 23 - "media-compressor.js"
Cohesion: 0.43
Nodes (4): _audioBufferToWav(), compressAudio(), compressImage(), processForUpload()

### Community 25 - "gt"
Cohesion: 0.14
Nodes (28): j(), L(), tt(), ds(), F(), G(), k(), V() (+20 more)

### Community 26 - "At"
Cohesion: 0.06
Nodes (4): pe, xe(), At, fe

### Community 27 - "constructor"
Cohesion: 0.20
Nodes (23): constructor(), d(), u(), y(), gi(), ka(), v(), c() (+15 more)

### Community 30 - "vercel.json"
Cohesion: 0.33
Nodes (5): cleanUrls, headers, rewrites, $schema, trailingSlash

### Community 31 - "load"
Cohesion: 0.16
Nodes (8): bindSkeletons(), cl, load(), parse(), parseAnimations(), parseSkeletons(), pc, rc

### Community 32 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 33 - ".setAttribute"
Cohesion: 0.16
Nodes (6): ca, Da, v(), mn, i(), yn()

### Community 35 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 36 - "copy"
Cohesion: 0.07
Nodes (9): _e(), copy(), ec, qn, _s(), n(), _sceneToCubeUV(), updateMatrixWorld() (+1 more)

### Community 37 - "bt"
Cohesion: 0.05
Nodes (11): Aa, bt, ct(), es(), li(), ns(), qc, Ra (+3 more)

### Community 38 - "mi"
Cohesion: 0.22
Nodes (5): mi(), f(), m(), y(), x()

### Community 42 - "ya"
Cohesion: 0.09
Nodes (19): Ah, ao(), co(), eo(), fh, hh, ho(), io() (+11 more)

### Community 44 - "parseObject"
Cohesion: 0.18
Nodes (4): $l, parseObject(), Vs, Wl

### Community 45 - ".applyMatrix4"
Cohesion: 0.16
Nodes (4): ri(), ai, Ea(), h()

### Community 47 - "tn"
Cohesion: 0.05
Nodes (9): bo, dt(), $e(), is(), Ke(), Qe(), ss(), tn (+1 more)

### Community 48 - "update"
Cohesion: 0.09
Nodes (20): ci, dispose(), ei, s(), fi(), gn(), i(), a() (+12 more)

### Community 53 - "_allocateTargets"
Cohesion: 0.15
Nodes (15): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), Et, fromCubemap(), fromEquirectangular(), fromScene() (+7 more)

### Community 54 - ".toJSON"
Cohesion: 0.12
Nodes (4): ac, r(), sc, tc

### Community 57 - "nl"
Cohesion: 0.10
Nodes (3): il(), Ll, nl

### Community 58 - "en"
Cohesion: 0.13
Nodes (5): en, Ga, Si(), ti, wh()

### Community 59 - ".constructor"
Cohesion: 0.08
Nodes (5): clone(), hs, kl, us(), w()

### Community 61 - "Kn"
Cohesion: 0.11
Nodes (4): fs, Jl, Kn, vl()

### Community 63 - ".normalize"
Cohesion: 0.08
Nodes (9): v(), ji(), kt(), mr, tr, R(), Ut(), we() (+1 more)

### Community 64 - ".dispatchEvent"
Cohesion: 0.17
Nodes (3): Re(), ts(), v()

### Community 65 - "Xe"
Cohesion: 0.09
Nodes (8): _a, cs, Do, fo(), go, Rs, Xe(), zo

### Community 66 - ".fromArray"
Cohesion: 0.11
Nodes (9): t(), hl, l(), o(), ii, parseImages(), parseTextures(), sl (+1 more)

### Community 67 - "be"
Cohesion: 0.16
Nodes (8): be(), gt, nn(), l(), Se(), zr, h(), l()

### Community 73 - "Na"
Cohesion: 0.18
Nodes (5): Ba, Ko, Na, _o, to()

### Community 75 - "._update"
Cohesion: 0.14
Nodes (3): jo, wo, xo

### Community 78 - "zl"
Cohesion: 0.24
Nodes (3): n(), parseShapes(), zl

### Community 79 - ".distanceTo"
Cohesion: 0.16
Nodes (3): setFromCamera(), b(), xs

### Community 82 - "e"
Cohesion: 0.16
Nodes (9): ze, br(), i(), er(), je, jn(), n(), e() (+1 more)

### Community 84 - "Jr"
Cohesion: 0.22
Nodes (7): Vr(), Jr(), kr(), nr(), qr(), vr(), zr()

### Community 94 - "mo"
Cohesion: 0.38
Nodes (3): mo(), l(), po

### Community 96 - "bind"
Cohesion: 0.50
Nodes (3): bind(), getValue(), setValue()

### Community 112 - "ol"
Cohesion: 0.12
Nodes (7): oc, ol, parseGeometries(), setTexturePath(), uc, ul, vc

## Knowledge Gaps
- **51 isolated node(s):** `DemoSimulationEngine`, `state`, `WEBGL_SHADERS`, `BG_TITLES`, `GALLERIES` (+46 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 673 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_` connect `_` to `webgl-backgrounds.js`, `ks`, `U`, `ar`, `K`, `W`, `tn`, `.z`, `V`, `.intersectMeshes`, `.copy`, `le`, `it`, `.update`, `At`, `copy`, `.applyMatrix4`, `.normalize`, `.dispatchEvent`, `be`, `en`, `.x`, `gr`, `e`, `.rotateOnAxis`, `Jr`, `q`, `.addAttribute`, `.getRenderList`?**
  _High betweenness centrality (0.368) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `three.min.js`, `.multiplyScalar`, `Lt`, `gt`, `constructor`, `vt`, `St`, `load`, `.setAttribute`, `copy`, `bt`, `mi`, `.applyMatrix4`, `tn`, `update`, `se`, `_allocateTargets`, `.normalize`, `.dispatchEvent`, `Xe`, `.fromArray`, `yo`, `.distanceTo`, `ia`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Why does `R()` connect `.normalize` to `_`, `ws`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Are the 21 inferred relationships involving `ws()` (e.g. with `L()` and `R()`) actually correct?**
  _`ws()` has 21 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DemoSimulationEngine`, `state`, `WEBGL_SHADERS` to the rest of the system?**
  _51 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `webgl-backgrounds.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06302521008403361 - nodes in this community are weakly interconnected._
- **Should `_` be split into smaller, more focused modules?**
  _Cohesion score 0.03320599471054952 - nodes in this community are weakly interconnected._