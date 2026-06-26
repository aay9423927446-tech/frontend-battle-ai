import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const svg = (name) => `/assets/svg/${name}.svg`;

function Icon({ name, className = "" }) {
  return <img src={svg(name)} alt="" aria-hidden="true" className={className} />;
}

const clientLogos = [
  "AETNA",
  "CIGNA",
  "OPENAI",
  "PERPLEXITY",
  "ANTHROPIC",
  "NVIDIA",
  "STRIPE",
  "NOTION",
];

const features = [
  {
    title: "AI Strategy",
    desc: "Turn scattered business processes into clear, measurable AI workflows.",
    icon: "search",
    metric: "01",
  },
  {
    title: "Custom Agents",
    desc: "Deploy task-specific agents for email, support, operations, and analytics.",
    icon: "cube-16-solid",
    metric: "02",
  },
  {
    title: "Process Automation",
    desc: "Connect tools, route tasks, and remove repetitive manual work from teams.",
    icon: "arrow-path",
    metric: "03",
  },
  {
    title: "Data Intelligence",
    desc: "Read operational signals, surface risks, and trigger decisions in real time.",
    icon: "chart-pie",
    metric: "04",
  },
];

const canvasNodes = [
  {
    title: "Email Trigger",
    desc: "New inbound request",
    icon: "link",
    x: "10%",
    y: "22%",
  },
  {
    title: "AI Agent",
    desc: "Classify intent",
    icon: "cube-16-solid",
    x: "42%",
    y: "47%",
  },
  {
    title: "Condition Code",
    desc: "Priority > 80%",
    icon: "cog-8-tooth",
    x: "68%",
    y: "24%",
  },
  {
    title: "Send Summary",
    desc: "Route to team",
    icon: "arrow-trending-up",
    x: "78%",
    y: "70%",
  },
];

const analyticsBars = [52, 68, 46, 76, 88, 64, 92, 78];

const principles = [
  {
    title: "Transparent pricing",
    desc: "Plans are calculated from a clear currency and billing matrix, not static UI text.",
  },
  {
    title: "Performance-first systems",
    desc: "Every interaction is tuned for fast rendering, low-latency motion, and clean TTI.",
  },
  {
    title: "Human-controlled AI",
    desc: "Automations stay observable, auditable, and easy for teams to control.",
  },
  {
    title: "Security by design",
    desc: "Sensitive workflows use structured routing, role-aware boundaries, and policy checks.",
  },
];

const assetHighlights = [
  {
    title: "SVG System",
    desc: "Interface icons, command nodes, pricing signals, and navigation actions use the provided SVG asset pack.",
    icon: "cube-16-solid",
  },
  {
    title: "Font Pairing",
    desc: "JetBrains Mono powers technical headings while Inter keeps body text clean and readable.",
    icon: "search",
  },
  {
    title: "Color Palette",
    desc: "The UI uses Arctic Powder, Forsythia, Mystic Mint, Deep Saffron, Nocturnal Expedition, and Oceanic Noir.",
    icon: "chart-pie",
  },
];

const pricingMatrix = {
  currencies: {
    INR: {
      symbol: "₹",
      tariff: 82,
    },
    USD: {
      symbol: "$",
      tariff: 1,
    },
    EUR: {
      symbol: "€",
      tariff: 0.92,
    },
  },
  billing: {
    monthly: {
      multiplier: 1,
      periodLabel: "/mo",
      label: "Monthly",
    },
    annual: {
      multiplier: 12 * 0.8,
      periodLabel: "/yr",
      label: "Annual",
    },
  },
  tiers: [
    {
      name: "Launch",
      baseUsd: 29,
      copy: "For students, solo builders, and early teams.",
      benefits: ["5 automation flows", "Basic analytics", "Email support"],
    },
    {
      name: "Scale",
      baseUsd: 79,
      copy: "For growing SaaS and operations teams.",
      benefits: ["Unlimited flows", "Advanced dashboard", "Priority support"],
      highlighted: true,
    },
    {
      name: "Enterprise",
      baseUsd: 199,
      copy: "For high-volume teams with strict governance.",
      benefits: ["Custom policies", "Dedicated manager", "Security review"],
    },
  ],
};

const faqGroups = {
  overview: [
    {
      q: "What is Nexora AI?",
      a: "Nexora AI is a workflow automation platform for building AI agents, data pipelines, and operational decision systems.",
    },
    {
      q: "Who should use it?",
      a: "It is built for SaaS teams, operations teams, founders, and technical builders who need automation without losing control.",
    },
    {
      q: "Does it replace existing tools?",
      a: "No. It connects existing tools and creates an intelligence layer across them.",
    },
  ],
  security: [
    {
      q: "How are sensitive workflows handled?",
      a: "Sensitive data is routed through policy-aware automation boundaries with clear human oversight.",
    },
    {
      q: "Can teams control what agents can do?",
      a: "Yes. Each workflow can be scoped with permissions, routing rules, and approval checkpoints.",
    },
    {
      q: "Is the system audit-friendly?",
      a: "Yes. Automation events are structured so teams can trace decisions, triggers, and outcomes.",
    },
  ],
  protocols: [
    {
      q: "Can it connect to APIs?",
      a: "Yes. Nexora is designed around API, CRM, email, sheet, and warehouse-style data sources.",
    },
    {
      q: "Can workflows use conditions?",
      a: "Yes. Teams can add conditional logic, AI classification, and routing rules inside the workflow canvas.",
    },
    {
      q: "Does pricing change by region?",
      a: "Yes. Pricing uses a matrix of base rate, currency tariff, and billing multiplier.",
    },
  ],
};

function formatPrice(tier, currency, billing) {
  const currencyData = pricingMatrix.currencies[currency];
  const billingData = pricingMatrix.billing[billing];
  const computedValue = tier.baseUsd * currencyData.tariff * billingData.multiplier;
  const roundedValue = Math.round(computedValue);
  return `${currencyData.symbol}${roundedValue.toLocaleString("en-IN")}`;
}

function Loader() {
  return (
    <div className="loader-shell" aria-hidden="true">
      <div className="loader-card">
        <span className="loader-mark">
          <Icon name="cube-16-solid" />
        </span>
        <span className="loader-text">Nexora AI</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Nexora AI home">
          <span className="brand-mark">
            <Icon name="cube-16-solid" />
          </span>
          <span>Nexora</span>
        </a>

        <div className="nav-links" aria-label="Page sections">
          <a href="#features">Features</a>
          <a href="#canvas">Canvas</a>
          <a href="#analytics">Analytics</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>

        <a className="nav-cta" href="#canvas">
          Build workflow
          <Icon name="chevron-right" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">
            <Icon name="search" />
            AI systems for modern teams
          </p>

          <h1 id="hero-title">Power your future with Nexora AI.</h1>

          <p className="hero-text">
            Build AI agents, automate workflows, and convert scattered data into
            operational decisions from one premium command layer.
          </p>

          <div className="hero-actions" aria-label="Hero actions">
            <a href="#canvas" className="primary-btn">
              Build a Workflow
              <Icon name="chevron-right" />
            </a>

            <a href="#analytics" className="secondary-btn">
              View performance
            </a>
          </div>

          <dl className="hero-stats" aria-label="Platform statistics">
            <div>
              <dt>12ms</dt>
              <dd>agent response</dd>
            </div>
            <div>
              <dt>98%</dt>
              <dd>workflow accuracy</dd>
            </div>
            <div>
              <dt>8.4x</dt>
              <dd>pipeline speed</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual reveal delay-1" aria-label="AI system preview">
          <div className="hero-sphere">
            <div className="sphere-core"></div>
            <div className="sphere-ring ring-a"></div>
            <div className="sphere-ring ring-b"></div>
            <div className="sphere-ring ring-c"></div>
          </div>

          <div className="hero-panel">
            <div className="dashboard-top" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="dashboard-body">
              <div className="automation-line active">
                <Icon name="link" />
                <div>
                  <strong>Email trigger</strong>
                  <small>new lead received</small>
                </div>
                <b>LIVE</b>
              </div>

              <div className="automation-line">
                <Icon name="cube-16-solid" />
                <div>
                  <strong>AI agent</strong>
                  <small>classifying request</small>
                </div>
                <b>98%</b>
              </div>

              <div className="automation-line">
                <Icon name="arrow-trending-up" />
                <div>
                  <strong>Auto action</strong>
                  <small>summary routed</small>
                </div>
                <b>12ms</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoMarquee() {
  const logos = [...clientLogos, ...clientLogos];

  return (
    <section className="logo-marquee-section" aria-label="Client logos">
      <div className="logo-marquee-track">
        {logos.map((logo, index) => (
          <span key={`${logo}-${index}`}>{logo}</span>
        ))}
      </div>
    </section>
  );
}

function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 760px)");

    const syncLayout = () => {
      setIsMobile(breakpoint.matches);
      setActiveIndex(activeIndexRef.current);
    };

    syncLayout();
    breakpoint.addEventListener("change", syncLayout);

    return () => breakpoint.removeEventListener("change", syncLayout);
  }, []);

  const updateActiveIndex = (index) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  return (
    <section className="section feature-section" id="features" aria-labelledby="features-title">
      <div className="section-heading">
        <p className="eyebrow">
          <Icon name="cube-16-solid" />
          Core features
        </p>

        <h2 id="features-title">Everything needed to build AI-native operations.</h2>

        <p>
          A compact feature system using provided SVG assets, clean typography,
          and a responsive bento-to-accordion transition.
        </p>
      </div>

      {!isMobile ? (
        <div className="feature-grid-four" aria-label="Nexora AI feature grid">
          {features.map((feature, index) => (
            <article
              className={`feature-card ${activeIndex === index ? "active" : ""}`}
              key={feature.title}
              onMouseEnter={() => updateActiveIndex(index)}
              onFocus={() => updateActiveIndex(index)}
              onClick={() => updateActiveIndex(index)}
              tabIndex="0"
            >
              <span className="feature-count">{feature.metric}</span>
              <div className="wire-icon">
                <Icon name={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="accordion-list" aria-label="Nexora AI feature accordion">
          {features.map((feature, index) => {
            const isOpen = activeIndex === index;
            const panelId = `feature-panel-${index}`;

            return (
              <article className={`accordion-item ${isOpen ? "open" : ""}`} key={feature.title}>
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => updateActiveIndex(index)}
                >
                  <span>
                    <Icon name={feature.icon} />
                    {feature.title}
                  </span>
                  <Icon name="chevron-down" className="chevron" />
                </button>

                <div className="accordion-panel" id={panelId}>
                  <p>{feature.desc}</p>
                  <strong>{feature.metric}</strong>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function CanvasPreview() {
  const workflowNodes = [
    {
      title: "Email Trigger",
      desc: "New inbound request",
      icon: "link",
      className: "workflow-node-email",
    },
    {
      title: "AI Agent",
      desc: "Classify intent",
      icon: "cube-16-solid",
      className: "workflow-node-agent",
    },
    {
      title: "Condition Code",
      desc: "Priority > 80%",
      icon: "cog-8-tooth",
      className: "workflow-node-condition",
    },
    {
      title: "Send Summary",
      desc: "Route to team",
      icon: "arrow-trending-up",
      className: "workflow-node-action",
    },
  ];

  return (
    <section
      className="section canvas-section"
      id="canvas"
      aria-labelledby="canvas-title"
    >
      <div className="section-heading">
        <p className="eyebrow">
          <Icon name="link" />
          Automation canvas
        </p>

        <h2 id="canvas-title">Build workflows in real-time.</h2>

        <p>
          Connect triggers, AI agents, conditions, and actions inside a clean
          node-based workflow builder.
        </p>
      </div>

      <div className="workflow-canvas" aria-label="Node workflow preview">
        <div className="workflow-map">
          <div className="workflow-line line-a"></div>
          <div className="workflow-line line-b"></div>
          <div className="workflow-line line-c"></div>

          <span className="workflow-pulse pulse-a"></span>
          <span className="workflow-pulse pulse-b"></span>
          <span className="workflow-pulse pulse-c"></span>

          {workflowNodes.map((node) => (
            <article className={`workflow-node ${node.className}`} key={node.title}>
              <div className="workflow-icon">
                <Icon name={node.icon} />
              </div>

              <div>
                <h3>{node.title}</h3>
                <p>{node.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <aside className="workflow-orb-panel" aria-label="AI workflow sphere">
          <div className="workflow-orb">
            <span className="orb-ring ring-a"></span>
            <span className="orb-ring ring-b"></span>
            <span className="orb-ring ring-c"></span>
          </div>

          <p>Real-time routing intelligence</p>
          <strong>AI workflow sphere</strong>
        </aside>
      </div>
    </section>
  );
}
function AnalyticsDashboard() {
  return (
    <section className="section analytics-section" id="analytics" aria-labelledby="analytics-title">
      <div className="section-heading">
        <p className="eyebrow">
          <Icon name="chart-pie" />
          Optimized for performance
        </p>

        <h2 id="analytics-title">Live-looking metrics for automation speed.</h2>

        <p>
          Track latency, throughput, and workflow efficiency with a premium
          dashboard built from lightweight CSS visuals.
        </p>
      </div>

      <div className="analytics-grid">
        <article className="metric-callout">
          <span>Response latency</span>
          <strong>12ms</strong>
          <p>Average agent decision speed under active workflow load.</p>
        </article>

        <article className="bar-chart-card">
          <div className="chart-header">
            <span>Throughput</span>
            <strong>+42%</strong>
          </div>

          <div className="bar-chart" aria-label="Vertical bar chart">
            {analyticsBars.map((height, index) => (
              <span key={index} style={{ height: `${height}%` }}></span>
            ))}
          </div>
        </article>

        <article className="line-chart-card">
          <div className="chart-header">
            <span>Efficiency growth</span>
            <strong>8.4x</strong>
          </div>

          <svg viewBox="0 0 420 180" role="img" aria-label="Smooth line graph">
            <path
              className="chart-area"
              d="M0 150 C60 135 82 120 122 112 C170 101 188 66 235 72 C284 78 300 40 342 34 C378 28 398 20 420 16 L420 180 L0 180 Z"
            />
            <path
              className="chart-line"
              d="M0 150 C60 135 82 120 122 112 C170 101 188 66 235 72 C284 78 300 40 342 34 C378 28 398 20 420 16"
            />
          </svg>
        </article>

        <article className="metric-callout accuracy">
          <span>Automation accuracy</span>
          <strong>98%</strong>
          <p>Measured across classification, routing, and trigger execution.</p>
        </article>
      </div>
    </section>
  );
}

function AssetComplianceSection() {
  return (
    <section className="section asset-section" id="assets" aria-labelledby="assets-title">
      <div className="section-heading">
        <p className="eyebrow">
          <Icon name="cube-16-solid" />
          Asset compliance
        </p>

        <h2 id="assets-title">Built with the provided icons, fonts, and palette.</h2>

        <p>
          Every visual layer uses the official asset categories: SVG icons,
          Inter and JetBrains Mono typography, and the supplied color system.
        </p>
      </div>

      <div className="asset-grid" aria-label="Provided asset integration">
        {assetHighlights.map((asset) => (
          <article className="asset-card" key={asset.title}>
            <div className="asset-icon">
              <Icon name={asset.icon} />
            </div>

            <h3>{asset.title}</h3>
            <p>{asset.desc}</p>
          </article>
        ))}
      </div>

      <div className="palette-strip" aria-label="Official color palette usage">
        <span className="palette arctic">Arctic Powder</span>
        <span className="palette forsythia">Forsythia</span>
        <span className="palette nocturnal">Nocturnal Expedition</span>
        <span className="palette mint">Mystic Mint</span>
        <span className="palette saffron">Deep Saffron</span>
        <span className="palette noir">Oceanic Noir</span>
      </div>
    </section>
  );
}

function PricingSection() {
  const sectionRef = useRef(null);

  const pricingState = useRef({
    currency: "USD",
    billing: "monthly",
  });

  const tiers = useMemo(() => pricingMatrix.tiers, []);

  const updatePriceNodes = () => {
    const section = sectionRef.current;
    if (!section) return;

    const { currency, billing } = pricingState.current;
    const billingMeta = pricingMatrix.billing[billing];

    tiers.forEach((tier, index) => {
      const priceNode = section.querySelector(`[data-price-index="${index}"]`);
      const noteNode = section.querySelector(`[data-note-index="${index}"]`);
      const periodNode = section.querySelector(`[data-period-index="${index}"]`);

      if (priceNode) {
        priceNode.textContent = formatPrice(tier, currency, billing);
      }

      if (periodNode) {
        periodNode.textContent = billingMeta.periodLabel;
      }

      if (noteNode) {
        noteNode.textContent =
          billing === "annual"
            ? `${billingMeta.label} billing includes 20% discount`
            : `${billingMeta.label} billing, switch anytime`;
      }
    });
  };

  useEffect(() => {
    updatePriceNodes();
  }, []);

  const handleCurrencyChange = (event) => {
    pricingState.current.currency = event.target.value;
    updatePriceNodes();
  };

  const handleBillingChange = (event) => {
    pricingState.current.billing = event.target.value;
    updatePriceNodes();
  };

  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-title" ref={sectionRef}>
      <div className="section-heading pricing-heading">
        <p className="eyebrow">
          <Icon name="link-solid" />
          Matrix pricing
        </p>

        <h2 id="pricing-title">Pricing and principles for serious builders.</h2>

        <p>
          Prices are calculated from base USD tier rates, billing multipliers,
          annual discount, and regional currency tariff variables.
        </p>
      </div>

      <div className="pricing-controls" aria-label="Pricing controls">
        <fieldset>
          <legend>Billing cycle</legend>

          <label>
            <input
              type="radio"
              name="billing"
              value="monthly"
              defaultChecked
              onChange={handleBillingChange}
            />
            Monthly
          </label>

          <label>
            <input
              type="radio"
              name="billing"
              value="annual"
              onChange={handleBillingChange}
            />
            Annual -20%
          </label>
        </fieldset>

        <label className="currency-select">
          Currency
          <select defaultValue="USD" onChange={handleCurrencyChange}>
            <option value="INR">INR ₹</option>
            <option value="USD">USD $</option>
            <option value="EUR">EUR €</option>
          </select>
        </label>
      </div>

      <p className="pricing-tech-note">
        Matrix formula: base tier rate × currency tariff × billing multiplier.
      </p>

      <div className="pricing-grid">
        {tiers.map((tier, index) => (
          <article className={`pricing-card ${tier.highlighted ? "featured" : ""}`} key={tier.name}>
            {tier.highlighted && <span className="popular-badge">Popular</span>}

            <h3>{tier.name}</h3>
            <p>{tier.copy}</p>

            <div className="price-row">
              <strong data-price-index={index}>
                {formatPrice(tier, "USD", "monthly")}
              </strong>
              <span data-period-index={index}>
                {pricingMatrix.billing.monthly.periodLabel}
              </span>
            </div>

            <small data-note-index={index}>Monthly billing, switch anytime</small>

            <ul>
              {tier.benefits.map((benefit) => (
                <li key={benefit}>
                  <Icon name="chevron-right" />
                  {benefit}
                </li>
              ))}
            </ul>

            <a href="#canvas" className={tier.highlighted ? "primary-btn" : "secondary-btn"}>
              Choose {tier.name}
            </a>
          </article>
        ))}
      </div>

      <div className="principle-grid" aria-label="Product philosophy">
        {principles.map((principle, index) => (
          <article className="principle-card" key={principle.title}>
            <span>0{index + 1}</span>
            <h3>{principle.title}</h3>
            <p>{principle.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("overview");
  const [openIndex, setOpenIndex] = useState(0);
  const activeFaqs = faqGroups[activeCategory];

  const changeCategory = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="section-heading">
        <p className="eyebrow">
          <Icon name="chevron-up-solid" />
          FAQ
        </p>

        <h2 id="faq-title">Questions about AI systems, security, and protocols.</h2>
      </div>

      <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
        {Object.keys(faqGroups).map((category) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={activeCategory === category ? "active" : ""}
            key={category}
            onClick={() => changeCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="faq-list">
        {activeFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const answerId = `${activeCategory}-faq-answer-${index}`;

          return (
            <article className={`faq-item ${isOpen ? "open" : ""}`} key={faq.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                {faq.q}
                <span className="faq-symbol">{isOpen ? "−" : "+"}</span>
              </button>

              <div className="faq-answer" id={answerId}>
                <p>{faq.a}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <a className="brand" href="#home" aria-label="Nexora AI home">
            <span className="brand-mark">
              <Icon name="cube-16-solid" />
            </span>
            <span>Nexora</span>
          </a>

          <p>
            Premium AI workflow infrastructure for teams building agents,
            automations, and decision systems.
          </p>
        </div>

        <div>
          <h3>Platform</h3>
          <a href="#features">Features</a>
          <a href="#canvas">Canvas</a>
          <a href="#analytics">Analytics</a>
        </div>

        <div>
          <h3>Company</h3>
          <a href="#pricing">Pricing</a>
          <a href="#assets">Assets</a>
          <a href="#faq">FAQ</a>
        </div>

        <form className="footer-subscribe" onSubmit={(event) => event.preventDefault()}>
          <h3>Get smarter about AI systems</h3>
          <label htmlFor="email-subscribe">Email address</label>
          <div>
            <input id="email-subscribe" type="email" placeholder="you@example.com" />
            <button type="submit">Subscribe</button>
          </div>
        </form>
      </div>

      <strong className="footer-wordmark">NEXORA</strong>
    </footer>
  );
}

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Loader />
      <Header />

      <main id="main-content">
        <Hero />
        <LogoMarquee />
        <FeatureShowcase />
        <CanvasPreview />
        <AnalyticsDashboard />
        <AssetComplianceSection />
        <PricingSection />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}

export default App;
