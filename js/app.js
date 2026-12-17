
/* ==============================================================================
   PORTFOLIO DEMO ENGINE — Hiper-Realista, Autônomo & Client-Side
   Permite execução 100% estática na Vercel/Web com simulação ao vivo de SO.
   ============================================================================== */

const USE_LIVE_BACKEND_API = new URLSearchParams(window.location.search).get('api') === 'live';

const DemoSimulationEngine = {
  tickCount: 0,
  baseCpu: 18.4,
  baseRam: 4.28,
  cumulativeRxMb: 184240,
  cumulativeTxMb: 98610,

  getDynamicMetrics() {
    this.tickCount++;
    // Variação fisiológica sutil e realista em onda senoidal + ruído pseudo-aleatório
    const sinFactor = Math.sin(this.tickCount * 0.4) * 3.2;
    const noise = (Math.random() - 0.5) * 1.8;
    const cpuTotal = Math.max(12.5, Math.min(32.0, +(this.baseCpu + sinFactor + noise).toFixed(1)));

    const ramNoise = Math.sin(this.tickCount * 0.2) * 0.14;
    const ramUsed = +(this.baseRam + ramNoise).toFixed(2);
    const ramPct = +((ramUsed / 16.0) * 100).toFixed(1);

    const rxKbs = Math.max(800, Math.floor(1850 + Math.sin(this.tickCount * 0.5) * 650 + (Math.random() * 200)));
    const txKbs = Math.max(400, Math.floor(920 + Math.cos(this.tickCount * 0.5) * 420 + (Math.random() * 150)));

    this.cumulativeRxMb = +(this.cumulativeRxMb + (rxKbs * 2) / 1024).toFixed(1);
    this.cumulativeTxMb = +(this.cumulativeTxMb + (txKbs * 2) / 1024).toFixed(1);

    return {
      cpuTotal,
      ramUsed,
      ramPct,
      rxKbs,
      txKbs
    };
  },

  getHeroViewportStats() {
    const t = this.tickCount;
    return {
      webQps: (2420 + Math.floor(Math.sin(t * 0.45) * 180 + Math.random() * 65)).toLocaleString('en-US'),
      webLat: +(11.4 + Math.cos(t * 0.35) * 1.4 + Math.random() * 0.6).toFixed(1),
      webBadgeLat: Math.max(9, Math.round(13 + Math.sin(t * 0.4) * 2)),
      dockerWorkers: `${8 - (t % 7 === 0 ? 1 : 0)} / 8 THREADS`,
      dockerQueue: `${(t % 5 === 0 ? Math.floor(Math.random() * 3) + 1 : 0)} PENDENTES`,
      dockerBadgeLat: Math.max(6, Math.round(9 + Math.cos(t * 0.5) * 2)),
      dbQps: (5040 + Math.floor(Math.cos(t * 0.4) * 260 + Math.random() * 90)).toLocaleString('en-US'),
      dbBadgeLat: Math.max(1, Math.round(2 + Math.abs(Math.sin(t * 0.3)))),
      autoExec: (14890 + t * 3 + Math.floor(Math.random() * 3)).toLocaleString('en-US'),
      autoBadgeLat: Math.max(12, Math.round(17 + Math.sin(t * 0.35) * 3)),
      secThreats: 142 + Math.floor(t / 4),
      secBadgeLat: Math.max(3, Math.round(4 + Math.abs(Math.cos(t * 0.4))))
    };
  },

  getContainers() {
    const t = this.tickCount;
    const defs = [
      { id: "c1a9e2f4b8d7", name: "seu-servico-web", image: "portfolio/web-app:latest", ports: "0.0.0.0:3000->3000/tcp", baseCpu: 1.4, phase: 0.3, memMb: 210.4, size: "148 MB" },
      { id: "d2b8f3a5c9e1", name: "seu-conteiner-docker", image: "portfolio/api-worker:latest", ports: "0.0.0.0:8080->8080/tcp", baseCpu: 0.9, phase: 0.7, memMb: 145.2, size: "96 MB" },
      { id: "e3c7a4b6d1f2", name: "seu-banco-dados", image: "postgres:16-alpine", ports: "127.0.0.1:5432->5432/tcp", baseCpu: 2.2, phase: 1.1, memMb: 482.0, size: "412 MB" },
      { id: "f4d6b5c7e2a3", name: "seu-cache-redis", image: "redis:7-alpine", ports: "127.0.0.1:6379->6379/tcp", baseCpu: 0.5, phase: 1.5, memMb: 64.8, size: "42 MB" },
      { id: "a5e5c6d8f3b4", name: "sua-automacao-engine", image: "workflow/orchestrator:latest", ports: "127.0.0.1:5678->5678/tcp", baseCpu: 1.1, phase: 1.9, memMb: 320.1, size: "285 MB" },
      { id: "b6f4d7e9a4c5", name: "seu-sentinel-security", image: "security/sentinel-waf:latest", ports: "127.0.0.1:5050->5050/tcp", baseCpu: 0.6, phase: 2.3, memMb: 98.5, size: "74 MB" }
    ];

    return defs.map((c) => {
      const cpuVal = Math.max(0.1, +(c.baseCpu + Math.sin(t * 0.35 + c.phase) * 0.45).toFixed(1));
      const memDyn = +(c.memMb + Math.cos(t * 0.2 + c.phase) * 1.4).toFixed(1);
      const memStr = `${memDyn} MB / 16.0 GB`;
      return {
        id: c.id,
        name: c.name,
        image: c.image,
        status: "Up 14 days (healthy)",
        state: "running",
        health: "healthy",
        ports: c.ports,
        cpu: `${cpuVal}%`,
        cpu_percent: cpuVal,
        mem: memStr,
        mem_str: memStr,
        mem_usage_mb: memDyn,
        memory_usage: memStr,
        memory_percent: +((memDyn / 16384) * 100).toFixed(1),
        size: c.size
      };
    });
  },

  getGlancesTelemetry() {
    const m = this.getDynamicMetrics();
    const containers = this.getContainers();

    const makeCore = (idx, mult) => {
      const total = Math.max(2.0, +(m.cpuTotal * mult + (Math.random() * 2.4 - 1.2)).toFixed(1));
      const user = +(total * 0.69).toFixed(1);
      const system = +(total * 0.25).toFixed(1);
      const iowait = +(Math.max(0.1, total * 0.04)).toFixed(1);
      return { core: idx, total, user, system, iowait };
    };

    const cores = [
      makeCore(0, 0.96),
      makeCore(1, 1.06),
      makeCore(2, 0.94),
      makeCore(3, 1.03)
    ];

    const mounts = [
      {
        mount: "/",
        device: "/dev/nvme0n1p1",
        fstype: "ext4",
        total_gb: 500.0,
        used_gb: 42.6,
        free_gb: 457.4,
        percent: 8.5,
        inodes_total: 32768000,
        inodes_used: 1240000,
        inodes_percent: 3.8
      },
      {
        mount: "/var/lib/docker",
        device: "/dev/nvme0n1p2",
        fstype: "ext4",
        total_gb: 120.0,
        used_gb: 18.4,
        free_gb: 101.6,
        percent: 15.3,
        inodes_total: 7864320,
        inodes_used: 284120,
        inodes_percent: 3.6
      },
      {
        mount: "/boot/efi",
        device: "/dev/nvme0n1p15",
        fstype: "vfat",
        total_gb: 0.5,
        used_gb: 0.08,
        free_gb: 0.42,
        percent: 16.0,
        inodes_total: 0,
        inodes_used: 0,
        inodes_percent: 0.0
      }
    ];

    const cpuModel = "AMD EPYC 7763 64-Core Processor (4 vCPUs Dedicated)";
    const services = [
      { unit: "nginx.service", name: "Nginx Edge Proxy", desc: "Balanceador TLS 1.3 & Reverse Proxy HTTP/2", port: "80/443", status: "active", active: true },
      { unit: "docker.service", name: "Docker Engine", desc: "Docker Container Runtime Engine v27.3", port: "", status: "active", active: true },
      { unit: "web-portal.service", name: "Seu Serviço Web", desc: "Aplicação Full-Stack & Micro-Frontends", port: "3000", status: "active", active: true },
      { unit: "docker-worker.service", name: "Seu Contêiner Docker", desc: "Worker API Assíncrono em Go/FastAPI", port: "8080", status: "active", active: true },
      { unit: "postgresql.service", name: "Seu Banco de Dados", desc: "PostgreSQL 16 + Redis 7 Cache Cluster", port: "5432", status: "active", active: true },
      { unit: "workflow-engine.service", name: "Sua Automação", desc: "Orquestrador de Pipelines, Filas & Agentes", port: "5678", status: "active", active: true },
      { unit: "sentinel-waf.service", name: "Seu Sentinel WAF", desc: "Firewall eBPF & Defesa Perimetral Zero-Trust", port: "5050", status: "active", active: true },
      { unit: "glances-agent.service", name: "Telemetry Collector", desc: "Streaming Kernel & Sparkline Exporter", port: "61209", status: "active", active: true }
    ];

    return {
      system: {
        os_name: "Linux",
        hostname: "srv-edge-alpha01.demo-cloud.internal",
        platform: "Ubuntu 24.04 LTS · x86_64",
        linux_distro: "Ubuntu 24.04 LTS",
        uptime: "142 days, 8 hours, 34 mins",
        hr_name: "Ubuntu Linux 24.04 LTS",
        cpu_model: cpuModel
      },
      cpu: {
        total: m.cpuTotal,
        user: +(m.cpuTotal * 0.68).toFixed(1),
        system: +(m.cpuTotal * 0.24).toFixed(1),
        iowait: 0.4,
        irq: 0.1,
        steal: 0.0,
        idle: +(100 - m.cpuTotal).toFixed(1),
        load1: +(m.cpuTotal / 40).toFixed(2),
        load5: 0.45,
        load15: 0.41,
        cpucore: 4,
        cpu_model: cpuModel,
        cores,
        context_switches: 148920 + this.tickCount * 1140,
        procs_running: 2,
        procs_blocked: 0
      },
      mem: {
        total_gb: 16.0,
        used_gb: m.ramUsed,
        free_gb: +(16.0 - m.ramUsed).toFixed(2),
        percent: m.ramPct,
        cached_gb: 3.42,
        buffers_gb: 0.68,
        swap_used_gb: 0.18,
        swap_total_gb: 4.0,
        swap_percent: 4.5
      },
      swap: {
        total_gb: 4.0,
        used_gb: 0.18,
        free_gb: 3.82,
        percent: 4.5
      },
      disk: {
        total_gb: 500.0,
        used_gb: 42.6,
        free_gb: 457.4,
        percent: 8.5,
        read_kbs: Math.floor(180 + Math.random() * 80),
        write_kbs: Math.floor(320 + Math.random() * 120),
        mount: "/",
        fs_type: "ext4 (NVMe SSD)",
        mounts
      },
      mounts,
      network: {
        interface: "eth0",
        rx_kbs: m.rxKbs,
        tx_kbs: m.txKbs,
        cumulative_rx_mb: this.cumulativeRxMb,
        cumulative_tx_mb: this.cumulativeTxMb,
        rx_total_gb: +(this.cumulativeRxMb / 1024).toFixed(1),
        tx_total_gb: +(this.cumulativeTxMb / 1024).toFixed(1)
      },
      containers,
      docker_summary: {
        total: containers.length,
        running: containers.length,
        paused: 0,
        stopped: 0
      },
      ports: [
        { port: 443, proto: "TCP", service: "Nginx TLS 1.3 Ingress", stack: "Reverse Proxy · Edge", bind: "0.0.0.0:443", state: "LISTEN", scope: "PUBLICO PROTEGIDO (WAF)", is_local: false },
        { port: 3000, proto: "TCP", service: "Seu Serviço Web", stack: "Next.js 15 · SSR", bind: "127.0.0.1:3000", state: "LISTEN", scope: "ISOLADO (LOOPBACK)", is_local: true },
        { port: 8080, proto: "TCP", service: "Seu Contêiner Docker", stack: "FastAPI / Go Worker", bind: "127.0.0.1:8080", state: "LISTEN", scope: "REDE DOCKER BRIDGE", is_local: true },
        { port: 5432, proto: "TCP", service: "Seu Banco de Dados", stack: "PostgreSQL 16 Primary", bind: "127.0.0.1:5432", state: "LISTEN", scope: "ISOLADO (LOOPBACK)", is_local: true },
        { port: 6379, proto: "TCP", service: "Cache Distribuído", stack: "Redis 7 In-Memory", bind: "127.0.0.1:6379", state: "LISTEN", scope: "ISOLADO (LOOPBACK)", is_local: true },
        { port: 5678, proto: "TCP", service: "Sua Automação", stack: "Workflow Orchestrator", bind: "127.0.0.1:5678", state: "LISTEN", scope: "ZERO-TRUST TUNNEL", is_local: true },
        { port: 5050, proto: "TCP", service: "Seu Sentinel Security", stack: "eBPF Shield Daemon", bind: "127.0.0.1:5050", state: "LISTEN", scope: "ISOLADO (LOOPBACK)", is_local: true },
        { port: 22, proto: "TCP", service: "OpenSSH Daemon", stack: "Ed25519 Key-Only", bind: "0.0.0.0:22", state: "LISTEN", scope: "FIREWALL RESTRICTED", is_local: false }
      ],
      services,
      systemd_services: services,
      processes: [
        { pid: 1420, name: "dockerd", username: "root", cpu_percent: +(2.1 + (Math.sin(this.tickCount * 0.3) * 0.4)).toFixed(1), memory_percent: 1.8, num_threads: 18, status: "R", time: "18:42", cmd: "/usr/bin/dockerd -H fd://" },
        { pid: 2184, name: "node (seu-servico-web)", username: "node", cpu_percent: +(1.6 + (Math.cos(this.tickCount * 0.4) * 0.5)).toFixed(1), memory_percent: 1.3, num_threads: 11, status: "S", time: "14:10", cmd: "next-server (v15.0.0) [cluster-worker]" },
        { pid: 2840, name: "postgres (seu-banco)", username: "postgres", cpu_percent: +(2.4 + (Math.sin(this.tickCount * 0.25) * 0.6)).toFixed(1), memory_percent: 3.0, num_threads: 12, status: "S", time: "32:18", cmd: "postgres: writer process & wal receiver" },
        { pid: 3110, name: "worker (seu-conteiner)", username: "app", cpu_percent: +(0.9 + (Math.cos(this.tickCount * 0.35) * 0.3)).toFixed(1), memory_percent: 0.9, num_threads: 8, status: "S", time: "09:55", cmd: "uvicorn main:app --workers 4 --port 8080" },
        { pid: 3422, name: "redis-server", username: "redis", cpu_percent: 0.4, memory_percent: 0.4, num_threads: 5, status: "S", time: "05:12", cmd: "/usr/bin/redis-server 127.0.0.1:6379" },
        { pid: 3890, name: "workflow-orchestrator", username: "node", cpu_percent: +(1.2 + (Math.sin(this.tickCount * 0.45) * 0.4)).toFixed(1), memory_percent: 2.0, num_threads: 14, status: "S", time: "11:04", cmd: "workflow-engine --workers 4 --subworkflows" },
        { pid: 4012, name: "sentinel-shield", username: "root", cpu_percent: 0.6, memory_percent: 0.6, num_threads: 6, status: "S", time: "08:22", cmd: "sentinel-waf-daemon --ebpf-trace" },
        { pid: 940, name: "nginx: worker", username: "www-data", cpu_percent: 0.8, memory_percent: 0.5, num_threads: 4, status: "S", time: "16:02", cmd: "nginx: worker process (event-driven)" },
        { pid: 812, name: "systemd-journald", username: "root", cpu_percent: 0.3, memory_percent: 0.4, num_threads: 2, status: "S", time: "04:19", cmd: "/lib/systemd/systemd-journald" },
        { pid: 654, name: "sshd", username: "root", cpu_percent: 0.1, memory_percent: 0.2, num_threads: 1, status: "S", time: "01:05", cmd: "sshd: /usr/sbin/sshd -D [listener]" },
        { pid: 512, name: "telemetry-agent", username: "glances", cpu_percent: 0.5, memory_percent: 0.4, num_threads: 3, status: "S", time: "06:40", cmd: "python3 -m telemetry.agent --stream" },
        { pid: 1, name: "systemd", username: "root", cpu_percent: 0.1, memory_percent: 0.2, num_threads: 1, status: "S", time: "02:11", cmd: "/sbin/init" }
      ]
    };
  },

  getContainerLogs(containerName) {
    const t = this.tickCount;
    const now = new Date();
    const fmt = (offsetSec) => new Date(now.getTime() - offsetSec * 1000).toISOString().replace('T', ' ').substring(0, 19);
    const logs = [
      `[${fmt(18)}] [INIT]   :: Container "${containerName}" namespace & cgroups v2 verified`,
      `[${fmt(15)}] [NET]    :: Virtual bridge eth0 active · MTU 1500 · Zero-Trust isolation ON`,
      `[${fmt(12)}] [POOL]   :: Worker threads synchronized (8/8 ready · 0 queued jobs)`,
      `[${fmt(9)}] [HTTP]   :: GET /healthz 200 OK · latency=0.${38 + (t % 9)}ms · probe=internal-edge`,
      `[${fmt(6)}] [METRIC] :: Heap allocation stable · GC pause=1.${1 + (t % 4)}ms · swap=0B`,
      `[${fmt(4)}] [SEC]    :: TLS 1.3 handshake verified (TLS_AES_256_GCM_SHA384)`,
      `[${fmt(2)}] [TRACE]  :: Span propagated cleanly · TraceID=4f8a91b3e${(10 + t).toString(16)}`,
      `[${fmt(0)}] [READY]  :: Heartbeat tick #${t} OK · Streaming simulated telemetry active`
    ];
    return logs.join('\n');
  }
};

/* ==============================================================================
   MCP OS // LINUX SERVER CORE — Client Application Logic (app.js v3.0)
   Genuíno Vidro Neutro · Motor Integral de Backgrounds & Shaders · Telemetria
   ============================================================================== */

// Base de API dinâmica (suporta execução embutida local no APK via file:// e web remota)
const API_BASE = (window.location.protocol === 'file:')
  ? 'https://srv-edge-alpha01.demo-cloud.internal:5050'
  : '';

// Estado Central da Aplicação
const state = {
  currentView: 'heroes', // 'heroes' ou 'monitoring'
  currentSubNav: 'cockpit',
  activeBgType: 'shader', // 'shader' ou 'gallery'
  activeBgId: 'auto',
  currentGallery: 'red',
  galleryIndex: 0,
  slideshowTimer: null,
  shaderCycleTimer: null,
  shaderCycleQueue: [],
  shaderCycleIndex: 0,
  activeSlideNum: 1,
  pollRateMs: 2000,
  pollTimer: null,
  glancesData: null,
  processFilterQuery: '',
  sortColumn: 'cpu_percent',
  sortDirection: 'desc',
  procSortField: 'cpu_percent',
  procSortAsc: false,
  sparklines: {
    cpu: [0, 0],
    mem: [0, 0],
    disk: [0, 0],
    net: [0, 0]
  }
};

// Shaders WebGL Suportados (Catálogo Canônico 34 Shaders + Legados)
const WEBGL_SHADERS = [
  'softaurora', 'particles', 'ghostfibers', 'plasmawave', 'strands',
  'siderays', 'beams', 'floatinglines', 'silk', 'radar',
  'ripplegrid', 'pixelblast', 'magicrings', 'gridscan', 'liquidchrome',
  'linewaves', 'ferrofluid', 'dither', 'darkveil', 'webthreads',
  'topography', 'balatro', 'faultyterminal', 'morphslider', 'antigravity',
  'aurora', 'letterglitch', 'plasma', 'liquidether', 'orb',
  'prism', 'prismaticburst', 'lightning', 'evileye',
  'lighttunnel', 'ancidsquares', 'acidsquares', 'moltenmetal', 'galaxybits'
];

// Nomes de Exibição
const BG_TITLES = {
  'softaurora': 'Soft Aurora',
  'particles': '3D Particles',
  'ghostfibers': 'Ghost Fibers',
  'plasmawave': 'Plasma Wave',
  'strands': 'Light Strands',
  'siderays': 'Side Rays',
  'beams': 'Volumetric Beams',
  'floatinglines': 'Floating Lines',
  'silk': 'Liquid Silk',
  'radar': 'Tactical Radar',
  'ripplegrid': 'Ripple Grid',
  'pixelblast': 'Pixel Blast',
  'magicrings': 'Magic Rings',
  'gridscan': 'Grid Scan',
  'liquidchrome': 'Liquid Chrome',
  'linewaves': 'Line Waves',
  'ferrofluid': 'Ferrofluid',
  'dither': 'Dither Matrix',
  'darkveil': 'Dark Veil',
  'webthreads': 'Web Threads',
  'topography': 'Topography',
  'balatro': 'Balatro Flow',
  'faultyterminal': 'Faulty Terminal',
  'morphslider': 'Morph Slider',
  'antigravity': 'Antigravity',
  'aurora': 'Northern Aurora',
  'letterglitch': 'Letter Glitch',
  'plasma': 'Electric Plasma',
  'liquidether': 'Liquid Ether',
  'orb': 'Energy Orb',
  'prism': 'Prismatic Beam',
  'prismaticburst': 'Prismatic Burst',
  'lightning': 'Thunder Lightning',
  'evileye': 'Evil Eye',
  'lighttunnel': 'Light Tunnel',
  'ancidsquares': 'Acid Squares',
  'acidsquares': 'Acid Squares',
  'moltenmetal': 'Molten Metal',
  'galaxybits': 'Galaxy Bits',
  'auto': 'Modo Contínuo (3s)',
  'red': 'Red Aesthetic',
  'soft': 'Gen X Soft Club',
  'flowers': 'Flowers & Nature',
  'gym': 'Gym & Focus',
  'motivation': 'Motivacional',
  'random': 'Slideshow Automático'
};

// Catálogo Completo de Imagens Reais do Repositório MCP OS
const GALLERIES = {
  red: [
    "images/red/08c3aa3a5c3631b23cec57233f5c365c.jpg",
    "images/red/465148a473500d0bf6c3b9c83b98ec92.jpg",
    "images/red/6c5d14bcb2f0390ee694119aa6704655.jpg",
    "images/red/7361af8ac2d01d02c9752f89b3365d47.jpg",
    "images/red/963a4bd9af77842586e2b4cdd53eb931.jpg",
    "images/red/f8247f7bffb7269d9e3b2310844b330d.jpg",
    "images/red/fb71f9cd02c7e3f7e41589d90f6fdaa8.jpg"
  ],
  soft: [
    "images/soft/05f22143098023a6978520a73a77637e.jpg",
    "images/soft/142622f0d35efbffebc9b8a7995168dd.jpg",
    "images/soft/37c572ab0404204cb6f367c2a9f78a54.jpg",
    "images/soft/3e3b1728d96b733b8f3bbf418021dd42.jpg",
    "images/soft/69b55c9be40f117fd5f076d27334d2cf.jpg",
    "images/soft/6e86f5937cb8ef54593b94952a59d5a1.jpg",
    "images/soft/71acf6cb2cad2c986df87d817a06c33b.jpg",
    "images/soft/72859fb9ef398cd2a69777dc26d7d1d2.jpg",
    "images/soft/73ba35d0e4557dacaeb9ffaab42cd635.jpg",
    "images/soft/747c0ca848cc44632e4c94436348fe07.jpg",
    "images/soft/7b78f45b8a8f62b1cb9c7477d0b83f63.jpg",
    "images/soft/800c456fafbe63fae067663194fe47e9.jpg",
    "images/soft/8f432d4e77f909f3abccb186f47ffff3.jpg",
    "images/soft/b1cd9d06a79b40e08ff9b945cd051aab.jpg",
    "images/soft/b26f28a14964906204ec288ddf524432.jpg",
    "images/soft/bbf00645951aa952366c3a446a07c990.jpg",
    "images/soft/c4058aae27b4310eb2c979cf9f6a817d.jpg",
    "images/soft/e82d7e3487abb787a3398210d02801c8.jpg",
    "images/soft/f24ac251210bc82b90f9c33ce2438194.jpg",
    "images/soft/f9f930471adfb299ae9ad2f9b319421b.jpg"
  ],
  flowers: [
    "images/flowers/59da96db902a205e9f90e651a4bcaa72.jpg",
    "images/flowers/797d233401eae1b36818abc988af10d4.jpg",
    "images/flowers/7f15501be01e3225966e2ab7fe1b735a.jpg",
    "images/flowers/8e7943acb3073ec2e112542af9fcc2c6.jpg",
    "images/flowers/a7a3a081d906882bcf9068afc3894eee.jpg",
    "images/flowers/b268e4783280047be44e09f1fca7dec6.jpg",
    "images/flowers/beb4c6ac11f067d61799142fe1a6e27d.jpg",
    "images/flowers/e55174e6ec437489913f134318952c1e.jpg"
  ],
  gym: [
    "images/gym/012f4996731b766a5f6fce9ae5fa16a0.jpg",
    "images/gym/04747ba8c86d370f14b19aff88c73f77.jpg",
    "images/gym/1-20260505_170907.jpg",
    "images/gym/2-20260327_135337.jpg",
    "images/gym/3-20260313_123924.jpg",
    "images/gym/416bb19b1eefa7c850b4db3cb09bac12_copia.jpg",
    "images/gym/4567a6460e49dca509404aa4031c11d2.jpg",
    "images/gym/9811449c83f06fc824d7a95f235d376e_copia.jpg",
    "images/gym/b3668afb13ab00288ff06c9d72453d19.jpg",
    "images/gym/c6081876648f7ce1a6e4734daa79e7d4.jpg",
    "images/gym/e5ef0ddde9b00540cdf18e4b226e0bee.jpg",
    "images/gym/eca2c6f16007ec99ca3c5058876b2af6.jpg",
    "images/gym/f4fcf6bb7808351828fbd6ed76cba496.jpg",
    "images/gym/onboarding.jpg"
  ],
  motivation: [
    "images/motivation/1000427297.jpg",
    "images/motivation/1000427303.jpg",
    "images/motivation/1000427312.jpg",
    "images/motivation/img_8287.jpeg",
    "images/motivation/img_9915.jpeg",
    "images/motivation/projetounohome_20260613_155750_319.jpg",
    "images/motivation/projetounohome_20260613_155802_757.jpg",
    "images/motivation/projetounohome_20260613_155833_559.jpg",
    "images/motivation/projetounohome_20260613_155903_814.jpg",
    "images/motivation/projetounohome_20260613_171838_541.jpg",
    "images/motivation/vaideuno_20260613_155457_985.jpg",
    "images/motivation/vaideuno_20260613_155513_639.jpg",
    "images/motivation/vaideuno_20260613_170029_918.jpg",
    "images/motivation/vaideuno_20260613_171916_766.jpg",
    "images/motivation/welitonofc001-20260222-0004.jpg",
    "images/motivation/welitonofc001-20260222-0049.jpg",
    "images/motivation/welitonofc001-20260222-0097.jpg"
  ]
};

function saveBgPreference(type, id) {
  try {
    localStorage.setItem('mcp_bg_type', type);
    localStorage.setItem('mcp_bg_id', id);
    document.cookie = `mcp_bg_type=${type}; path=/; max-age=31536000; SameSite=Lax`;
    document.cookie = `mcp_bg_id=${id}; path=/; max-age=31536000; SameSite=Lax`;
  } catch (e) {
    console.warn('[Background] Erro de persistência:', e);
  }
}

function loadSavedBgPreference() {
  let type = null, id = null;
  try {
    type = localStorage.getItem('mcp_bg_type');
    id = localStorage.getItem('mcp_bg_id');
  } catch (e) {}

  if (!type || !id) {
    const matchType = document.cookie.match(/(^| )mcp_bg_type=([^;]+)/);
    const matchId = document.cookie.match(/(^| )mcp_bg_id=([^;]+)/);
    if (matchType) type = matchType[2];
    if (matchId) id = matchId[2];
  }
  return { type: type || 'shader', id: id || 'auto' };
}

/* =========================================================
   1. MOTOR GENUÍNO DE BACKGROUNDS (SHADERS & SLIDESHOW)
   ========================================================= */
function applyBackground(type, id) {
  state.activeBgType = type;
  state.activeBgId = id;
  saveBgPreference(type, id);

  const ctnWebGL = document.getElementById('bg-webgl-container');
  const slide1 = document.getElementById('bg-slide-1');
  const slide2 = document.getElementById('bg-slide-2');
  const labelEl = document.getElementById('bg-current-name');
  const dropdown = document.getElementById('bg-dropdown');

  if (labelEl) {
    labelEl.textContent = (BG_TITLES[id] || id).toUpperCase();
  }

  // Atualiza destaque visual do item ativo no menu
  if (dropdown) {
    dropdown.querySelectorAll('.dropdown-item').forEach(item => {
      const itType = item.getAttribute('data-bg-type');
      const itId = item.getAttribute('data-id');
      if (itType === type && itId === id) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  // Limpa qualquer ciclo automático anterior de shader
  if (state.shaderCycleTimer) {
    clearInterval(state.shaderCycleTimer);
    state.shaderCycleTimer = null;
  }

  // Se for Shader WebGL
  if (type === 'shader') {
    if (state.slideshowTimer) {
      clearInterval(state.slideshowTimer);
      state.slideshowTimer = null;
    }
    if (slide1) slide1.classList.remove('active');
    if (slide2) slide2.classList.remove('active');

    if (ctnWebGL) {
      ctnWebGL.style.display = 'block';
    }

    // Tenta renderizar o shader; se o módulo ainda estiver carregando, tenta com pequeno retry
    function tryRender(shaderName) {
      if (typeof window.renderWebGLBackground === 'function') {
        try {
          window.renderWebGLBackground(shaderName);
        } catch (err) {
          console.warn('[WebGL] Shader render skipped or unsupported:', err);
        }
      } else {
        setTimeout(() => tryRender(shaderName), 100);
      }
    }

    if (id === 'auto') {
      const cycleList = WEBGL_SHADERS.filter(s => s !== 'galaxybits' && s !== 'ancidsquares');
      const shuffleQueue = (list, lastPlayed = null) => {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        if (lastPlayed && arr.length > 1 && arr[0] === lastPlayed) {
          const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
          [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
        }
        return arr;
      };
      state.shaderCycleQueue = shuffleQueue(cycleList);
      state.shaderCycleIndex = 0;
      const renderNextCycleShader = () => {
        if (state.activeBgType !== 'shader' || state.activeBgId !== 'auto') return;
        const nextShader = state.shaderCycleQueue[state.shaderCycleIndex];
        state.shaderCycleIndex++;
        if (state.shaderCycleIndex >= state.shaderCycleQueue.length) {
          state.shaderCycleQueue = shuffleQueue(cycleList, nextShader);
          state.shaderCycleIndex = 0;
        }
        tryRender(nextShader);
      };
      renderNextCycleShader();
      state.shaderCycleTimer = setInterval(() => { if (document.hidden) return; renderNextCycleShader(); }, 3000);
      return;
    }

    tryRender(id);
    return;
  }

  // Se for Galeria Fotográfica
  if (typeof window.stopWebGLBackground === 'function') {
    try {
      window.stopWebGLBackground();
    } catch (err) {
      console.warn('[WebGL] Error stopping WebGL background:', err);
    }
  }
  if (ctnWebGL) {
    ctnWebGL.style.display = 'none';
  }

  if (id === 'random') {
    const keys = Object.keys(GALLERIES);
    state.currentGallery = keys[Math.floor(Math.random() * keys.length)];
  } else {
    state.currentGallery = id;
  }
  state.galleryIndex = 0; // Reinicia no início da coleção selecionada

  // Exibe a foto imediatamente sem aguardar o intervalo do timer
  showNextPhoto(true);

  // Inicia slideshow automático a cada 10 segundos
  if (state.slideshowTimer) clearInterval(state.slideshowTimer);
  state.slideshowTimer = setInterval(() => { if (document.hidden) return; showNextPhoto(false); }, 10000);
}

function showNextPhoto(forceInstant = false) {
  const list = GALLERIES[state.currentGallery] || GALLERIES.red;
  if (!list || list.length === 0) return;

  const rawUrl = list[state.galleryIndex % list.length];
  state.galleryIndex++;

  const slide1 = document.getElementById('bg-slide-1');
  const slide2 = document.getElementById('bg-slide-2');
  if (!slide1 || !slide2) return;

  const targetSlide = state.activeSlideNum === 1 ? slide2 : slide1;
  const currentSlide = state.activeSlideNum === 1 ? slide1 : slide2;

  const safeUrl = encodeURI(rawUrl);

  const applySlide = () => {
    targetSlide.style.backgroundImage = `url("${safeUrl}")`;
    targetSlide.classList.add('active');
    currentSlide.classList.remove('active');
    state.activeSlideNum = state.activeSlideNum === 1 ? 2 : 1;
  };

  if (forceInstant) {
    applySlide();
  }

  const img = new Image();
  img.onload = () => {
    if (!forceInstant) {
      applySlide();
    }
  };
  img.onerror = () => {
    console.warn('[Gallery] Falha ao carregar:', safeUrl, '- avançando para a próxima foto');
    if (forceInstant) {
      showNextPhoto(true);
    }
  };
  img.src = safeUrl;
}

function setupBackgroundControls() {
  const btnToggle = document.getElementById('btn-bg-toggle');
  const dropdown = document.getElementById('bg-dropdown');
  const backdrop = document.getElementById('bg-dropdown-backdrop');
  const btnCloseSheet = document.getElementById('btn-close-bg-dropdown');
  const btnNext = document.getElementById('btn-next-wallpaper');
  const bnavAtmosphere = document.getElementById('bnav-atmosphere');

  let lastActiveBnav = null;

  function setDropdownVisibility(show) {
    if (!dropdown) return;
    const isVisible = (typeof show === 'boolean') ? show : !dropdown.classList.contains('show');
    dropdown.classList.toggle('show', isVisible);
    if (backdrop) backdrop.classList.toggle('show', isVisible);
    document.body.classList.toggle('atmosphere-mode', isVisible);

    if (bnavAtmosphere) {
      if (isVisible) {
        const activeNav = document.querySelector('.bottom-nav-item.active:not(#bnav-atmosphere)');
        if (activeNav) lastActiveBnav = activeNav;
        document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
        bnavAtmosphere.classList.add('active');
      } else {
        bnavAtmosphere.classList.remove('active');
        if (lastActiveBnav) {
          lastActiveBnav.classList.add('active');
        } else {
          const bnavHeroes = document.getElementById('bnav-heroes');
          if (bnavHeroes) bnavHeroes.classList.add('active');
        }
      }
    }
  }

  window.toggleAtmosphereSheet = setDropdownVisibility;

  if (btnToggle) {
    btnToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdownVisibility();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      setDropdownVisibility(false);
    });
  }

  if (btnCloseSheet) {
    btnCloseSheet.addEventListener('click', () => {
      setDropdownVisibility(false);
    });
  }

  if (dropdown) {
    dropdown.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    document.addEventListener('click', () => {
      setDropdownVisibility(false);
    });

    dropdown.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (item.id === 'btn-next-wallpaper') return;
        const bgType = item.getAttribute('data-bg-type');
        const bgId = item.getAttribute('data-id');
        if (bgType && bgId) {
          const isSame = (state.activeBgType === bgType && state.activeBgId === bgId);
          applyBackground(bgType, bgId);
          
          // No mobile: atualiza o shader em tempo real para visualização viva no fundo!
          // Fecha se clicar novamente no mesmo shader já ativo ou se estiver no desktop.
          const isMobile = window.innerWidth <= 768;
          if (isSame || !isMobile) {
            setDropdownVisibility(false);
          }
        }
      });
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.activeBgType !== 'gallery') {
        applyBackground('gallery', 'random');
      } else {
        showNextPhoto(true);
      }
    });
  }
}

/* =========================================================
   2. CONTROLE DE NAVEGAÇÃO DE VISÕES
   ========================================================= */
window.switchView = switchView;
window.switchSubNav = switchSubNav;
window.fetchGlancesTelemetry = fetchGlancesTelemetry;
window.state = state;

function switchView(viewName, updateHash = true) {
  state.currentView = viewName;
  if (window.toggleAtmosphereSheet) window.toggleAtmosphereSheet(false);

  const tabHeroes = document.getElementById('tab-heroes');
  const tabMonitoring = document.getElementById('tab-monitoring');
  const viewHeroes = document.getElementById('heroes-view');
  const viewMonitoring = document.getElementById('monitoring-view');
  const btnMonitor = document.getElementById('btn-toggle-monitor');
  const monitorLabel = document.getElementById('monitor-btn-label');

  // Bottom Nav items (Mobile)
  const bnavHeroes = document.getElementById('bnav-heroes');
  const bnavHud = document.getElementById('bnav-hud');
  const bnavMonitoring = document.getElementById('bnav-monitoring');

  if (viewName === 'monitoring') {
    if (tabHeroes) tabHeroes.classList.remove('active');
    if (tabMonitoring) tabMonitoring.classList.add('active');
    if (viewHeroes) viewHeroes.classList.remove('active');
    if (viewMonitoring) viewMonitoring.classList.add('active');
    if (monitorLabel) monitorLabel.textContent = 'VER APLICAÇÕES';
    if (bnavHeroes) bnavHeroes.classList.remove('active');
    if (bnavHud) bnavHud.classList.remove('active');
    if (bnavMonitoring) bnavMonitoring.classList.add('active');
    if (updateHash) {
      location.hash = `#monitoring/${state.currentSubNav || 'cockpit'}`;
    }
    fetchGlancesTelemetry();
  } else {
    if (tabHeroes) tabHeroes.classList.add('active');
    if (tabMonitoring) tabMonitoring.classList.remove('active');
    if (viewHeroes) viewHeroes.classList.add('active');
    if (viewMonitoring) viewMonitoring.classList.remove('active');
    if (monitorLabel) monitorLabel.textContent = 'MONITOR FULL GLASS';
    if (bnavMonitoring) bnavMonitoring.classList.remove('active');
    if (viewHeroes && viewHeroes.classList.contains('mobile-show-hud')) {
      if (bnavHeroes) bnavHeroes.classList.remove('active');
      if (bnavHud) bnavHud.classList.add('active');
    } else {
      if (bnavHeroes) bnavHeroes.classList.add('active');
      if (bnavHud) bnavHud.classList.remove('active');
    }
    if (updateHash) {
      location.hash = '#heroes';
    }
  }
}

function applyHashRoute() {
  const hash = location.hash.replace('#', '').trim();
  if (!hash) return;

  const validSubnavs = ['cockpit', 'cpu', 'memory', 'docker', 'network', 'processes', 'all'];

  if (hash.startsWith('monitoring')) {
    switchView('monitoring', false);
    const parts = hash.split('/');
    if (parts.length > 1 && validSubnavs.includes(parts[1])) {
      switchSubNav(parts[1], false);
    }
  } else if (validSubnavs.includes(hash)) {
    switchView('monitoring', false);
    switchSubNav(hash, false);
  } else if (hash === 'heroes') {
    switchView('heroes', false);
  }
}

function setupNavigation() {
  setupSubNavigation();
  setupLogsModalControls();
  window.addEventListener('hashchange', applyHashRoute);
  const tabHeroes = document.getElementById('tab-heroes');
  const tabMonitoring = document.getElementById('tab-monitoring');
  const btnMonitor = document.getElementById('btn-toggle-monitor');
  const hudBtnExpand = document.getElementById('hud-btn-expand-monitor');
  const brandHome = document.getElementById('brand-home-trigger');

  if (tabHeroes) tabHeroes.addEventListener('click', () => switchView('heroes'));
  if (tabMonitoring) tabMonitoring.addEventListener('click', () => switchView('monitoring'));
  if (btnMonitor) btnMonitor.addEventListener('click', () => switchView(state.currentView === 'heroes' ? 'monitoring' : 'heroes'));
  if (hudBtnExpand) hudBtnExpand.addEventListener('click', () => switchView('monitoring'));
  if (brandHome) {
    brandHome.addEventListener('click', () => {
      const vHeroes = document.getElementById('heroes-view');
      if (vHeroes) vHeroes.classList.remove('mobile-show-hud');
      switchView('heroes');
    });
  }

  // --- Suporte Nativo para Bottom Navigation Bar Mobile ---
  const bnavHeroes = document.getElementById('bnav-heroes');
  const bnavHud = document.getElementById('bnav-hud');
  const bnavMonitoring = document.getElementById('bnav-monitoring');
  const bnavAtmosphere = document.getElementById('bnav-atmosphere');
  const viewHeroes = document.getElementById('heroes-view');
  const bgDropdown = document.getElementById('bg-dropdown');

  if (bnavHeroes) {
    bnavHeroes.addEventListener('click', () => {
      if (viewHeroes) viewHeroes.classList.remove('mobile-show-hud');
      switchView('heroes');
      if (window.toggleAtmosphereSheet) window.toggleAtmosphereSheet(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (bnavHud) {
    bnavHud.addEventListener('click', () => {
      if (viewHeroes) viewHeroes.classList.add('mobile-show-hud');
      switchView('heroes');
      if (bnavHeroes) bnavHeroes.classList.remove('active');
      if (bnavHud) bnavHud.classList.add('active');
      if (window.toggleAtmosphereSheet) window.toggleAtmosphereSheet(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const mChipBtn = document.getElementById('m-chip-view-server');
  if (mChipBtn && bnavHud) {
    mChipBtn.addEventListener('click', () => {
      bnavHud.click();
    });
  }

  if (bnavMonitoring) {
    bnavMonitoring.addEventListener('click', () => {
      switchView('monitoring');
      if (window.toggleAtmosphereSheet) window.toggleAtmosphereSheet(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (bnavAtmosphere) {
    bnavAtmosphere.addEventListener('click', (e) => {
      e.stopPropagation();
      if (window.toggleAtmosphereSheet) {
        window.toggleAtmosphereSheet();
      }
    });
  }

  document.querySelectorAll('.rate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rate-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.pollRateMs = parseInt(btn.getAttribute('data-rate'), 10) || 2000;
      resetPollingLoop();
    });
  });

  const btnRefreshNow = document.getElementById('mon-btn-refresh-now');
  if (btnRefreshNow) {
    btnRefreshNow.addEventListener('click', () => {
      fetchGlancesTelemetry();
      fetchServiceStatus();
      fetchDockerTelemetry();
    });
  }

  const procFilterInput = document.getElementById('mon-process-filter');
  if (procFilterInput) {
    procFilterInput.addEventListener('input', (e) => {
      state.processFilterQuery = e.target.value.toLowerCase().trim();
      renderProcessTable();
    });
  }
}

/* =========================================================
   3. CONTROLES DOS IFRAMES DOS HERO CARDS
   ========================================================= */
function setupIframeControls() {
  const iframes = [
    { id: 'iframe-deskcomm', skel: 'deskcomm-skeleton', btnReload: 'btn-reload-deskcomm' },
    { id: 'iframe-clienthunter', skel: 'clienthunter-skeleton', btnReload: 'btn-reload-clienthunter' },
    { id: 'iframe-omniroute', skel: 'omniroute-skeleton', btnReload: 'btn-reload-omniroute' },
    { id: 'iframe-n8n', skel: 'n8n-skeleton', btnReload: 'btn-reload-n8n' },
    { id: 'iframe-vpsmanager', skel: 'vpsmanager-skeleton', btnReload: 'btn-reload-vpsmanager' }
  ];

  iframes.forEach(item => {
    const iframeEl = document.getElementById(item.id);
    const skelEl = document.getElementById(item.skel);
    const reloadBtn = document.getElementById(item.btnReload);

    if (iframeEl && skelEl) {
      iframeEl.addEventListener('load', () => {
        skelEl.classList.add('hidden');
      });
    }

    if (reloadBtn && iframeEl) {
      reloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (skelEl) skelEl.classList.remove('hidden');
        const curSrc = iframeEl.src;
        iframeEl.src = '';
        setTimeout(() => { iframeEl.src = curSrc; }, 100);
      });
    }
  });
}

/* =========================================================
   3.5 MAPEAMENTO DE SISTEMAS & LAUNCHERS DA DEMO INTERATIVA
   ========================================================= */
const DEMO_HOST = 'srv-edge-alpha01.demo-cloud.internal';
const DEMO_IP = '198.51.100.42';

const HERO_TO_ARCH = {
  deskcomm: 'web',
  clienthunter: 'docker',
  omniroute: 'database',
  n8n: 'automation',
  vpsmanager: 'security'
};

const SYSTEM_URLS = {
  deskcomm: 'https://seu-servico-web.internal:3000',
  clienthunter: 'https://seu-conteiner-docker.internal:8080',
  omniroute: 'https://seu-banco-dados.internal:5432',
  n8n: 'https://sua-automacao.internal:5678',
  vpsmanager: 'https://seu-sentinel.internal:5050'
};

function openSystemInBrowser(target) {
  if (!target) return;
  const archKey = HERO_TO_ARCH[target] || target;
  if (typeof window.openDemoArchitectureModal === 'function') {
    window.openDemoArchitectureModal(archKey);
  }
}

window.openSystemInBrowser = openSystemInBrowser;

function setupHeroLaunchers() {
  // Ícones Hero e Títulos clicáveis abrem o modal arquitetural da demo
  document.querySelectorAll('.clickable-hero-icon, .clickable-hero-title').forEach(el => {
    const triggerModal = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const heroId = el.getAttribute('data-hero');
      const archKey = HERO_TO_ARCH[heroId] || 'web';
      if (typeof window.openDemoArchitectureModal === 'function') {
        window.openDemoArchitectureModal(archKey);
      }
    };
    el.addEventListener('click', triggerModal);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        triggerModal(e);
      }
    });
  });
}

/* =========================================================
   4. TELEMETRIA DOS SERVIÇOS & VIEWPORTS SIMULADOS
   ========================================================= */
function updateHeroViewportMetrics() {
  const stats = DemoSimulationEngine.getHeroViewportStats();

  const webQps = document.getElementById('sim-web-qps');
  const webLat = document.getElementById('sim-web-lat');
  const webBadge = document.getElementById('deskcomm-status-badge');
  if (webQps) webQps.textContent = `${stats.webQps} req/s`;
  if (webLat) webLat.textContent = `${stats.webLat} ms`;
  if (webBadge) webBadge.textContent = `ONLINE · ${stats.webBadgeLat}ms`;

  const dockerWorkers = document.getElementById('sim-docker-workers');
  const dockerQueue = document.getElementById('sim-docker-queue');
  const dockerBadge = document.getElementById('clienthunter-status-badge');
  if (dockerWorkers) dockerWorkers.textContent = stats.dockerWorkers;
  if (dockerQueue) dockerQueue.textContent = stats.dockerQueue;
  if (dockerBadge) dockerBadge.textContent = `ONLINE · ${stats.dockerBadgeLat}ms`;

  const dbQps = document.getElementById('sim-db-qps');
  const dbBadge = document.getElementById('omniroute-status-badge');
  if (dbQps) dbQps.textContent = `${stats.dbQps} QPS`;
  if (dbBadge) dbBadge.textContent = `ONLINE · ${stats.dbBadgeLat}ms`;

  const autoExec = document.getElementById('sim-auto-exec');
  const autoBadge = document.getElementById('n8n-status-badge');
  if (autoExec) autoExec.textContent = stats.autoExec;
  if (autoBadge) autoBadge.textContent = `ONLINE · ${stats.autoBadgeLat}ms`;

  const secThreats = document.getElementById('sim-sec-threats');
  const secBadge = document.getElementById('vpsmanager-status-badge');
  if (secThreats) secThreats.textContent = `${stats.secThreats} HOJE`;
  if (secBadge) secBadge.textContent = `ONLINE · ${stats.secBadgeLat}ms`;
}

async function fetchServiceStatus() {
  try {
    let data = null;
    if (USE_LIVE_BACKEND_API) {
      try {
        const res = await fetch(API_BASE + '/api/status');
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          data = await res.json();
        }
      } catch (e) {}
    }

    if (!data || !data.services) {
      updateHeroViewportMetrics();
      return;
    }

    const s = data.services || {};
    const syncBadge = (elId, item) => {
      const el = document.getElementById(elId);
      if (el && item) {
        el.textContent = item.online ? `ONLINE · ${item.latency_ms}ms` : 'OFFLINE';
      }
    };
    syncBadge('deskcomm-status-badge', s.deskcomm);
    syncBadge('clienthunter-status-badge', s.clienthunter);
    syncBadge('omniroute-status-badge', s.omniroute);
    syncBadge('n8n-status-badge', s.n8n);
    syncBadge('vpsmanager-status-badge', s.vpsmanager || s.sentinel);
  } catch (err) {
    updateHeroViewportMetrics();
  }
}

/* =========================================================
   5. TELEMETRIA DOCKER NO HUD
   ========================================================= */
function renderDockerHudList(containers) {
  const listEl = document.getElementById('docker-containers-list');
  const countEl = document.getElementById('docker-count');
  if (!listEl) return;

  if (!Array.isArray(containers) || containers.length === 0) {
    listEl.innerHTML = '<div class="container-hud-item"><span class="c-name mono">Nenhum contêiner detectado</span></div>';
    return;
  }

  const runningCount = containers.filter(c => c.state === 'running' || String(c.status || '').toLowerCase().includes('up')).length;
  if (countEl) countEl.textContent = `${runningCount}/${containers.length} ATIVOS`;
  const mChipDocker = document.getElementById('m-chip-docker');
  if (mChipDocker) mChipDocker.textContent = `CLUSTER: ${runningCount}/${containers.length} ATIVOS`;

  listEl.innerHTML = containers.map(c => {
    const isUp = c.state === 'running' || String(c.status || '').toLowerCase().includes('up');
    const dotColor = isUp ? 'var(--status-emerald)' : 'var(--status-amber)';
    const stateLabel = isUp ? 'RUNNING' : (c.state ? c.state.toUpperCase() : 'STOPPED');

    const cpuVal = c.cpu || (c.cpu_percent !== undefined ? `${c.cpu_percent}%` : '0%');
    let memVal = '--';
    if (c.mem && c.mem !== '--') {
      memVal = c.mem.split('/')[0].trim();
    } else if (c.mem_str && c.mem_str !== '--') {
      memVal = c.mem_str.split('/')[0].trim();
    } else if (c.mem_usage_mb) {
      memVal = `${c.mem_usage_mb} MB`;
    }

    return `
      <div class="container-hud-item">
        <div class="c-top">
          <div class="c-name-wrap">
            <span class="c-status-dot" style="background: ${dotColor};"></span>
            <span class="c-name mono">${c.name}</span>
          </div>
          <span class="c-state mono">${stateLabel}</span>
        </div>
        <div class="c-metrics mono">
          <div class="c-cpu">
            <span>CPU:</span>
            <span class="c-val">${cpuVal}</span>
          </div>
          <div class="c-mem">
            <span>RAM:</span>
            <span class="c-val">${memVal}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

async function fetchDockerTelemetry() {
  try {
    let containers = null;
    if (USE_LIVE_BACKEND_API) {
      try {
        const res = await fetch(API_BASE + '/api/docker');
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          containers = await res.json();
        }
      } catch (e) {}
    }

    if (!containers || !Array.isArray(containers)) {
      containers = DemoSimulationEngine.getContainers();
    }
    renderDockerHudList(containers);
  } catch (err) {
    renderDockerHudList(DemoSimulationEngine.getContainers());
  }
}

/* =========================================================
   6. PAINEL DE MONITORAMENTO FULL GLASS (APPLE LIQUID GLASS)
   ========================================================= */

/* Subnavegação Modular */
function setupSubNavigation() {
  const subnavBtns = document.querySelectorAll('.mon-subnav-btn');
  subnavBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const subnav = btn.getAttribute('data-subnav');
      switchSubNav(subnav);
    });
  });

  // Links de navegação interna ("VER CLUSTER COMPLETO →", etc.)
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav-to]');
    if (navBtn) {
      const target = navBtn.getAttribute('data-nav-to');
      switchSubNav(target);
    }
  });

  // Restaura subnavegação salva
  switchSubNav(state.currentSubNav || 'cockpit');
}

function switchSubNav(subnavId, updateHash = true) {
  state.currentSubNav = subnavId;
  localStorage.setItem('mcpos_subnav', subnavId);

  if (updateHash && state.currentView === 'monitoring') {
    location.hash = `#monitoring/${subnavId}`;
  }

  const wrapper = document.querySelector('.monitoring-dashboard-wrapper');
  const subnavBtns = document.querySelectorAll('.mon-subnav-btn');
  const subviews = document.querySelectorAll('.mon-subview');

  subnavBtns.forEach(b => {
    if (b.getAttribute('data-subnav') === subnavId) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  if (subnavId === 'all') {
    if (wrapper) wrapper.classList.add('mode-all');
    subviews.forEach(v => v.classList.add('active'));
  } else {
    if (wrapper) wrapper.classList.remove('mode-all');
    subviews.forEach(v => {
      if (v.id === `subview-${subnavId}`) {
        v.classList.add('active');
      } else {
        v.classList.remove('active');
      }
    });
  }
}

/* Motor de Sparklines SVG em Tempo Real */
function updateSparkline(svgId, dataPoints, strokeColor) {
  const svg = document.getElementById(svgId);
  if (!svg || !dataPoints || dataPoints.length < 2) return;

  const w = 160;
  const h = 36;
  const pad = 3;

  let min = Math.min(...dataPoints);
  let max = Math.max(...dataPoints);
  if (max === min) {
    max += 1;
    min = Math.max(0, min - 1);
  }

  const n = dataPoints.length;
  const pts = dataPoints.map((val, i) => {
    const x = (i / (n - 1)) * w;
    const norm = (val - min) / (max - min);
    const y = (h - pad) - norm * (h - pad * 2);
    return { x, y };
  });

  // Cria caminho contínuo suavizado
  let linePath = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    linePath += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }

  const areaPath = `${linePath} L ${w} ${h} L 0 ${h} Z`;

  const lineEl = svg.querySelector('.spark-line');
  const areaEl = svg.querySelector('.spark-area');

  if (lineEl) {
    lineEl.setAttribute('d', linePath);
    if (strokeColor) lineEl.style.stroke = strokeColor;
  }
  if (areaEl) {
    areaEl.setAttribute('d', areaPath);
  }
}

function pushSparklinePoint(type, val) {
  if (!state.sparklines) {
    state.sparklines = { cpu: [], mem: [], disk: [], net: [] };
  }
  if (!state.sparklines[type]) {
    state.sparklines[type] = [];
  }
  const arr = state.sparklines[type];
  arr.push(Number(val) || 0);
  if (arr.length > 25) {
    arr.shift();
  }
}

function renderAllSparklines() {
  updateSparkline('mon-sparkline-cpu', state.sparklines.cpu, '#38bdf8');
  updateSparkline('mon-sparkline-mem', state.sparklines.mem, '#a855f7');
  updateSparkline('mon-sparkline-disk', state.sparklines.disk, '#f59e0b');
  updateSparkline('mon-sparkline-net', state.sparklines.net, '#10b981');
}

/* Modal de Logs Docker ao Vivo */
function setupLogsModalControls() {
  const modal = document.getElementById('docker-logs-modal');
  const btnClose = document.getElementById('modal-btn-close');
  const btnRefresh = document.getElementById('modal-btn-refresh');
  const btnCopy = document.getElementById('modal-btn-copy');

  if (btnClose) btnClose.addEventListener('click', closeDockerLogsModal);
  if (btnRefresh) btnRefresh.addEventListener('click', fetchContainerLogs);
  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      const consoleEl = document.getElementById('modal-logs-console');
      if (consoleEl) {
        navigator.clipboard.writeText(consoleEl.textContent).then(() => {
          const orig = btnCopy.innerHTML;
          btnCopy.innerHTML = '<span>COPIADO!</span>';
          setTimeout(() => { btnCopy.innerHTML = orig; }, 1800);
        });
      }
    });
  }

  // Fecha modal ao clicar fora
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDockerLogsModal();
    });
  }

  // Tecla ESC fecha o modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.style.display !== 'none') {
      closeDockerLogsModal();
    }
  });
}

function openDockerLogsModal(containerName) {
  state.activeLogsContainer = containerName;
  const modal = document.getElementById('docker-logs-modal');
  const titleEl = document.getElementById('modal-container-name');
  const consoleEl = document.getElementById('modal-logs-console');

  if (titleEl) titleEl.textContent = containerName;
  if (consoleEl) consoleEl.textContent = `Conectando ao contêiner ${containerName} e buscando logs...`;
  if (modal) modal.style.display = 'flex';

  fetchContainerLogs();

  if (state.logsAutoTimer) clearInterval(state.logsAutoTimer);
  state.logsAutoTimer = setInterval(() => { if (document.hidden) return; fetchContainerLogs(); }, 3000);
}

function closeDockerLogsModal() {
  const modal = document.getElementById('docker-logs-modal');
  if (modal) modal.style.display = 'none';
  state.activeLogsContainer = null;
  if (state.logsAutoTimer) {
    clearInterval(state.logsAutoTimer);
    state.logsAutoTimer = null;
  }
}

async function fetchContainerLogs() {
  if (!state.activeLogsContainer) return;
  const consoleEl = document.getElementById('modal-logs-console');
  const tsEl = document.getElementById('modal-logs-timestamp');

  let logsText = null;
  let linesCount = 8;

  if (USE_LIVE_BACKEND_API) {
    try {
      const res = await fetch(`${API_BASE}/api/docker/logs?name=${encodeURIComponent(state.activeLogsContainer)}&tail=80`);
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const data = await res.json();
        logsText = data.logs;
        linesCount = data.tail || 80;
      }
    } catch (e) {}
  }

  if (!logsText) {
    DemoSimulationEngine.tickCount++;
    logsText = DemoSimulationEngine.getContainerLogs(state.activeLogsContainer);
    linesCount = logsText.split('\n').length;
  }

  if (consoleEl) {
    consoleEl.textContent = logsText || 'Nenhum log disponível.';
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }
  if (tsEl) {
    const d = new Date();
    tsEl.textContent = `Atualizado às ${d.toLocaleTimeString()} (${linesCount} linhas · DEMO STREAM)`;
  }
}

/* Coleta e Renderização Central de Telemetria */
async function fetchGlancesTelemetry() {
  try {
    let data = null;
    if (USE_LIVE_BACKEND_API) {
      try {
        const res = await fetch(API_BASE + '/api/glances');
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          data = await res.json();
        }
      } catch (e) {
        // Fallback para simulação autônoma em ambiente web/Vercel
      }
    }

    if (!data) {
      data = DemoSimulationEngine.getGlancesTelemetry();
    }
    state.glancesData = data;

    // Atualiza HUD Esquerdo (Recursos do Servidor via Glances)
    const uptimeEl = document.getElementById('hud-vps-uptime');
    if (uptimeEl && data.system && data.system.uptime) {
      const rawUp = String(data.system.uptime);
      uptimeEl.textContent = rawUp.replace(' days, ', 'd ').replace(' day, ', 'd ').replace(' hours', 'h').replace(' hour', 'h');
    }

    const memBar = document.getElementById('hud-ram-bar') || document.getElementById('hud-mem-bar');
    const memText = document.getElementById('hud-ram-text') || document.getElementById('hud-mem-text');
    if (memBar && data.mem) {
      memBar.style.width = `${data.mem.percent}%`;
    }
    if (memText && data.mem) {
      memText.textContent = `${data.mem.used_gb} / ${data.mem.total_gb} GB (${data.mem.percent}%)`;
    }

    const topRam = document.getElementById('top-ram-quick');
    if (topRam && data.mem) {
      topRam.textContent = `${data.mem.used_gb} / ${data.mem.total_gb} GB (${data.mem.percent}%)`;
    }
    const mChipRam = document.getElementById('m-chip-ram');
    if (mChipRam && data.mem) {
      mChipRam.textContent = `RAM: ${data.mem.used_gb} GB (${data.mem.percent}%)`;
    }

    // Alimenta lista de contêineres do HUD via Glances caso disponível
    if (data.containers && Array.isArray(data.containers) && typeof renderDockerHudList === 'function') {
      renderDockerHudList(data.containers);
    }

    const diskBar = document.getElementById('hud-disk-bar');
    const diskText = document.getElementById('hud-disk-text');
    if (diskBar && data.disk) {
      diskBar.style.width = `${data.disk.percent}%`;
      if (diskText) diskText.textContent = `${data.disk.used_gb} / ${data.disk.total_gb} GB (${data.disk.percent}%)`;
    }

    const cpuBar = document.getElementById('hud-cpu-bar');
    const cpuText = document.getElementById('hud-cpu-text');
    if (cpuBar && data.cpu) {
      cpuBar.style.width = `${data.cpu.total}%`;
      if (cpuText) cpuText.textContent = `${data.cpu.total}% (${data.cpu.load1 || '0.0'} load)`;
    }

    // Alimenta histórico de Sparklines
    if (data.cpu) pushSparklinePoint('cpu', data.cpu.total);
    if (data.mem) pushSparklinePoint('mem', data.mem.percent);
    if (data.disk) pushSparklinePoint('disk', (data.disk.read_kbs || 0) + (data.disk.write_kbs || 0));
    if (data.network) pushSparklinePoint('net', (data.network.rx_kbs || 0) + (data.network.tx_kbs || 0));
    renderAllSparklines();

    if (state.currentView !== 'monitoring') {
      return;
    }

    // Cabeçalho Principal
    const monHost = document.getElementById('mon-host-name');
    const monOs = document.getElementById('mon-os-name');
    if (monHost && data.system) monHost.textContent = data.system.hostname;
    if (monOs && data.system) {
      monOs.textContent = `${data.system.linux_distro || 'Ubuntu Linux 24.04'} (${data.system.platform}) · Up ${data.system.uptime}`;
    }

    // COCKPIT: KPI 1 CPU
    if (data.cpu) {
      const cpuTotalEl = document.getElementById('mon-cpu-total');
      const cpuUserEl = document.getElementById('mon-cpu-user');
      const cpuSysEl = document.getElementById('mon-cpu-sys');
      const cpuIoEl = document.getElementById('mon-cpu-iowait');
      const cpuLoadEl = document.getElementById('mon-cpu-load');

      if (cpuTotalEl) cpuTotalEl.textContent = `${data.cpu.total}%`;
      if (cpuUserEl) cpuUserEl.textContent = `${data.cpu.user}%`;
      if (cpuSysEl) cpuSysEl.textContent = `${data.cpu.system}%`;
      if (cpuIoEl) cpuIoEl.textContent = `${data.cpu.iowait}%`;
      if (cpuLoadEl) cpuLoadEl.textContent = `${data.cpu.load1} · ${data.cpu.load5} · ${data.cpu.load15}`;

      const cores = data.cpu.cores || [];
      if (cores.length >= 1) {
        const c0Val = document.getElementById('mon-core-0-val');
        const c0Bar = document.getElementById('mon-core-0-bar');
        if (c0Val) c0Val.textContent = `${cores[0].total}%`;
        if (c0Bar) c0Bar.style.width = `${cores[0].total}%`;
      }
      if (cores.length >= 2) {
        const c1Val = document.getElementById('mon-core-1-val');
        const c1Bar = document.getElementById('mon-core-1-bar');
        if (c1Val) c1Val.textContent = `${cores[1].total}%`;
        if (c1Bar) c1Bar.style.width = `${cores[1].total}%`;
      }
    }

    // COCKPIT: KPI 2 MEMÓRIA
    if (data.mem) {
      const memPctEl = document.getElementById('mon-mem-percent');
      const memUsedEl = document.getElementById('mon-mem-used');
      const memCachedEl = document.getElementById('mon-mem-cached');
      const memFreeEl = document.getElementById('mon-mem-free');
      const memTotEl = document.getElementById('mon-mem-total-val');
      const memBarUsed = document.getElementById('mon-mem-bar-used');
      const memBarCached = document.getElementById('mon-mem-bar-cached');

      if (memPctEl) memPctEl.textContent = `${data.mem.percent}%`;
      if (memUsedEl) memUsedEl.textContent = `${data.mem.used_gb} GB`;
      if (memCachedEl) memCachedEl.textContent = `${data.mem.cached_gb || '0.0'} GB`;
      if (memFreeEl) memFreeEl.textContent = `${data.mem.free_gb} GB`;
      if (memTotEl) memTotEl.textContent = `${data.mem.total_gb.toFixed(1)} GB`;

      if (memBarUsed) {
        const usedPct = Math.round((data.mem.used_gb / data.mem.total_gb) * 100);
        memBarUsed.style.width = `${usedPct}%`;
      }
      if (memBarCached) {
        const cachedPct = Math.round(((data.mem.cached_gb || 0) / data.mem.total_gb) * 100);
        memBarCached.style.width = `${cachedPct}%`;
      }
    }

    // COCKPIT: KPI 3 DISCO NVME
    if (data.disk) {
      const diskPctEl = document.getElementById('mon-disk-percent');
      const diskUsedTot = document.getElementById('mon-disk-used-total');
      const diskBar = document.getElementById('mon-disk-bar');
      const diskRead = document.getElementById('mon-disk-read');
      const diskWrite = document.getElementById('mon-disk-write');
      const diskFree = document.getElementById('mon-disk-free');

      if (diskPctEl) diskPctEl.textContent = `${data.disk.percent}%`;
      if (diskUsedTot) diskUsedTot.textContent = `${data.disk.used_gb} / ${data.disk.total_gb} GB`;
      if (diskBar) diskBar.style.width = `${data.disk.percent}%`;
      if (diskRead) diskRead.textContent = `${data.disk.read_kbs || '0.0'} KB/s`;
      if (diskWrite) diskWrite.textContent = `${data.disk.write_kbs || '0.0'} KB/s`;
      if (diskFree) diskFree.textContent = `${data.disk.free_gb} GB`;
    }

    // COCKPIT: KPI 4 REDE
    if (data.network) {
      const netRates = document.getElementById('mon-net-rates');
      const netRx = document.getElementById('mon-net-rx');
      const netTx = document.getElementById('mon-net-tx');
      const netTotRx = document.getElementById('mon-net-tot-rx');
      const netTotTx = document.getElementById('mon-net-tot-tx');

      const sumRates = Math.round(((data.network.rx_kbs || 0) + (data.network.tx_kbs || 0)) * 10) / 10;
      if (netRates) netRates.textContent = `${sumRates} KB/s`;
      if (netRx) netRx.textContent = `${data.network.rx_kbs || '0.0'} KB/s`;
      if (netTx) netTx.textContent = `${data.network.tx_kbs || '0.0'} KB/s`;
      if (netTotRx) netTotRx.textContent = `${data.network.cumulative_rx_mb || '0'} MB`;
      if (netTotTx) netTotTx.textContent = `${data.network.cumulative_tx_mb || '0'} MB`;
    }

    // COCKPIT: INFRA SHIELD & SERVIÇOS
    const uptimeChip = document.getElementById('mon-vps-uptime-chip');
    const cpuModelName = document.getElementById('mon-cpu-model-name');
    if (uptimeChip && data.system) uptimeChip.textContent = `UPTIME: ${data.system.uptime || 'Ativo'}`;
    if (cpuModelName && data.system) cpuModelName.textContent = data.system.cpu_model || 'AMD EPYC 7763 (4 vCPUs Dedicated)';

    renderServicesGrid(data.services || []);
    renderMiniHighlights(data);

    // SUBVIEW 2: CPU DETALHADO
    renderCpuDetailed(data.cpu);

    // SUBVIEW 3: MEMÓRIA & DISCOS DETALHADO
    renderMemoryDetailed(data.mem, data.disk);

    // SUBVIEW 4: DOCKER & SYSTEMD
    renderDockerTable();
    renderSystemdTable(data.services || []);

    // SUBVIEW 5: REDE & PORTAS
    renderPortsTable(data.ports || []);

    // SUBVIEW 6: PROCESSOS
    renderProcessTable();

  } catch (err) {
    console.error('[FATAL-GLANCES]', err ? err.toString() : 'null', err ? err.stack : 'no stack');
  }
}

/* Renderizador dos Serviços Systemd no Cockpit */
function renderServicesGrid(services) {
  const container = document.getElementById('mon-services-grid');
  const countBadge = document.getElementById('mon-services-count');
  if (!container) return;

  const activeCount = services.filter(s => s.active).length;
  if (countBadge) countBadge.textContent = `${activeCount} / ${services.length} ATIVOS`;

  container.innerHTML = services.map(s => {
    const isAct = s.active;
    const dotColor = isAct ? 'var(--status-emerald)' : 'var(--status-amber)';
    const statusTxt = isAct ? 'ACTIVE' : s.status.toUpperCase();
    const portStr = s.port ? `:${s.port}` : 'daemon';

    return `
      <div class="service-chip mono">
        <div class="svc-top">
          <span class="svc-name">${s.name}</span>
          <span class="tele-dot" style="background:${dotColor};"></span>
        </div>
        <div class="svc-meta">
          <span>${portStr}</span>
          <span style="color:${dotColor}; font-weight:600;">${statusTxt}</span>
        </div>
      </div>
    `;
  }).join('');
}

/* Renderizador de Mini Highlights no Cockpit */
function renderMiniHighlights(data) {
  const dockerList = document.getElementById('mon-mini-docker-list');
  const procList = document.getElementById('mon-mini-proc-list');

  // Mini Docker
  if (dockerList) {
    const containers = data.containers || [];
    if (containers.length === 0) {
      dockerList.innerHTML = `<span class="mono" style="font-size:0.7rem; color:var(--text-tertiary);">Nenhum contêiner</span>`;
    } else {
      dockerList.innerHTML = containers.slice(0, 4).map(c => {
        const isUp = (c.status || '').toLowerCase().includes('up') || c.state === 'running';
        const dotColor = isUp ? 'var(--status-emerald)' : 'var(--status-amber)';
        return `
          <div class="mini-item-row mono">
            <div class="mini-item-left">
              <span class="tele-dot" style="background:${dotColor};"></span>
              <span class="mini-item-name">${c.name}</span>
            </div>
            <div class="mini-item-right">
              <span style="color:var(--text-tertiary);">${c.cpu || (c.cpu_percent + '%')}</span>
              <button class="action-btn-logs" onclick="openDockerLogsModal('${c.name}')">LOGS</button>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Mini Processos
  if (procList) {
    const procs = data.processes || [];
    if (procs.length === 0) {
      procList.innerHTML = `<span class="mono" style="font-size:0.7rem; color:var(--text-tertiary);">Coletando processos...</span>`;
    } else {
      procList.innerHTML = procs.slice(0, 4).map(p => {
        return `
          <div class="mini-item-row mono">
            <div class="mini-item-left">
              <span style="color:var(--text-tertiary);">${p.pid}</span>
              <span class="mini-item-name">${p.name}</span>
            </div>
            <div class="mini-item-right">
              <span style="font-weight:600; color:#ffffff;">${p.cpu_percent}% CPU</span>
              <span style="color:var(--text-secondary);">${p.memory_percent}% RAM</span>
            </div>
          </div>
        `;
      }).join('');
    }
  }
}

/* Renderizador de CPU Detalhado */
function renderCpuDetailed(cpu) {
  if (!cpu) return;

  const coreCountEl = document.getElementById('mon-cpu-core-count');
  if (coreCountEl && Array.isArray(cpu.cores)) {
    coreCountEl.textContent = `${cpu.cores.length} NÚCLEOS DISPONÍVEIS`;
  }

  const coresCont = document.getElementById('mon-cpu-cores-container');
  if (coresCont && cpu.cores) {
    coresCont.innerHTML = cpu.cores.map((c, i) => {
      return `
        <div class="core-detail-box mono">
          <div class="core-det-top">
            <span class="core-det-name">vCPU CORE ${c.core !== undefined ? c.core : i}</span>
            <span class="core-det-val">${c.total}%</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width: ${c.total}%;"></div>
          </div>
          <div class="cycle-row" style="font-size:0.65rem; border:none; padding:0;">
            <span class="c-label">User: ${c.user}%</span>
            <span class="c-label">System: ${c.system}%</span>
            <span class="c-label">IOWait: ${c.iowait !== undefined ? c.iowait : 0.4}%</span>
          </div>
        </div>
      `;
    }).join('');
  }

  const uEl = document.getElementById('det-cpu-user');
  const sEl = document.getElementById('det-cpu-sys');
  const ioEl = document.getElementById('det-cpu-io');
  const irqEl = document.getElementById('det-cpu-irq');
  const stealEl = document.getElementById('det-cpu-steal');
  const idleEl = document.getElementById('det-cpu-idle');

  if (uEl) uEl.textContent = `${cpu.user || 0}%`;
  if (sEl) sEl.textContent = `${cpu.system || 0}%`;
  if (ioEl) ioEl.textContent = `${cpu.iowait || 0}%`;
  if (irqEl) irqEl.textContent = `${cpu.irq || 0}%`;
  if (stealEl) stealEl.textContent = `${cpu.steal || 0}%`;
  if (idleEl) idleEl.textContent = `${cpu.idle || 0}%`;

  const ctxtEl = document.getElementById('det-kernel-ctxt');
  const intrEl = document.getElementById('det-kernel-intr');
  const procsEl = document.getElementById('det-kernel-procs');

  if (ctxtEl) ctxtEl.textContent = (cpu.context_switches || 0).toLocaleString();
  if (intrEl) intrEl.textContent = 'Hardware Interrupts OK';
  if (procsEl) procsEl.textContent = `${cpu.procs_running || 1} ativos / ${cpu.procs_blocked || 0} bloqueados`;
}

/* Renderizador de Memória e Discos Detalhado */
function renderMemoryDetailed(mem, disk) {
  if (mem) {
    const usedVal = document.getElementById('det-mem-used-val');
    const buffVal = document.getElementById('det-mem-buffers-val');
    const cachVal = document.getElementById('det-mem-cached-val');
    const freeVal = document.getElementById('det-mem-free-val');
    const swapVal = document.getElementById('det-mem-swap-val');
    const barUsed = document.getElementById('det-mem-bar-used');
    const barCach = document.getElementById('det-mem-bar-cached');

    if (usedVal) usedVal.textContent = `${mem.used_gb} GB (${mem.percent}%)`;
    if (buffVal) buffVal.textContent = `${mem.buffers_gb || 0} GB`;
    if (cachVal) cachVal.textContent = `${mem.cached_gb || 0} GB`;
    if (freeVal) freeVal.textContent = `${mem.free_gb} GB`;
    if (swapVal) swapVal.textContent = `${mem.swap_used_gb || 0} / ${mem.swap_total_gb || 0} GB (${mem.swap_percent || 0}%)`;

    if (barUsed) barUsed.style.width = `${Math.round((mem.used_gb / mem.total_gb) * 100)}%`;
    if (barCach) barCach.style.width = `${Math.round(((mem.cached_gb || 0) / mem.total_gb) * 100)}%`;
  }

  if (disk) {
    const ioRead = document.getElementById('det-io-read');
    const ioWrite = document.getElementById('det-io-write');
    if (ioRead) ioRead.textContent = `${disk.read_kbs || 0} KB/s`;
    if (ioWrite) ioWrite.textContent = `${disk.write_kbs || 0} KB/s`;

    const mountsTbody = document.getElementById('mon-mounts-tbody');
    if (mountsTbody && disk.mounts) {
      mountsTbody.innerHTML = disk.mounts.map(m => {
        return `
          <tr>
            <td style="font-weight:600; color:#ffffff;">${m.mount}</td>
            <td style="color:var(--text-tertiary);">${m.device}</td>
            <td><span class="port-chip">${m.fstype}</span></td>
            <td style="color:#ffffff;">${m.used_gb} / ${m.total_gb} GB (${m.percent}%)</td>
            <td style="color:var(--status-emerald);">${m.free_gb} GB</td>
            <td style="color:var(--text-secondary);">${m.inodes_percent || 0}% (${(m.inodes_used || 0).toLocaleString()} inodes)</td>
          </tr>
        `;
      }).join('');
    }
  }
}

/* Renderizador de Portas em Escuta */
function renderPortsTable(ports) {
  const tbody = document.getElementById('mon-ports-tbody');
  if (!tbody) return;

  if (ports.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="loading-row">Nenhuma porta escutando detectada</td></tr>`;
    return;
  }

  tbody.innerHTML = ports.map(p => {
    const badgeClass = p.is_local ? 'scope-badge-safe' : 'scope-badge-auth';
    return `
      <tr>
        <td style="font-weight:700; color:#ffffff;">:${p.port}</td>
        <td><span class="port-chip">${p.proto}</span></td>
        <td style="font-weight:500; color:#ffffff;">${p.service}</td>
        <td style="color:var(--text-tertiary);">${p.stack}</td>
        <td style="color:var(--text-secondary);">${p.bind}</td>
        <td><span style="color:var(--status-emerald); font-weight:600;">${p.state}</span></td>
        <td><span class="${badgeClass}">${p.scope}</span></td>
      </tr>
    `;
  }).join('');
}

/* Renderizador de Serviços Systemd Completo */
function renderSystemdTable(services) {
  const tbody = document.getElementById('mon-systemd-tbody');
  if (!tbody) return;

  tbody.innerHTML = services.map(s => {
    const isAct = s.active;
    const dotColor = isAct ? 'var(--status-emerald)' : 'var(--status-amber)';
    const statusTxt = isAct ? 'ACTIVE (RUNNING)' : s.status.toUpperCase();
    const portStr = s.port ? `:${s.port}` : 'Daemon Interno';

    return `
      <tr>
        <td style="color:var(--text-tertiary);">${s.unit}</td>
        <td style="font-weight:600; color:#ffffff;">
          <span class="tele-dot" style="background:${dotColor}; display:inline-block; margin-right:6px;"></span>
          ${s.name}
        </td>
        <td style="color:var(--text-secondary);">${s.desc}</td>
        <td style="color:#38bdf8;">${portStr}</td>
        <td style="color:${dotColor}; font-weight:600;">${statusTxt}</td>
      </tr>
    `;
  }).join('');
}

/* Renderizador da Tabela Principal Docker */
function renderDockerTable() {
  const tbody = document.getElementById('mon-docker-tbody');
  const summaryBadge = document.getElementById('mon-docker-summary');
  if (!tbody || !state.glancesData) return;

  const containers = state.glancesData.containers || [];
  if (summaryBadge) summaryBadge.textContent = `${containers.length} CONTÊINERES ATIVOS // ORQUESTRADOR DOCKER ENGINE v27`;

  if (containers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="loading-row">Nenhum contêiner em execução</td></tr>`;
    return;
  }

  tbody.innerHTML = containers.map(c => {
    const isUp = (c.status || '').toLowerCase().includes('up') || (c.state || '').toLowerCase() === 'running';
    const isHealthy = (c.health || '').toLowerCase() === 'healthy';
    const dotColor = isUp ? 'var(--status-emerald)' : 'var(--status-amber)';
    let statusTxt = isUp ? 'UP' : (c.status || 'INATIVO').toUpperCase();
    if (isHealthy) statusTxt += ' (SAUDÁVEL)';

    // Formata portas
    let portChips = '--';
    if (c.ports) {
      portChips = c.ports.split(',').map(p => {
        const clean = p.trim().replace('0.0.0.0:', '').replace('127.0.0.1:', '');
        return `<span class="port-chip">${clean}</span>`;
      }).join(' ');
    }

    const cpuVal = c.cpu ? c.cpu : (c.cpu_percent ? c.cpu_percent + '%' : '0%');
    const memVal = c.mem_str && c.mem_str !== '--' ? c.mem_str : (c.mem_usage_mb ? c.mem_usage_mb + ' MB' : '--');

    return `
      <tr>
        <td style="font-weight: 600; color: #ffffff;">
          <span class="tele-dot" style="background:${dotColor}; display:inline-block; margin-right:8px;"></span>
          ${c.name}
        </td>
        <td style="color: #93c5fd; font-size:0.7rem;">${c.image || '--'}</td>
        <td style="color: ${dotColor}; font-weight: 500;">${statusTxt}</td>
        <td style="color: #ffffff; font-weight:600;">${cpuVal}</td>
        <td style="color: var(--text-secondary); font-size:0.7rem;">${memVal}</td>
        <td>${portChips}</td>
        <td style="color: var(--text-tertiary); font-size:0.68rem;">${c.size || '--'}</td>
        <td>
          <button class="action-btn-logs mono" onclick="openDockerLogsModal('${c.name}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:12px; height:12px;"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
            <span>LOGS</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

/* Renderizador da Tabela de Processos com Ordenação */
function renderProcessTable() {
  const tbody = document.getElementById('mon-process-tbody');
  if (!tbody || !state.glancesData) return;

  let processes = [...(state.glancesData.processes || [])];

  if (state.processFilterQuery) {
    processes = processes.filter(p => 
      (p.name || '').toLowerCase().includes(state.processFilterQuery) ||
      (p.username || '').toLowerCase().includes(state.processFilterQuery) ||
      String(p.pid).includes(state.processFilterQuery)
    );
  }

  // Ordenação dinâmica
  const col = state.sortColumn || 'cpu_percent';
  const dir = state.sortDirection === 'asc' ? 1 : -1;

  processes.sort((a, b) => {
    let valA = a[col];
    let valB = b[col];
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return -1 * dir;
    if (valA > valB) return 1 * dir;
    return 0;
  });

  // Atualiza setas de cabeçalhos
  document.querySelectorAll('.sortable-th').forEach(th => {
    const c = th.getAttribute('data-sort');
    const arrow = th.querySelector('.sort-arrow');
    if (c === col) {
      th.classList.add('active-sort');
      if (arrow) arrow.textContent = state.sortDirection === 'asc' ? '▲' : '▼';
    } else {
      th.classList.remove('active-sort');
      if (arrow) arrow.textContent = '↕';
    }
  });

  if (processes.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="loading-row">Nenhum processo correspondente ao filtro</td></tr>`;
    return;
  }

  tbody.innerHTML = processes.map(p => {
    return `
      <tr>
        <td style="color: var(--text-secondary);">${p.pid}</td>
        <td style="color: var(--text-tertiary);">${p.username || 'root'}</td>
        <td style="color: #ffffff; font-weight: 500;">${p.name}</td>
        <td style="font-weight: 600; color: #ffffff;">${p.cpu_percent}%</td>
        <td style="color: var(--text-secondary);">${p.memory_percent}%</td>
        <td style="color: var(--text-tertiary);">${p.num_threads || 1}</td>
        <td><span style="color: var(--text-secondary); background: rgba(255,255,255,0.06); padding: 2px 7px; border-radius: 4px;">${p.status || 'S'}</span></td>
      </tr>
    `;
  }).join('');
}

// Configura eventos de ordenação nos cabeçalhos
document.addEventListener('click', (e) => {
  const th = e.target.closest('.sortable-th');
  if (th) {
    const col = th.getAttribute('data-sort');
    if (state.sortColumn === col) {
      state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortColumn = col;
      state.sortDirection = 'desc';
    }
    renderProcessTable();
  }
});
window.openDockerLogsModal = openDockerLogsModal;
/* =========================================================
   7. CICLO DE POLLING INTELIGENTE
   ========================================================= */
function resetPollingLoop() {
  if (state.pollTimer) clearInterval(state.pollTimer);
  state.pollTimer = setInterval(() => { if (document.hidden) return;
    fetchGlancesTelemetry();
    fetchServiceStatus();
    fetchDockerTelemetry();
  }, state.pollRateMs);
}

/* =========================================================
   8. RELÓGIO UTC
   ========================================================= */
function initClock() {
  const clockEl = document.getElementById('footer-clock');
  function update() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toTimeString().split(' ')[0] + ' UTC';
  }
  update();
  setInterval(() => { if (document.hidden) return; update(); }, 1000);
}

/* =========================================================
   9. GERENCIAMENTO DE SESSÃO E COOKIES DURÁVEIS (365 DIAS)
   ========================================================= */
const SESSION_COOKIE_NAME = 'mcp_session';
const SESSION_MAX_AGE = 31536000; // 1 ano (365 dias em segundos)

function setDurableCookie(name, value, maxAge = SESSION_MAX_AGE) {
  const secure = location.protocol === 'https:' ? ';Secure' : '';
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)};max-age=${maxAge};path=/;SameSite=Lax${secure}`;
  try {
    localStorage.setItem(name, value);
    localStorage.setItem(`${name}_timestamp`, Date.now().toString());
  } catch (e) {}
}

function getDurableCookie(name) {
  const prefix = `${encodeURIComponent(name)}=`;
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i].trim();
    if (c.indexOf(prefix) === 0) return decodeURIComponent(c.substring(prefix.length));
  }
  try {
    return localStorage.getItem(name);
  } catch (e) {
    return null;
  }
}

function initSessionPersistence() {
  // Sincroniza e renova cookies para máxima durabilidade (365 dias)
  const existingSession = getDurableCookie(SESSION_COOKIE_NAME) || getDurableCookie('mcp_admin_session');
  if (existingSession) {
    setDurableCookie(SESSION_COOKIE_NAME, existingSession);
  }
}

/* =========================================================
   INICIALIZAÇÃO GERAL
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  setupDemoIntro();
  setupDemoModalHandlers();
  // 1. Inicia Controles e Persistência de Sessão
  setupBackgroundControls();
  setupNavigation();
  setupHeroLaunchers();
  setupIframeControls();
  initClock();
  initSessionPersistence();

  // 2. Roteamento Imediato por URL Hash (Prioridade máxima de navegação)
  try {
    applyHashRoute();
  } catch (err) {
    console.warn('Aviso ao aplicar hash route:', err);
  }

  // 3. Primeira Rodada de Telemetria e Polling em Tempo Real
  fetchServiceStatus();
  fetchDockerTelemetry();
  fetchGlancesTelemetry();
  resetPollingLoop();

  // 4. Aplicação Segura de Background (WebGL ou Galeria com tolerância a falhas de GPU)
  try {
    const saved = loadSavedBgPreference();
    applyBackground(saved.type, saved.id);
  } catch (err) {
    console.warn('[Background] Fallback para glass backdrop neutro:', err);
  }
});



/* ==============================================================================
   10. CINEMATIC INTRO SPLASH & STAGGERED REVEAL ORCHESTRATION
   ============================================================================== */

function setupDemoIntro() {
  const splash = document.getElementById('demo-splash-screen');
  const appShell = document.getElementById('app-shell');
  const progressBar = document.getElementById('demo-progress-bar');
  const progressStatus = document.getElementById('demo-progress-status');
  const progressPct = document.getElementById('demo-progress-pct');
  const btnEnter = document.getElementById('btn-enter-demo');
  const btnReplay = document.getElementById('btn-replay-intro');

  let bootTimers = [];
  let hideDisplayTimer = null;
  let revealed = false;

  function clearAllTimers() {
    bootTimers.forEach((id) => clearTimeout(id));
    bootTimers = [];
    if (hideDisplayTimer) {
      clearTimeout(hideDisplayTimer);
      hideDisplayTimer = null;
    }
  }

  function revealApp() {
    clearAllTimers();

    if (progressBar) progressBar.style.width = '100%';
    if (progressPct) progressPct.textContent = '100%';
    if (progressStatus) progressStatus.textContent = 'INTERFACE PRONTA';

    if (splash) {
      splash.style.removeProperty('opacity');
      splash.style.removeProperty('visibility');
      splash.style.pointerEvents = 'none';
      splash.classList.add('hidden');
      hideDisplayTimer = setTimeout(() => {
        if (splash.classList.contains('hidden')) {
          splash.style.display = 'none';
        }
      }, 900);
    }

    if (appShell && !revealed) {
      void appShell.offsetWidth;
      appShell.classList.add('app-revealed');
    } else if (appShell) {
      appShell.classList.add('app-revealed');
    }

    revealed = true;
  }

  function startSequence() {
    clearAllTimers();
    revealed = false;

    if (splash) {
      splash.style.removeProperty('opacity');
      splash.style.removeProperty('visibility');
      splash.style.removeProperty('pointer-events');
      splash.style.display = 'flex';
      void splash.offsetWidth;
      splash.classList.remove('hidden');
    }

    if (appShell) {
      appShell.classList.remove('app-revealed');
    }

    if (progressBar) progressBar.style.width = '0%';
    if (progressPct) progressPct.textContent = '0%';
    if (progressStatus) progressStatus.textContent = 'INICIALIZANDO...';

    const steps = [
      { pct: 30, delay: 180, status: 'INICIALIZANDO...' },
      { pct: 65, delay: 520, status: 'CARREGANDO AMBIENTE...' },
      { pct: 90, delay: 880, status: 'SINCRONIZANDO...' },
      { pct: 100, delay: 1240, status: 'SISTEMA PRONTO' }
    ];

    steps.forEach((s) => {
      bootTimers.push(setTimeout(() => {
        if (revealed) return;
        if (progressBar) progressBar.style.width = `${s.pct}%`;
        if (progressPct) progressPct.textContent = `${s.pct}%`;
        if (progressStatus) progressStatus.textContent = s.status;
      }, s.delay));
    });

    // Reveal cinematográfico automático após conclusão suave do boot
    bootTimers.push(setTimeout(() => {
      revealApp();
    }, 1850));
  }

  if (btnEnter) {
    btnEnter.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      revealApp();
    });
  }

  if (btnReplay) {
    btnReplay.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      startSequence();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!revealed && splash && !splash.classList.contains('hidden')) {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        revealApp();
      }
    }
  });

  // Dispara automaticamente na montagem da demo
  startSequence();
}

function setupDemoModalHandlers() {
  const modal = document.getElementById('demo-info-modal');
  const closeBtn = document.getElementById('demo-modal-close');
  const headline = document.getElementById('demo-modal-headline');
  const bodyContent = document.getElementById('demo-modal-body-content');

  const ARCH_DATA = {
    web: {
      title: "Arquitetura: Seu Serviço Web Aqui",
      stack: "Next.js 15 · TypeScript · Tailwind CSS · Port 3000",
      desc: "Instância de demonstração para sua plataforma web, portal ou SaaS full-stack. Projetada para alta densidade de tráfego, renderização híbrida server-side/client-side, otimização de Core Web Vitals e tolerância a falhas na borda via TLS 1.3.",
      specs: "• <strong>Isolamento de Recursos:</strong> Limites estritos de CPU e Memória em container Alpine.<br>• <strong>Observabilidade Integrada:</strong> Telemetria HTTP/2 e latência P95 monitoradas em tempo real.<br>• <strong>Zero-Trust Networking:</strong> Tráfego de entrada validado por Reverse Proxy antes do endpoint."
    },
    docker: {
      title: "Arquitetura: Seu Contêiner Docker Aqui",
      stack: "Docker Engine v27 · FastAPI / Go · Redis Workers · Port 8080",
      desc: "Microserviço conteinerizado em cluster Linux isolado por cgroups v2 e namespaces de kernel. Processa eventos assíncronos em alta vazão através de filas em memória com escalabilidade horizontal e healthchecks contínuos.",
      specs: "• <strong>Cgroups & Namespaces:</strong> Limitação determinística de memória e compartilhamento de CPU.<br>• <strong>Auto-Healing Nativo:</strong> Healthcheck contínuo em <code>/healthz</code> com política <code>restart: always</code>.<br>• <strong>Logs em Streaming:</strong> Use o botão <strong>LOGS AO VIVO</strong> para inspecionar eventos simulados."
    },
    database: {
      title: "Arquitetura: Seu Banco de Dados Aqui",
      stack: "PostgreSQL 16 · Redis 7 · WAL Replicas · Ports 5432 / 6379",
      desc: "Camada de persistência transacional estrita (ACID) combinada a cache distribuído in-memory com latência sub-milissegundo. Inclui pool otimizado de conexões e snapshots point-in-time.",
      specs: "• <strong>Conformidade ACID & WAL:</strong> Replicação síncrona de logs e recuperação imediata.<br>• <strong>Cache Hit Ratio 99.8%:</strong> Aceleração de leituras críticas no Redis 7 in-memory.<br>• <strong>Segmento Isolado:</strong> Porta exposta apenas em loopback interno sem acesso público direto."
    },
    automation: {
      title: "Arquitetura: Sua Automação de Workflows Aqui",
      stack: "Workflow Engine · Multi-Agent IA · Webhook Gateway · Port 5678",
      desc: "Orquestrador de pipelines orientado a eventos e agentes inteligentes com execução assíncrona, filas de reprocessamento e integração padronizada de webhooks externos.",
      specs: "• <strong>Arquitetura Event-Driven:</strong> Webhooks autenticados com fila de backpressure.<br>• <strong>Agentes Autônomos:</strong> Roteamento modular entre múltiplos pipelines e modelos IA.<br>• <strong>Auditoria de Execuções:</strong> Registro granular de taxa de sucesso e duração por etapa."
    },
    security: {
      title: "Arquitetura: Seu Módulo de Segurança Aqui",
      stack: "Sentinel Shield · WAF Adaptativo · eBPF Kernel · Port 5050",
      desc: "Camada perimetral de defesa e monitoramento contínuo do servidor. Implementa mitigação de anomalias, filtragem de requisições, auditoria eBPF em nível de kernel Linux e criptografia TLS 1.3.",
      specs: "• <strong>Defesa Perimetral WAF:</strong> Bloqueio preventivo de varreduras e tráfego malicioso.<br>• <strong>Integridade de Kernel:</strong> Monitoramento contínuo de syscalls, portas abertas e sockets.<br>• <strong>Zero-Trust Access:</strong> Serviços críticos isolados em interface interna <code>127.0.0.1</code>."
    }
  };

  function openDemoArchitectureModal(target) {
    const info = ARCH_DATA[target] || ARCH_DATA.web;
    if (headline) headline.textContent = info.title;
    if (bodyContent) {
      bodyContent.innerHTML = `
        <div class="demo-info-item">
          <h4>Stack & Topologia Demonstrada</h4>
          <p class="mono" style="color:#93c5fd; margin-bottom:8px;">${info.stack}</p>
          <p>${info.desc}</p>
        </div>
        <div class="demo-info-item">
          <h4>Padrões de Engenharia Aplicados</h4>
          <p>${info.specs}</p>
        </div>
      `;
    }
    if (modal) modal.style.display = 'flex';
  }

  window.openDemoArchitectureModal = openDemoArchitectureModal;

  document.querySelectorAll('.win-demo-action, .win-demo-info').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const target = btn.getAttribute('data-target') || 'web';
      openDemoArchitectureModal(target);
    });
  });

  document.querySelectorAll('.win-demo-refresh').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      DemoSimulationEngine.tickCount++;
      updateHeroViewportMetrics();
      fetchGlancesTelemetry();
      const card = btn.closest('.hero-card');
      const vp = card ? card.querySelector('.simulated-viewport') : null;
      if (vp) {
        vp.style.transition = 'opacity 0.18s ease';
        vp.style.opacity = '0.45';
        setTimeout(() => { vp.style.opacity = '1'; }, 160);
      }
    });
  });

  document.querySelectorAll('.win-demo-logs').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const containerName = btn.getAttribute('data-container') || 'seu-conteiner-docker';
      openDockerLogsModal(containerName);
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.style.display !== 'none') {
        modal.style.display = 'none';
      }
    });
  }
}

/* === CINEMATIC DEMO FOCUS DECK CONTROLLER (2026-12-08) === */
(function initCinematicDemoFocusDeck() {
  const DEMO_HERO_CATALOG = [
    {
      id: "web",
      title: "Seu Serviço Web Aqui",
      sub: "Full-Stack Web App · Next.js 15 & Edge · :3000",
      badgeId: "deskcomm-status-badge",
      stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "TLS 1.3", "Port :3000"],
      desc: "Instância de demonstração para sua plataforma web, portal ou SaaS full-stack com renderização híbrida server-side/client-side e tolerância a falhas na borda.",
      kpis: () => [
        { label: "Tráfego / Req", val: `${(2400 + Math.floor(Math.random() * 480)).toLocaleString('pt-BR')} req/s` },
        { label: "Latência P95", val: `${(11 + Math.random() * 4).toFixed(1)} ms` },
        { label: "Uptime SLA", val: "99.99%" }
      ],
      secondary: { label: "Arquitetura", action: "arch" }
    },
    {
      id: "docker",
      title: "Seu Container Docker Aqui",
      sub: "Microsserviços & Workers · FastAPI / Go · :8080",
      badgeId: "clienthunter-status-badge",
      stack: ["Docker Engine v27", "FastAPI / Go", "Redis Workers", "cgroups v2", "Port :8080"],
      desc: "Microserviço conteinerizado em cluster Linux isolado por cgroups v2 e namespaces de kernel, processando filas assíncronas com healthchecks contínuos.",
      kpis: () => [
        { label: "Workers Ativos", val: "8 / 8 THREADS" },
        { label: "Fila Redis", val: `${Math.floor(Math.random() * 5)} PENDENTES` },
        { label: "Uso de Memória", val: `${(138 + Math.random() * 14).toFixed(0)} MB` }
      ],
      secondary: { label: "Logs ao Vivo", action: "logs", container: "seu-conteiner-docker" }
    },
    {
      id: "database",
      title: "Seu Banco de Dados Aqui",
      sub: "PostgreSQL 16 & Redis 7 · WAL Replicas · :5432",
      badgeId: "omniroute-status-badge",
      stack: ["PostgreSQL 16", "Redis 7", "WAL Replicas", "ACID", "Ports :5432 / :6379"],
      desc: "Camada de persistência transacional estrita (ACID) combinada a cache distribuído in-memory com latência sub-milissegundo e snapshots point-in-time.",
      kpis: () => [
        { label: "Queries / Seg", val: `${(4700 + Math.floor(Math.random() * 550)).toLocaleString('pt-BR')} QPS` },
        { label: "Cache Hit Ratio", val: "99.8%" },
        { label: "Pool Conexões", val: `${38 + Math.floor(Math.random() * 12)} / 100` }
      ],
      secondary: { label: "Arquitetura", action: "arch" }
    },
    {
      id: "automation",
      title: "Sua Automação de Workflows Aqui",
      sub: "Workflow Engine · Multi-Agent IA · :5678",
      badgeId: "n8n-status-badge",
      stack: ["Workflow Engine", "Multi-Agent IA", "Webhook Gateway", "Queue Mode", "Port :5678"],
      desc: "Orquestrador de pipelines orientado a eventos e agentes inteligentes com execução assíncrona, filas de reprocessamento e integração padronizada de webhooks.",
      kpis: () => [
        { label: "Pipelines Ativos", val: "18 PIPELINES" },
        { label: "Execuções Hoje", val: `${(14800 + Math.floor(Math.random() * 350)).toLocaleString('pt-BR')}` },
        { label: "Taxa de Sucesso", val: "99.94%" }
      ],
      secondary: { label: "Arquitetura", action: "arch" }
    },
    {
      id: "security",
      title: "Seu Módulo de Segurança Aqui",
      sub: "Sentinel Guardian · WAF Adaptativo & eBPF · :5050",
      badgeId: "vpsmanager-status-badge",
      stack: ["Sentinel Shield", "WAF Adaptativo", "eBPF Kernel", "Zero-Trust", "Port :5050"],
      desc: "Camada perimetral de defesa e monitoramento contínuo do servidor com mitigação de anomalias, auditoria eBPF em nível de kernel Linux e criptografia TLS 1.3.",
      kpis: () => [
        { label: "Ameaças Bloqueadas", val: `${340 + Math.floor(Math.random() * 25)} HOJE` },
        { label: "Inspeção Pacotes", val: `${(0.11 + Math.random() * 0.04).toFixed(2)} ms` },
        { label: "Integridade Kernel", val: "100% OK" }
      ],
      secondary: { label: "Arquitetura", action: "arch" }
    },
    {
      id: "aigateway",
      title: "Seu Gateway AI & MCP Aqui",
      sub: "AI Router · Multi-Model Proxy & MCP Hub · :20128",
      badgeId: "aigateway-status-badge",
      stack: ["MCP Protocol", "LLM Router", "Failover Automático", "Streaming SSE", "Port :20128"],
      desc: "Gateway unificado para roteamento inteligente entre múltiplos provedores de IA, balanceamento de cotas, fallback automático e ferramentas MCP.",
      kpis: () => [
        { label: "Provedores Ativos", val: "358 MODELOS" },
        { label: "Tokens / Min", val: `${(82 + Math.floor(Math.random() * 24)).toLocaleString('pt-BR')}k tok/m` },
        { label: "Latência TTFT", val: `${(185 + Math.floor(Math.random() * 45))} ms` }
      ],
      secondary: null
    }
  ];

  let activeHeroId = null;

  function setupDemoFocusDeck() {
    const overlay = document.getElementById("focus-overlay");
    const deck = document.getElementById("focus-deck");
    const titleEl = document.getElementById("focus-deck-title");
    const subEl = document.getElementById("focus-deck-sub");
    const figEl = document.getElementById("focus-deck-figure");
    const statusEl = document.getElementById("focus-status-badge");
    const stageEl = document.getElementById("focus-iframe-stage");
    const secBtn = document.getElementById("focus-secondary-btn");
    const prevBtn = document.getElementById("focus-prev-btn");
    const nextBtn = document.getElementById("focus-next-btn");
    const reloadBtn = document.getElementById("focus-reload-btn");
    const extBtn = document.getElementById("focus-external-btn");
    const closeBtn = document.getElementById("focus-close-btn");

    if (!overlay || !deck || !stageEl) return;

    function renderDemoStage(hero) {
      const kpis = hero.kpis();
      const tagsHtml = hero.stack.map((t) => `<span class="demo-focus-tag mono">${t}</span>`).join("");
      const kpisHtml = kpis.map((k) => `
        <div class="demo-focus-kpi">
          <span class="demo-focus-kpi-label mono">${k.label}</span>
          <span class="demo-focus-kpi-val mono">${k.val}</span>
        </div>
      `).join("");

      stageEl.innerHTML = `
        <div class="demo-focus-stage">
          <div class="demo-focus-banner">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="demo-mode-pill"><span class="demo-pulse-dot"></span><span>AMBIENTE DEMO INTERATIVO</span></span>
              <span class="mono" style="font-size:0.78rem;color:rgba(255,255,255,0.65);">NODE: srv-edge-alpha01.demo-cloud.internal</span>
            </div>
            <span class="mono" style="font-size:0.75rem;color:#6ee7b7;">● TELEMETRIA SIMULADA EM TEMPO REAL</span>
          </div>
          <div class="demo-focus-kpis">${kpisHtml}</div>
          <div class="demo-focus-card">
            <h3>Arquitetura & Capacidades</h3>
            <p>${hero.desc}</p>
            <div class="demo-focus-tags">${tagsHtml}</div>
          </div>
        </div>
      `;
    }

    function openDemoFocus(heroId) {
      const hero = DEMO_HERO_CATALOG.find((h) => h.id === heroId);
      if (!hero) return;
      activeHeroId = heroId;

      if (titleEl) titleEl.textContent = hero.title;
      if (subEl) subEl.textContent = hero.sub;
      const cardBadge = document.getElementById(hero.badgeId);
      if (statusEl && cardBadge) statusEl.textContent = cardBadge.textContent || "ONLINE";

      const card = document.querySelector(`#heroes-grid .hero-card[data-hero="${heroId}"]`);
      const cardSvg = card ? card.querySelector(".hero-figure svg") : null;
      if (figEl) figEl.innerHTML = cardSvg ? cardSvg.outerHTML : "";

      if (secBtn) {
        if (hero.secondary) {
          secBtn.textContent = hero.secondary.label;
          secBtn.classList.remove("hidden");
          secBtn.onclick = () => {
            if (hero.secondary.action === "logs" && typeof openDockerLogsModal === "function") {
              openDockerLogsModal(hero.secondary.container || "seu-conteiner-docker");
            } else if (typeof window.openDemoArchitectureModal === "function") {
              window.openDemoArchitectureModal(hero.id);
            }
          };
        } else {
          secBtn.classList.add("hidden");
          secBtn.onclick = null;
        }
      }

      renderDemoStage(hero);
      overlay.classList.remove("hidden");
      overlay.setAttribute("aria-hidden", "false");
    }

    function closeDemoFocus() {
      activeHeroId = null;
      overlay.classList.add("hidden");
      overlay.setAttribute("aria-hidden", "true");
    }

    function stepDemoHero(delta) {
      if (!activeHeroId) return;
      const idx = DEMO_HERO_CATALOG.findIndex((h) => h.id === activeHeroId);
      if (idx === -1) return;
      const nextIdx = (idx + delta + DEMO_HERO_CATALOG.length) % DEMO_HERO_CATALOG.length;
      openDemoFocus(DEMO_HERO_CATALOG[nextIdx].id);
    }

    document.querySelectorAll("#heroes-grid .hero-card[data-hero]").forEach((card) => {
      card.addEventListener("click", (e) => {
        e.preventDefault();
        const heroId = card.getAttribute("data-hero");
        if (heroId) openDemoFocus(heroId);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeDemoFocus);
    if (prevBtn) prevBtn.addEventListener("click", () => stepDemoHero(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepDemoHero(1));
    if (reloadBtn) {
      reloadBtn.addEventListener("click", () => {
        if (!activeHeroId) return;
        const hero = DEMO_HERO_CATALOG.find((h) => h.id === activeHeroId);
        if (hero) renderDemoStage(hero);
      });
    }
    if (extBtn) {
      extBtn.addEventListener("click", () => {
        closeDemoFocus();
        const monTab = document.getElementById("tab-monitoring");
        if (monTab) monTab.click();
      });
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeDemoFocus();
    });

    document.addEventListener("keydown", (e) => {
      if (!activeHeroId || overlay.classList.contains("hidden")) return;
      if (e.key === "Escape") closeDemoFocus();
      if (e.key === "ArrowLeft" && !e.metaKey && !e.ctrlKey && !e.altKey) stepDemoHero(-1);
      if (e.key === "ArrowRight" && !e.metaKey && !e.ctrlKey && !e.altKey) stepDemoHero(1);
    });

    // Glances HUD floating drawer toggle
    const heroesView = document.getElementById("heroes-view");
    const btnToggleHud = document.getElementById("btn-toggle-hud");
    const btnCloseHud = document.getElementById("hud-close-btn");
    const quickTelePill = document.querySelector(".quick-telemetry-pill");

    function toggleHud(forceState) {
      if (!heroesView) return;
      const next = typeof forceState === "boolean" ? forceState : !heroesView.classList.contains("hud-open");
      heroesView.classList.toggle("hud-open", next);
      heroesView.classList.toggle("mobile-show-hud", next);
      if (btnToggleHud) btnToggleHud.classList.toggle("active", next);
    }

    if (btnToggleHud) btnToggleHud.addEventListener("click", () => toggleHud());
    if (btnCloseHud) btnCloseHud.addEventListener("click", () => toggleHud(false));
    if (quickTelePill) {
      quickTelePill.style.cursor = "pointer";
      quickTelePill.title = "Abrir/Fechar Glances HUD";
      quickTelePill.addEventListener("click", () => toggleHud());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupDemoFocusDeck);
  } else {
    setupDemoFocusDeck();
  }
})();
