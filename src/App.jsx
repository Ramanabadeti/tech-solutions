function GlassCard({ title, children }) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-lg p-6">
      <h3 className="text-lg font-extrabold text-gray-900">{title}</h3>
      <div className="mt-3 text-gray-700">{children}</div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gray-200 bg-white/70 px-3 py-1 text-sm font-semibold text-gray-800 shadow-sm">
      {children}
    </span>
  );
}

function TestimonialCard({ quote, name, role }) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-lg p-6">
      <p className="text-gray-800 leading-relaxed">“{quote}”</p>
      <div className="mt-5">
        <div className="font-extrabold text-gray-900">{name}</div>
        <div className="text-sm text-gray-600">{role}</div>
      </div>
    </div>
  );
}

function LogoPill({ children }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-sm px-4 py-3 text-sm font-extrabold text-gray-700">
      {children}
    </div>
  );
}


import { useEffect, useMemo, useState } from "react";

function ProjectModal({ open, onClose, project }) {
  const images = useMemo(() => {
    if (!project) return [];
    const extras = project.extraImages ?? [];
    // make sure preview is included first
    const all = [project.preview, ...extras].filter(Boolean);
    // remove duplicates
    return Array.from(new Set(all));
  }, [project]);

  const [idx, setIdx] = useState(0);

  // Reset slide when project changes / modal opens
  useEffect(() => {
    if (open) setIdx(0);
  }, [open, project?.id]);

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  // Close on ESC + Arrow navigation
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, images.length]);

  if (!open || !project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <div className="text-sm font-semibold text-gray-500">{project.tag}</div>
            <h3 className="text-xl font-extrabold text-gray-900">{project.title}</h3>
          </div>

          <button
            onClick={onClose}
            className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            Close ✕
          </button>
        </div>

        <div className="grid gap-0 md:grid-cols-5">
          {/* Carousel */}
          <div className="relative md:col-span-3 bg-gray-50">
            {/* Image */}
            {images.length > 0 ? (
              <img
                src={images[idx]}
                alt={`${project.title} screenshot ${idx + 1}`}
                className="h-[320px] w-full object-contain md:h-[560px]"
              />
            ) : (
              <div className="h-[320px] md:h-[560px] flex items-center justify-center text-gray-500">
                No preview available
              </div>
            )}

            {/* Prev/Next Buttons */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 border border-gray-200 px-3 py-2 text-sm font-bold text-gray-900 shadow hover:bg-white"
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  onClick={next}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 border border-gray-200 px-3 py-2 text-sm font-bold text-gray-900 shadow hover:bg-white"
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}

            {/* Dots */}
            {images.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      i === idx ? "bg-black/70" : "bg-black/20 hover:bg-black/35"
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="md:col-span-2 p-5">
            <p className="text-gray-700 leading-relaxed">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm font-semibold text-gray-800"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Optional hint */}
            {images.length > 1 && (
              <div className="mt-4 text-xs text-gray-500">
                Tip: use ← → arrow keys to switch images.
              </div>
            )}

            {project.links?.length ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-black px-4 py-2 text-sm font-semibold text-white shadow hover:scale-[1.02] transition"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}


function ProjectCard({ project, onOpen }) {
  return (
    <button
      onClick={() => onOpen(project)}
      className="group text-left rounded-3xl bg-white shadow-xl overflow-hidden hover:-translate-y-2 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      <div className="relative">
        <img src={project.thumb} alt={project.title} className="h-52 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 opacity-0 group-hover:opacity-100 transition" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition">
          <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-extrabold text-gray-900">
            Preview
          </span>
          <span className="rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">
            Click to open
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="text-xs font-bold text-gray-500">{project.tag}</div>
        <h3 className="mt-1 font-extrabold text-lg text-gray-900">{project.title}</h3>
        <p className="text-gray-600 text-sm mt-2 line-clamp-3">{project.description}</p>
      </div>
    </button>
  );
}

function ServiceCard({ title, desc, bullets, icon }) {
  return (
    <div className="group rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-lg p-6 hover:-translate-y-1 transition">
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-2xl border border-white/70 bg-white/70 shadow-sm flex items-center justify-center">
          <span className="text-xl">{icon}</span>
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-extrabold text-gray-900">{title}</h3>
          <p className="mt-2 text-gray-700 leading-relaxed">{desc}</p>

          <ul className="mt-4 space-y-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600/10 text-indigo-700 font-black">
                  ✓
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <span className="inline-flex items-center rounded-full border border-gray-200 bg-white/70 px-3 py-1 text-xs font-bold text-gray-800">
              Typical delivery: 3–10 days
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInput({ label, children }) {
  return (
    <label className="block">
      <div className="text-sm font-bold text-gray-700">{label}</div>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function ContactSection() {
  const [status, setStatus] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    // For now: no backend — open email draft
    const form = new FormData(e.currentTarget);
    const name = form.get("name")?.toString() || "";
    const email = form.get("email")?.toString() || "";
    const message = form.get("message")?.toString() || "";

    const subject = encodeURIComponent(`Project Request from ${name || "Website"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
    );

    window.location.href = `mailto:vbadeti4@gmail.com?subject=${subject}&body=${body}`;
    setStatus("Opening your email app…");
  };

  return (
    <section id="contact" className="py-16">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">Contact</h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Tell me what you need. I’ll reply with a plan and timeline.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {/* Left info */}
        <div className="rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-lg p-7">
          <div className="text-sm font-bold text-gray-500">Email</div>
          <div className="mt-2 text-xl font-extrabold text-gray-900">
            ramanabadeti2@gmail.com
          </div>

          <div className="mt-6 space-y-3 text-gray-700">
            <div className="flex gap-3">
              <span className="font-black text-indigo-700">✓</span>
              <span>Websites, dashboards, and business tools</span>
            </div>
            <div className="flex gap-3">
              <span className="font-black text-indigo-700">✓</span>
              <span>Fast delivery + clean UI</span>
            </div>
            <div className="flex gap-3">
              <span className="font-black text-indigo-700">✓</span>
              <span>Deployment + ongoing support</span>
            </div>
          </div>

          <a
            className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow hover:scale-[1.02] transition"
            href="mailto:ramanabadeti2@gmail.com?subject=Project%20Request"
          >
            Email me
          </a>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-lg p-7">
          <form onSubmit={onSubmit} className="space-y-5">
            <ContactInput label="Your name">
              <input
                name="name"
                required
                placeholder="Raman"
                className="w-full rounded-2xl border border-gray-200 bg-white/70 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </ContactInput>

            <ContactInput label="Your email">
              <input
                name="email"
                type="email"
                required
                placeholder="you@email.com"
                className="w-full rounded-2xl border border-gray-200 bg-white/70 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </ContactInput>

            <ContactInput label="Project details">
              <textarea
                name="message"
                required
                placeholder="What do you want to build? Timeline? Budget range?"
                className="w-full min-h-[140px] rounded-2xl border border-gray-200 bg-white/70 px-4 py-3 text-gray-900 outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </ContactInput>

            <button
              type="submit"
              className="w-full rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow hover:scale-[1.01] transition"
            >
              Send message
            </button>

            {status ? <div className="text-xs text-gray-600">{status}</div> : null}
          </form>
        </div>
      </div>
    </section>
  );
}


export default function App() {
  
  const [open, setOpen] = useState(false);
const [active, setActive] = useState(null);

const projects = useMemo(
  () => [
    {
      id: "payroll",
      tag: "Fullstack • Payroll",
      title: "Payroll Management + PDF Email",
      thumb: "/payroll1.png",
      preview: "/payroll1.png",
      extraImages: ["/payroll2.png"],
      description:
        "Employee clock-in/out system with automatic pay calculation and PDF payroll summary emailed to recipients.",
      tech: ["React", "Node.js", "Excel", "PDF", "Email"],
      links: [], // add later if you have live demo / github
    },
    {
      id: "timesheet",
      tag: "Dashboard • Timesheet",
      title: "Employee Time Sheet Dashboard",
      thumb: "/payroll2.png",
      preview: "/payroll2.png",
      extraImages: ["/dashboard2.png"],
      description:
        "Centralized time sheet view with totals and employee activity tracking. Built for managers to review hours quickly.",
      tech: ["React", "Admin UI", "Tables", "Reporting"],
      links: [],
    },
    {
      id: "stagedecor",
      tag: "Business Website",
      title: "StageDecor Website + Gallery",
      thumb: "/stagedecor1.png",
      preview: "/stagedecor1.png",
      extraImages: ["/stagedecor2.png"],
      description:
        "Service showcase site with gallery, navigation, and contact flow. Designed to convert visitors into inquiries.",
      tech: ["React", "UI/UX", "Gallery", "Responsive"],
      links: [],
    },
  ],
  []
);

const openModal = (project) => {
  setActive(project);
  setOpen(true);
};

const closeModal = () => {
  setOpen(false);
  setActive(null);
};


  return (
    <div className="min-h-screen relative overflow-x-hidden bg-white text-black">
      {/* Soft gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-blue-50 to-purple-50" />

      {/* Soft colorful tech glows */}
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(99,102,241,0.5), transparent 60%)",
        }}
      />
      <div
        className="absolute top-20 right-[-200px] w-[500px] h-[500px] rounded-full blur-3xl opacity-40"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(236,72,153,0.5), transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-[-200px] left-[30%] w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.5), transparent 60%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Top nav (simple for now) */}
        <header className="sticky top-0 z-50">
          <div className="mx-auto max-w-6xl px-6 pt-4">
            <div className="rounded-3xl border border-white/60 bg-white/80 backdrop-blur-xl shadow-sm">
              <div className="flex items-center justify-between px-6 py-4">
                <div className="font-extrabold tracking-tight text-gray-900">
                  Tech Solutions<span className="text-indigo-600">.</span>
                </div>

                <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-gray-700">
                  <a className="hover:text-gray-900" href="#work">Work</a>
                  <a className="hover:text-gray-900" href="#services">Services</a>
                  <a className="hover:text-gray-900" href="#contact">Contact</a>
                </nav>

                <a
                  href="#contact"
                  className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white shadow hover:scale-[1.02] transition"
                >
                  Request Project
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="pt-16 pb-10 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-indigo-600 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Exceptional Code,
            </span>
            <br />
            Scalable Solutions.
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg leading-relaxed">
            I build modern websites and web applications with clean architecture,
            fast performance, and scalable design.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button className="px-7 py-3 rounded-full bg-black text-white font-semibold shadow hover:scale-105 transition">
              Request Project
            </button>
            <button className="px-7 py-3 rounded-full bg-white/70 border border-gray-200 text-gray-900 font-semibold shadow-sm hover:bg-white transition">
              See Work
            </button>
          </div>

          {/* Tech pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <Pill>React</Pill>
            <Pill>Node.js</Pill>
            <Pill>Express</Pill>
            <Pill>MongoDB</Pill>
            <Pill>PostgreSQL</Pill>
            <Pill>Tailwind</Pill>
          </div>
        </section>

        {/* Glass cards */}
        <section id="services" className="scroll-mt-32 py-16">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="hover:-translate-y-1 transition">
              <GlassCard title="Website Development">
                Business websites, landing pages, portfolios — fast, responsive, and SEO-friendly.
              </GlassCard>
            </div>
            <div className="hover:-translate-y-1 transition">
              <GlassCard title="Web App Development">
                Dashboards, admin panels, booking systems, and custom tools built to scale.
              </GlassCard>
            </div>
            <div className="hover:-translate-y-1 transition">
              <GlassCard title="Tech Support">
                Bug fixes, performance improvements, deployments, and ongoing maintenance.
              </GlassCard>
            </div>
          </div>
        </section>

        <section id="services" className="py-16">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">Services</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              I help businesses launch fast with clean UI, scalable code, and reliable support.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <ServiceCard
              icon="💻"
              title="Website Development"
              desc="Modern, mobile-friendly websites built to look premium and load fast."
              bullets={[
                "Landing pages & business websites",
                "SEO-ready structure",
                "Responsive design (mobile + desktop)",
                "Hosting & domain help",
              ]}
            />

            <ServiceCard
              icon="⚙️"
              title="Web App Development"
              desc="Custom web applications for operations, dashboards, and internal tools."
              bullets={[
                "Admin dashboards & portals",
                "Authentication & role access",
                "APIs + database integration",
                "Performance & scalability",
              ]}
            />

            <ServiceCard
              icon="🛠️"
              title="Tech Support"
              desc="Fix issues, improve speed, deploy your app, and keep everything stable."
              bullets={[
                "Bug fixes & feature updates",
                "Deployments (Vercel/Netlify)",
                "Performance optimization",
                "Ongoing maintenance",
              ]}
            />
          </div>

          {/* CTA bar */}
          <div className="mt-10 rounded-3xl border border-white/60 bg-white/40 backdrop-blur-xl shadow-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-gray-500">Quick start</div>
              <div className="text-xl font-extrabold text-gray-900">
                Have a project idea? Let’s build it.
              </div>
              <div className="mt-1 text-gray-700">
                Tell me what you need — I’ll reply with a plan + timeline.
              </div>
            </div>

            <a
              href="#contact"
              className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow hover:scale-[1.02] transition"
            >
              Get a Free Quote
            </a>
          </div>
        </section>
        {/* logo section */}
        <section id="testimonials" className="py-16">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">Trusted & Results-Driven</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Clear communication, fast delivery, and clean code that’s easy to maintain.
            </p>
          </div>

          {/* Logos */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <LogoPill>React</LogoPill>
            <LogoPill>Node.js</LogoPill>
            <LogoPill>Vite</LogoPill>
            <LogoPill>Tailwind</LogoPill>
            <LogoPill>MongoDB</LogoPill>
            <LogoPill>PostgreSQL</LogoPill>
            <LogoPill>Vercel</LogoPill>
            <LogoPill>Netlify</LogoPill>
          </div>

          {/* Testimonials */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <TestimonialCard
              quote="Delivered exactly what we needed and explained everything clearly. The UI looks professional and the app runs fast."
              name="Client"
              role="Small Business Owner"
            />
            <TestimonialCard
              quote="Great communication and quick turnaround. The payroll workflow is smooth and saved us a lot of time."
              name="Manager"
              role="Operations"
            />
            <TestimonialCard
              quote="Very reliable. Fixed bugs, improved performance, and helped deploy the project without issues."
              name="Founder"
              role="Startup"
            />
          </div>

          {/* CTA */}
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-white shadow hover:scale-[1.02] transition"
            >
              Let’s talk →
            </a>
          </div>
        </section>
        {/* Portfolio Section */}
        <section id="work" className="scroll-mt-32 py-16">
          <h2 className="text-3xl font-extrabold text-center text-gray-900">
            Selected Work
          </h2>
          <p className="text-center text-gray-600 mt-3 max-w-xl mx-auto">
            Real-world applications built for production use.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={openModal} />
            ))}
          </div>

          <ProjectModal open={open} onClose={closeModal} project={active} />
        </section>
        <ContactSection/>

        


      </div>
      
    </div>
    
  );
  
}
