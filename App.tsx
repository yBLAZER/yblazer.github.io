import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import { ArrowUpRight, Check, Copy, Github } from "lucide-react";

const shellStyle = { boxSizing: "border-box" as const, paddingTop: "var(--safe-area-inset-top)" };

function SectionHead({ num, label, title }: { num: string; label: string; title: string }) {
  return (
    <div className="mb-[30px] flex items-start gap-[clamp(12px,3vw,20px)]">
      <span className="mt-[3px] shrink-0 border border-[var(--line-2)] bg-white/[0.03] px-[10px] py-[5px] text-[10px] leading-none tracking-[.2em] text-[#d4d4d8] [font-variant-numeric:tabular-nums]">{num}</span>
      <div className="flex min-w-0 flex-col">
        <p className="mb-[10px] text-[11px] uppercase tracking-[.3em] text-[#d4d4d8]">{label}</p>
        <h2 className="mb-0 text-[clamp(1.4rem,4.2vw,2rem)] font-extralight leading-tight tracking-[.05em] text-white">{title}</h2>
      </div>
    </div>
  );
}

function Tag({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <span className={`px-[9px] py-[4px] text-[9px] uppercase tracking-[.16em] ${strong ? "border border-white/40 bg-white/[0.07] text-white" : "border border-[var(--line-2)] bg-white/[0.02] text-[var(--muted)]"}`}>{children}</span>
  );
}

function Spider() {
  return (
    <div className="spider-wrap" aria-hidden="true">
      <span className="spider-thread" />
      <svg className="spider-body" width="36" height="30" viewBox="0 0 36 30" fill="none" aria-hidden="true">
        <g stroke="#c9c9cf" strokeWidth="1" strokeLinecap="round">
          <path d="M11 9 L4 3" /><path d="M11 11 L3 10" /><path d="M11 14 L4 19" /><path d="M12 17 L8 24" />
          <path d="M25 9 L32 3" /><path d="M25 11 L33 10" /><path d="M25 14 L32 19" /><path d="M24 17 L28 24" />
        </g>
        <ellipse cx="18" cy="15" rx="6.5" ry="8" fill="#17171b" stroke="#c9c9cf" strokeWidth="1" />
        <circle cx="18" cy="7" r="3" fill="#17171b" stroke="#c9c9cf" strokeWidth="1" />
        <circle cx="16.5" cy="6.5" r="0.7" fill="#e4e4e7" /><circle cx="19.5" cy="6.5" r="0.7" fill="#e4e4e7" />
      </svg>
    </div>
  );
}

function ProjectImage({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="m-0 flex min-w-0 flex-col overflow-hidden bg-[#0d0d0f]">
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--line)] bg-[#0d0d0f]">
        {!failed ? (
          <img src={src} alt={alt} onError={() => setFailed(true)} className="h-full w-full object-cover" />
        ) : (
          <span className="px-4 text-center text-[10px] uppercase tracking-[.2em] text-[#6f6f78]">Imagem na pasta images/</span>
        )}
      </div>
      <figcaption className="px-3 py-2 text-[10px] uppercase tracking-[.2em] text-[var(--muted)]">{caption}</figcaption>
    </figure>
  );
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const discordRef = useRef<HTMLInputElement>(null);
  const [copied, setCopied] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    const comment = document.createComment(" No GitHub Pages (yblazer.github.io) as imagens carregam da pasta images/ na raiz do repositorio, junto com index.html. No preview do artefato, links externos sao bloqueados e os arquivos de images/ podem nao estar presentes, por isso as molduras ficam reservadas mesmo se a imagem nao carregar. ");
    const root = document.documentElement;
    if (root.firstChild && root.firstChild.nodeType === 8) return;
    root.insertBefore(comment, root.firstChild);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#4a4a52";
      ctx.globalAlpha = 0.07;
      ctx.lineWidth = 1;
      const threads: Array<[number, number, number, number]> = [
        [0, 0, W * 0.16, H * 0.1],
        [W, 0, W * 0.86, H * 0.08],
        [0, H, W * 0.14, H * 0.92],
      ];
      threads.forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };
    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    setup();
    void reduce;
    const onResize = () => setup();
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("resize", onResize); };
  }, []);

  const copyDiscord = () => {
    const input = discordRef.current; if (!input) return;
    input.focus(); input.select();
    try { document.execCommand("copy"); setCopied(true); } catch { setCopied(false); }
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div data-safe-area-inset-root style={shellStyle} className="relative min-h-[100dvh] overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <canvas ref={canvasRef} className="web-canvas" aria-hidden="true" />
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-20 flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--line)] bg-[rgba(8,8,10,0.86)] px-[clamp(18px,5vw,44px)] py-4 backdrop-blur-md">
        <a href="#topo" className="text-[14px] font-light tracking-[.34em] text-white no-underline">BLAZER<span className="text-white">_</span></a>
        <nav aria-label="Navegação" className="flex flex-wrap items-center justify-center gap-x-[clamp(12px,3vw,26px)] gap-y-2">
          <a className="nav-link text-[11px] uppercase tracking-[.2em] text-[var(--muted)] no-underline" href="#sobre">Sobre</a>
          <a className="nav-link text-[11px] uppercase tracking-[.2em] text-[var(--muted)] no-underline" href="#blackhole">BlackHole</a>
          <a className="nav-link text-[11px] uppercase tracking-[.2em] text-[var(--muted)] no-underline" href="#topbar">TopBar</a>
          <a className="nav-link text-[11px] uppercase tracking-[.2em] text-[var(--muted)] no-underline" href="#skills">Skills</a>
          <a className="nav-link text-[11px] uppercase tracking-[.2em] text-[var(--muted)] no-underline" href="#contato">Contato</a>
        </nav>
      </header>

      <main className="relative z-[1]">
        <div id="topo" className="relative mx-auto max-w-[880px] px-[clamp(18px,5vw,40px)] py-[clamp(60px,12vh,110px)] pb-[clamp(50px,9vw,80px)] text-center">
          <Spider />
          <div className="relative mx-auto mb-6 flex h-[clamp(120px,28vw,160px)] w-[clamp(120px,28vw,160px)] items-center justify-center overflow-hidden rounded-full border border-[#3a3a41] bg-[#17171b] text-[52px] font-extralight tracking-[.08em] text-white shadow-[0_0_0_6px_rgba(255,255,255,0.04)]" aria-label="Avatar de Blazer">
            <span aria-hidden="true">B</span>
            {!avatarFailed && (
              <img src="images/avatar.jpg" alt="Avatar de Blazer" onError={() => setAvatarFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
            )}
          </div>
          <h1 className="hero-name">Blazer</h1>
          <p className="mx-auto max-w-[520px] text-[clamp(.92rem,2.6vw,1rem)] text-[var(--muted)]">Desenvolvedor Roblox · Luau · Programação &amp; UI</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <a href="#blackhole" className="btn btn-primary border border-[var(--line-2)] bg-[var(--surface)] px-6 py-3 text-[11px] uppercase tracking-[.2em] no-underline">BlackHole</a>
            <a href="#topbar" className="btn btn-primary border border-[var(--line-2)] bg-[var(--surface)] px-6 py-3 text-[11px] uppercase tracking-[.2em] no-underline">TopBar</a>
            <a href="https://github.com/yBLAZER" target="_blank" rel="noopener" className="btn flex items-center gap-2 border border-[var(--line-2)] bg-[var(--surface)] px-6 py-3 text-[11px] uppercase tracking-[.2em] no-underline"><Github size={15} />GitHub</a>
          </div>
        </div>

        <section id="sobre" className="border-t border-[var(--line)] bg-[rgba(8,8,10,0.35)] px-0 py-[clamp(52px,9vw,90px)]">
          <div className="mx-auto max-w-[880px] px-[clamp(18px,5vw,40px)]">
            <SectionHead num="01" label="Sobre" title="Meus trabalhos no Roblox." />
            <div className="max-w-[640px] text-[var(--muted)]">
              <p className="mb-3">Desenvolve no <strong className="font-normal text-white">Roblox Studio</strong> usando <strong className="font-normal text-white">Luau (Lua)</strong>. Projetos: <strong className="font-normal text-white">BlackHole</strong> e <strong className="font-normal text-white">TopBar - Blazer</strong>.</p>
              <p>Sabe rastrear e entender <strong className="font-normal text-white">bugs e logs</strong>. Foco 100% em Roblox, com especialidade em <strong className="font-normal text-white">programação e interface</strong>.</p>
            </div>
            <div className="mt-[26px] grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-px border border-[var(--line)] bg-[var(--line)]">
              {[["Foco", "Roblox Studio"], ["Linguagem", "Luau (Lua)"], ["Especialidade", "Programação & UI"], ["Atuação", "Sistemas & Interface"]].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-[5px] bg-[rgba(14,14,16,0.7)] px-4 py-[14px]"><span className="text-[9px] uppercase tracking-[.24em] text-[var(--muted-2)]">{k}</span><span className="text-[.92rem] font-normal tracking-[.02em] text-white">{v}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section id="blackhole" className="border-t border-[var(--line)] bg-[rgba(8,8,10,0.35)] py-[clamp(52px,9vw,90px)]">
          <div className="mx-auto max-w-[880px] px-[clamp(18px,5vw,40px)]">
            <SectionHead num="02" label="Projeto · 01" title="BlackHole." />
            <article className="card overflow-hidden">
              <div className="grid grid-cols-1 gap-px border-b border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
                <ProjectImage src="images/blackhole.gif" alt="BlackHole no Roblox Studio" caption="BlackHole no Roblox Studio" />
                <ProjectImage src="images/blackhole-cena.png" alt="Cena do BlackHole no Roblox Studio" caption="BlackHole no Roblox Studio" />
              </div>
              <div className="flex flex-col gap-2.5 px-[22px] py-[26px]">
                <span className="self-start border border-white/40 px-2 py-[3px] text-[9px] uppercase tracking-[.2em] text-white">Programação · Sistema</span>
                <h3 className="text-[1.25rem] font-normal tracking-[.03em] text-[#f4f4f8]">BlackHole</h3>
                <p className="text-[.94rem] leading-[1.6] text-[var(--muted)]">Sistema do buraco negro com <strong className="font-normal text-white">lógica</strong>, <strong className="font-normal text-white">comportamento</strong> e <strong className="font-normal text-white">estrutura organizada</strong> no Roblox Studio.</p>
                <ul className="mt-1 grid list-none gap-1.5">
                  {["Lógica do buraco negro", "Estrutura em módulos", "Comportamento e interação"].map((item) => <li key={item} className="relative pl-4 text-[.9rem] text-[var(--muted)] before:absolute before:left-0 before:top-[.72em] before:h-px before:w-[6px] before:bg-white">{item}</li>)}
                </ul>
                <div className="mt-1.5 flex flex-wrap gap-1.5"><Tag strong>Luau</Tag><Tag strong>Roblox Studio</Tag><Tag>Sistemas</Tag><Tag>Programação</Tag></div>
              </div>
            </article>
          </div>
        </section>

        <section id="topbar" className="border-t border-[var(--line)] bg-[rgba(8,8,10,0.35)] py-[clamp(52px,9vw,90px)]">
          <div className="mx-auto max-w-[880px] px-[clamp(18px,5vw,40px)]">
            <SectionHead num="03" label="Projeto · 02" title="TopBar - Blazer." />
            <article className="card overflow-hidden">
              <div className="grid grid-cols-1 gap-px border-b border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
                <ProjectImage src="images/topbar-codes.png" alt="TopBar - Codes" caption="Codes" />
                <ProjectImage src="images/topbar-config.png" alt="TopBar - Config" caption="Config" />
                <ProjectImage src="images/topbar-pasta.png" alt="TopBar - Pastas" caption="Pastas" />
              </div>
              <div className="flex flex-col gap-2.5 px-[22px] py-[26px]">
                <span className="self-start border border-white/40 px-2 py-[3px] text-[9px] uppercase tracking-[.2em] text-white">UI · Sistema próprio</span>
                <h3 className="text-[1.25rem] font-normal tracking-[.03em] text-[#f4f4f8]">TopBar - Blazer</h3>
                <p className="text-[.94rem] leading-[1.6] text-[var(--muted)]">Sistema de topbar <strong className="font-normal text-white">feito por mim</strong>, com funções parecidas com as do TopbarPlus, porém mais <strong className="font-normal text-white">minimalista nas configurações</strong>.</p>
                <ul className="mt-1 grid list-none gap-1.5">
                  {["Botões personalizados (ex.: Codes e Config)", "Visual limpo e minimalista", "Estrutura organizada em módulos"].map((item) => <li key={item} className="relative pl-4 text-[.9rem] text-[var(--muted)] before:absolute before:left-0 before:top-[.72em] before:h-px before:w-[6px] before:bg-white">{item}</li>)}
                </ul>
                <div className="mt-1.5 flex flex-wrap items-end gap-[14px] border border-[var(--line)] bg-black/30 p-3">
                  <div className="mono min-w-0 flex-1 text-[.82rem] leading-[1.8] text-[var(--muted)] [overflow-wrap:anywhere]"><b className="font-normal text-white">TopbarSystem</b><br />├── <b className="font-normal text-white">Client</b><br />├── <b className="font-normal text-white">Config</b><br />├── <b className="font-normal text-white">Themes</b><br />└── <b className="font-normal text-white">Topbar</b></div>
                  <span className="text-[10px] uppercase tracking-[.2em] text-[var(--muted-2)]">Estrutura da pasta no Roblox Studio</span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5"><Tag strong>Luau</Tag><Tag strong>UI / HUD</Tag><Tag strong>Roblox Studio</Tag><Tag>Sistemas</Tag></div>
              </div>
            </article>
          </div>
        </section>

        <section id="skills" className="border-t border-[var(--line)] bg-[rgba(8,8,10,0.35)] py-[clamp(52px,9vw,90px)]">
          <div className="mx-auto max-w-[880px] px-[clamp(18px,5vw,40px)]">
            <SectionHead num="04" label="Skills" title="O que eu uso." />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[14px]">
              {[
                ["Core", ["Luau (Lua)", "Roblox Studio"]],
                ["Programação", ["Sistemas de Gameplay", "Lógica Cliente/Servidor", "Otimização"]],
                ["Interface", ["UI / HUD Customizada", "Menus & HUDs", "Sistemas de Interface"]],
                ["Qualidade", ["Debug", "Análise de Erros & Logs"]],
              ].map(([title, chips]) => (
                <div key={title as string} className="card px-[18px] py-4">
                  <h3 className="mb-2.5 text-[9px] font-normal uppercase tracking-[.26em] text-white">{title}</h3>
                  <div className="flex flex-wrap gap-1.5">{(chips as string[]).map((c, i) => <span key={c} className={`px-[10px] py-[6px] text-[10px] uppercase tracking-[.1em] ${i < 2 && title === "Core" ? "border border-white/40 text-white" : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"}`}>{c}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="border-t border-[var(--line)] bg-[rgba(8,8,10,0.35)] py-[clamp(52px,9vw,90px)] text-center">
          <div className="mx-auto max-w-[880px] px-[clamp(18px,5vw,40px)]">
            <p className="mb-[10px] text-[11px] uppercase tracking-[.3em] text-[#d4d4d8]">Contato</p>
            <h2 className="mb-[22px] text-[clamp(1.4rem,4.2vw,2rem)] font-extralight tracking-[.05em] text-white">Bora criar algo?</h2>
            <a href="https://github.com/yBLAZER" target="_blank" rel="noopener" className="inline-flex items-center gap-2 border-b border-[var(--line-2)] pb-1.5 text-[clamp(1.1rem,4.6vw,1.7rem)] font-extralight tracking-[.08em] text-white no-underline transition hover:border-white">github.com/yBLAZER <ArrowUpRight size={22} /></a>
            <div className="mt-6 flex justify-center">
              <button type="button" onClick={copyDiscord} aria-label="Copiar usuário do Discord" className={`btn flex w-full max-w-[420px] flex-col items-center justify-center gap-2 border bg-[var(--surface)] px-[22px] py-[13px] ${copied ? "border-white" : "border-[var(--line-2)]"}`}>
                <span className="flex flex-wrap items-center justify-center gap-3"><span className="border border-[var(--line-2)] px-[9px] py-[3px] text-[10px] uppercase tracking-[.24em] text-white">Discord</span><span className="text-[1.05rem] tracking-[.1em] text-white">yblazer0381</span>{copied ? <Check size={17} /> : <Copy size={15} />}</span>
                <span className="text-[10px] uppercase tracking-[.2em] text-[var(--muted-2)]">{copied ? "Copiado!" : "Clique para copiar"}</span>
              </button>
            </div>
            <label className="sr-only" htmlFor="discord-user">Usuário do Discord</label>
            <input ref={discordRef} id="discord-user" readOnly value="yblazer0381" className="sr-only" />
            <p className="sr-only">O nome de usuário aparece no botão acima e pode ser selecionado para copiar.</p>
          </div>
        </section>
      </main>

      <footer className="relative z-[1] flex flex-wrap justify-between gap-2.5 border-t border-[var(--line)] bg-[rgba(8,8,10,0.7)] px-[clamp(18px,5vw,44px)] py-6 text-[10px] uppercase tracking-[.2em] text-[#524d5c]">
        <span>Blazer © 2026</span><span>Discord: yblazer0381</span>
      </footer>
    </div>
  );
}
