import React, { useRef, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html, Float, Stars } from "@react-three/drei";

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY || window.pageYOffset || 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app-root">
      {/* Full-page 3D background */}
      <Background3D />

      {/* Whole page 3D tilt wrapper */}
      <PageTilt>
        <div className="page-layout">
          <Sidebar3D />
          <div className="app-shell">
            <Navbar />
            <DepthSection id="hero" depth={0.2} scrollY={scrollY}>
              <HeroSection />
            </DepthSection>
            <main className="main">
              <DepthSection
                id="overview"
                title="Why Integrate With Windowlimes?"
                depth={0.4}
                scrollY={scrollY}
              >
                <OverviewContent />
              </DepthSection>

              <DepthSection
                id="apis"
                title="Core APIs"
                depth={0.6}
                scrollY={scrollY}
              >
                <ApiGrid />
              </DepthSection>

              <DepthSection
                id="docs"
                title="Quick Start"
                depth={0.8}
                scrollY={scrollY}
              >
                <DocsQuickStart />
              </DepthSection>

              <DepthSection
                id="sandbox"
                title="Sandbox & Keys"
                depth={1.0}
                scrollY={scrollY}
              >
                <SandboxSection />
              </DepthSection>

              <DepthSection
                id="pricing"
                title="Pricing"
                depth={1.2}
                scrollY={scrollY}
              >
                <PricingSection />
              </DepthSection>
            </main>
            <Footer />
          </div>
        </div>
      </PageTilt>
    </div>
  );
}

/* ---------- Full-page 3D background ---------- */

function Background3D() {
  return (
    <Canvas
      className="bg-canvas"
      camera={{ position: [0, 0, 14], fov: 55 }}
    >
      <color attach="background" args={["#0b1120"]} />
      <Stars radius={90} depth={60} count={4500} factor={5} fade />

      <ambientLight intensity={0.45} />
      <directionalLight position={[8, 10, 5]} intensity={1.3} />
      <pointLight position={[-10, -6, -4]} intensity={0.9} />

      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.4}>
        <group position={[0, 0, -8]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[7.2, 0.05, 16, 200]} />
            <meshStandardMaterial
              emissive="#38bdf8"
              emissiveIntensity={0.45}
              transparent
              opacity={0.18}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.5, 0]}>
            <torusGeometry args={[5.8, 0.05, 16, 200]} />
            <meshStandardMaterial
              emissive="#a855f7"
              emissiveIntensity={0.4}
              transparent
              opacity={0.16}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, -0.6, 0]}>
            <torusGeometry args={[4.4, 0.05, 16, 200]} />
            <meshStandardMaterial
              emissive="#22c55e"
              emissiveIntensity={0.35}
              transparent
              opacity={0.17}
            />
          </mesh>
        </group>
      </Float>
    </Canvas>
  );
}

/* ---------- 3D page tilt wrapper ---------- */

function PageTilt({ children }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({
    transform: "perspective(1600px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
  });

  const handleMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateX = ((y - midY) / rect.height) * -4;
    const rotateY = ((x - midX) / rect.width) * 6;

    setStyle({
      transform: `perspective(1600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(30px)`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(1600px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
    });
  };

  return (
    <div
      ref={ref}
      className="page-tilt"
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

/* ---------- DepthSection (scroll-based depth) ---------- */

function DepthSection({ id, title, children, depth = 0.5, scrollY }) {
  const depthScale = depth; // 0.2 (front) .. 1.2 (farther)
  const translateZ = -depthScale * 120; // px into screen
  const parallax = scrollY * (depthScale * 0.03); // stronger for farther sections

  const style = {
    transform: `translateZ(${translateZ}px) translateY(${parallax}px)`,
  };

  const content = (
    <section
      id={id !== "hero" ? id : undefined}
      className={`section-floating ${id === "hero" ? "hero" : "section"}`}
      style={style}
    >
      {title && id !== "hero" && (
        <div className="section-header">
          <h2>{title}</h2>
          <div className="section-accent" />
        </div>
      )}
      {children}
    </section>
  );

  return content;
}

/* ---------- Sidebar 3D Navigation ---------- */

function Sidebar3D() {
  return (
    <aside className="sidebar-3d">
      <div className="sidebar-logo-block">
        <div className="sidebar-orb" />
        <div className="sidebar-title">
          <span className="sidebar-title-top">Windowlimes</span>
          <span className="sidebar-title-sub">Developers</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        <SidebarLink href="#overview" label="Overview" hotkey="1" />
        <SidebarLink href="#apis" label="APIs" hotkey="2" />
        <SidebarLink href="#docs" label="Docs" hotkey="3" />
        <SidebarLink href="#sandbox" label="Sandbox" hotkey="4" />
        <SidebarLink href="#pricing" label="Pricing" hotkey="5" />
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-chip">
          <span className="chip-dot" />
          <span>API status · All green</span>
        </div>
        <button className="btn-ghost sidebar-btn">Open dashboard</button>
      </div>
    </aside>
  );
}

function SidebarLink({ href, label, hotkey }) {
  return (
    <a href={href} className="sidebar-link">
      <span className="sidebar-link-main">{label}</span>
      <span className="sidebar-link-hotkey">{hotkey}</span>
    </a>
  );
}

/* ---------- Layout Components ---------- */

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <span className="navbar-pill">API Developer Portal</span>
      </div>
      <nav className="navbar-right">
        <span className="navbar-env-dot" />
        <span className="navbar-env-label">SANDBOX • IN</span>
        <button className="btn-ghost">Status</button>
        <button className="btn-primary">Sign In</button>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <div className="hero-inner">
      <div className="hero-left">
        <p className="hero-badge">FINTECH • API FIRST</p>
        <h1>
          Build banking-grade
          <span className="gradient-text"> payment experiences</span>
        </h1>
        <p className="hero-sub">
          REST + Webhooks + real-time events. One portal for payments, accounts,
          KYC, and FX. Designed for modern fintech teams.
        </p>
        <div className="hero-actions">
          <button className="btn-primary">Get API Key</button>
          <button className="btn-ghost">View Docs</button>
        </div>
        <HeroStats />
      </div>

      <div className="hero-right">
        <Hero3DScene />
      </div>
    </div>
  );
}

/* ---------- Hero Side Content ---------- */

function HeroStats() {
  return (
    <div className="hero-stats">
      <TiltCard className="stat-card">
        <span className="stat-number">99.99%</span>
        <span className="stat-label">Uptime</span>
      </TiltCard>
      <TiltCard className="stat-card">
        <span className="stat-number">&lt;120ms</span>
        <span className="stat-label">Avg Latency</span>
      </TiltCard>
      <TiltCard className="stat-card">
        <span className="stat-number">150+</span>
        <span className="stat-label">Banks Integrated</span>
      </TiltCard>
    </div>
  );
}

/* ---------- 3D Hero Scene ---------- */

function Hero3DScene() {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 7], fov: 50 }}
    >
      <color attach="background" args={["#020617"]} />
      <Stars radius={50} depth={30} count={2000} factor={4} fade />

      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.2} />
      <pointLight position={[-6, -4, -2]} intensity={1} />

      <Float speed={1.5} rotationIntensity={1.2} floatIntensity={1.2}>
        <FintechCard />
      </Float>

      <Float speed={2.5} rotationIntensity={1} floatIntensity={2}>
        <RingCluster />
      </Float>

      <StatusHud />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}

function FintechCard() {
  return (
    <mesh castShadow position={[0, 0, 0]}>
      <boxGeometry args={[3.5, 2.2, 0.3]} />
      <meshStandardMaterial
        metalness={0.9}
        roughness={0.2}
        color="#0ea5e9"
      />
      <Html position={[0, 0, 0.2]} transform occlude className="card-html">
        <div className="card-3d">
          <div className="card-header">
            <span className="pill pill-live">LIVE</span>
            <span className="pill">PCI-DSS</span>
          </div>
          <div className="card-balance">
            <span>Settlement Wallet</span>
            <strong>$ 1,204,982.22</strong>
          </div>
          <div className="card-footer">
            <span>Last txn · 0.12s ago</span>
          </div>
        </div>
      </Html>
    </mesh>
  );
}

function RingCluster() {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.6, 0.03, 16, 100]} />
        <meshStandardMaterial
          emissive="#22d3ee"
          emissiveIntensity={1.2}
          transparent
          opacity={0.4}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.6, 0]}>
        <torusGeometry args={[2.1, 0.02, 16, 100]} />
        <meshStandardMaterial
          emissive="#22c55e"
          emissiveIntensity={1.1}
          transparent
          opacity={0.4}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, -0.6, 0]}>
        <torusGeometry args={[1.6, 0.02, 16, 100]} />
        <meshStandardMaterial
          emissive="#f97316"
          emissiveIntensity={1.1}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

function StatusHud() {
  return (
    <Html position={[0, 2.7, 0]} center className="hud-html">
      <div className="hud">
        <div className="hud-dot" />
        <span>Realtime Webhook Stream</span>
        <span className="hud-pill">2,340 events / min</span>
      </div>
    </Html>
  );
}

/* ---------- Section Content Components ---------- */

function OverviewContent() {
  return (
    <div className="grid-2">
      <div>
        <p className="section-text">
          Windowlimes exposes modern REST and event-driven APIs so you can build
          accounts, cards, payouts, and KYC flows in days — not months.
        </p>
        <ul className="bullet-list">
          <li>Bank-grade security (OAuth2, mTLS, IP allowlists).</li>
          <li>Multi-currency ledger accounts with instant settlement.</li>
          <li>Webhooks for disputes, chargebacks, and status updates.</li>
          <li>Sandbox environment that mirrors production behavior.</li>
        </ul>
      </div>
      <div className="overview-metrics">
        <TiltCard className="metric-box">
          <span className="metric-label">Daily API Calls</span>
          <span className="metric-value">800M+</span>
        </TiltCard>
        <TiltCard className="metric-box">
          <span className="metric-label">SDKs</span>
          <span className="metric-value">Node · Java · Python</span>
        </TiltCard>
        <TiltCard className="metric-box">
          <span className="metric-label">Regions</span>
          <span className="metric-value">IN · EU · US</span>
        </TiltCard>
      </div>
    </div>
  );
}

const apis = [
  {
    name: "Payments API",
    badge: "REST",
    desc: "Create, capture, refund card and UPI payments with webhooks.",
    path: "POST /v1/payments",
    latency: "110ms p95",
  },
  {
    name: "Accounts API",
    badge: "REST",
    desc: "Create virtual accounts and reconcile incoming payouts.",
    path: "POST /v1/accounts",
    latency: "140ms p95",
  },
  {
    name: "KYC & Compliance",
    badge: "REST",
    desc: "PAN, Aadhaar, GST verification with risk scoring.",
    path: "POST /v1/kyc/verify",
    latency: "160ms p95",
  },
  {
    name: "FX & Payouts",
    badge: "REST",
    desc: "Cross-border FX quotes and same-day settlements.",
    path: "POST /v1/fx/quote",
    latency: "190ms p95",
  },
];

function ApiGrid() {
  return (
    <div className="card-grid">
      {apis.map((api) => (
        <TiltCard className="api-card" key={api.name}>
          <div className="api-card-top">
            <span className="api-name">{api.name}</span>
            <span className="pill pill-outline">{api.badge}</span>
          </div>
          <p className="api-desc">{api.desc}</p>
          <code className="api-path">{api.path}</code>
          <div className="api-meta">
            <span>{api.latency}</span>
            <button className="btn-link">View reference</button>
          </div>
        </TiltCard>
      ))}
    </div>
  );
}

function DocsQuickStart() {
  return (
    <div className="grid-2">
      <div>
        <ol className="steps">
          <li>Create an account & generate a sandbox API key.</li>
          <li>Install the SDK or call our REST APIs directly.</li>
          <li>Listen to webhooks for payment and settlement events.</li>
          <li>Switch credentials to Live mode once you are ready.</li>
        </ol>
        <p className="section-text">
          The portal ships with API logs, test cards, UPI handles, and an
          interactive API console powered by OpenAPI.
        </p>
      </div>
      <div className="code-block-wrapper">
        <div className="code-header">
          <span>Node.js example</span>
          <span className="pill">SDK</span>
        </div>
        <pre className="code-block">
{`import NovaPay from "@novapay/node";

const client = new NovaPay({
  apiKey: process.env.NOVAPAY_API_KEY,
  environment: "sandbox",
});

const payment = await client.payments.create({
  amount: 50000, // in paise
  currency: "INR",
  method: "card",
  customer: {
    email: "dev@example.com",
  },
  description: "Test payment",
});

console.log("Payment ID:", payment.id);`}
        </pre>
      </div>
    </div>
  );
}

function SandboxSection() {
  return (
    <div className="grid-2">
      <TiltCard className="sandbox-card">
        <h3>Get your sandbox keys in seconds</h3>
        <p>
          Toggle between <strong>Sandbox</strong> and <strong>Live</strong>{" "}
          modes, rotate keys with a single click, and restrict access by IP and
          environment.
        </p>
        <div className="sandbox-envs">
          <div>
            <span className="pill pill-live">SANDBOX</span>
            <code>sk_test_************************</code>
          </div>
          <div>
            <span className="pill pill-outline">LIVE</span>
            <code>sk_live_************************</code>
          </div>
        </div>
        <button className="btn-primary">Create Sandbox Project</button>
      </TiltCard>
      <TiltCard className="sandbox-card sandbox-log">
        <h3>Recent events</h3>
        <ul className="log-list">
          <li>
            <span className="log-dot success" />
            <span>payment.succeeded</span>
            <span>₹2,499 · card · 119ms</span>
          </li>
          <li>
            <span className="log-dot success" />
            <span>payment.refunded</span>
            <span>₹1,200 · upi · 189ms</span>
          </li>
          <li>
            <span className="log-dot warn" />
            <span>kyc.flagged</span>
            <span>PAN mismatch</span>
          </li>
          <li>
            <span className="log-dot info" />
            <span>fx.quote.created</span>
            <span>USD → INR</span>
          </li>
        </ul>
      </TiltCard>
    </div>
  );
}

function PricingSection() {
  return (
    <div className="card-grid pricing-grid">
      <TiltCard className="pricing-card">
        <h3>Sandbox</h3>
        <p className="price">Free</p>
        <ul className="bullet-list small">
          <li>Unlimited test API calls</li>
          <li>All features enabled</li>
          <li>Shared latency</li>
        </ul>
        <button className="btn-ghost full">Start building</button>
      </TiltCard>
      <TiltCard className="pricing-card pricing-card-highlight">
        <h3>Production</h3>
        <p className="price">0.9% / txn</p>
        <ul className="bullet-list small">
          <li>Priority routing & failover</li>
          <li>Dedicated webhooks</li>
          <li>24×7 incident support</li>
        </ul>
        <button className="btn-primary full">Talk to sales</button>
      </TiltCard>
      <TiltCard className="pricing-card">
        <h3>Enterprise</h3>
        <p className="price">Custom</p>
        <ul className="bullet-list small">
          <li>On-prem or VPC deployment</li>
          <li>Custom SLAs</li>
          <li>Dedicated solutions engineer</li>
        </ul>
        <button className="btn-ghost full">Contact us</button>
      </TiltCard>
    </div>
  );
}

/* ---------- TiltCard for 3D hover ---------- */

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({
    transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)",
  });

  const handleMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateX = ((y - midY) / rect.height) * -10;
    const rotateY = ((x - midX) / rect.width) * 10;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)",
    });
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} Windowlimes Inc.</span>
      <span className="footer-links">
        <a href="#docs">API Reference</a>
        <a href="#sandbox">Status</a>
        <a href="#pricing">Pricing</a>
      </span>
    </footer>
  );
}

export default App;
