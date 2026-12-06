import { useEffect, useRef, useState } from "react";
import "./App.css";

type Project = {
  name: string;
  type: string;
  description: string;
  technologies: string[];
  repository: string;
  details: string[];
  images: string[];
};

type ImageDeckProps = {
  images: string[];
  label: string;
};

const imageCaptions: Record<string, string> = {
  "cis-login.png": "Tela de acesso ao sistema.",
  "cis-dashboard.png": "Painel principal com visão geral das operações.",
  "cis-fornecedores.png": "Área de consulta e gerenciamento de fornecedores.",
  "caza-caixa.png": "Tela de acompanhamento das movimentações de caixa.",
  "caza-relatorio.png": "Relatório para visualização das informações da operação.",
  "caza-insumos.png": "Área de organização e acompanhamento de insumos.",
  "gestoque-login.png": "Tela de autenticação do sistema.",
  "gestoque-fornecedores.png": "Área administrativa de fornecedores.",
  "gestoque-produtos.png": "Listagem e gerenciamento de produtos.",
  "sistema-escolar-boas-vindas.png": "Tela inicial da aplicação escolar.",
  "sistema-escolar-alunos.png": "Área de cadastro e consulta de alunos.",
  "sistema-escolar-menu.png": "Menu principal e navegação entre áreas.",
  "computacao-grafica-ablacao.png": "Análise de ablação das métricas de segmentação 3D.",
  "computacao-grafica-dashboard.png": "Painel de visualização dos experimentos de segmentação.",
  "computacao-grafica-benchmark-resultados.png": "Resultados comparativos do benchmark de representações volumétricas.",
};

function getImageCaption(image: string) {
  const filename = image.split("/").pop() ?? "";
  return imageCaptions[filename] ?? "Registro visual do projeto.";
}

const projects: Project[] = [
  {
    name: "Sistema CIS",
    type: "Projeto independente",
    description:
      "Sistema de gestão de caixa e operações, reconstruído como demonstração com dados fictícios.",
    technologies: ["Python", "Streamlit", "Supabase"],
    repository: "https://github.com/thalitamamorim/Sistema-CIS",
    details: [
      "Projeto voltado à organização de operações de caixa e informações financeiras.",
      "A versão demonstrativa foi reconstruída com dados fictícios para apresentação.",
      "Tecnologias utilizadas: Python, Streamlit e Supabase.",
    ],
    images: [
      "/cis/cis-login.png",
      "/cis/cis-dashboard.png",
      "/cis/cis-fornecedores.png",
    ],
  },
  {
    name: "Caza",
    type: "Projeto demonstrativo",
    description:
      "Aplicação independente criada para demonstrar uma proposta de organização e visualização de informações.",
    technologies: ["Python", "Streamlit", "Pandas", "SQLite"],
    repository: "https://github.com/thalitamamorim/Caza",
    details: [
      "Projeto independente desenvolvido como demonstração de uma solução digital.",
      "Utiliza Python e bibliotecas voltadas à organização e apresentação de dados.",
      "Foi desenvolvido com dados fictícios para demonstrar o funcionamento da proposta.",
    ],
    images: [
      "/caza/caza-caixa.png",
      "/caza/caza-relatorio.png",
      "/caza/caza-insumos.png",
    ],
  },
];

const collaborations = [
  {
    name: "G-Estoque",
    description:
      "Contribuições em um sistema de gerenciamento de estoque, incluindo rotas e serviços administrativos, interface de login e área administrativa.",
    technologies: ["Python", "FastAPI", "Flet", "SQLAlchemy"],
    images: [
      "/gestoque/gestoque-login.png",
      "/gestoque/gestoque-fornecedores.png",
      "/gestoque/gestoque-produtos.png",
    ],
    links: [
      {
        label: "PR #5 — Rotas e serviços administrativos",
        url: "https://github.com/Eduardo-exe/Gerenciamento-de-estoque-de-microempresas---PDS/pull/5",
      },
      {
        label: "PR #6 — Interface de login",
        url: "https://github.com/Eduardo-exe/Gerenciamento-de-estoque-de-microempresas---PDS/pull/6",
      },
      {
        label: "PR #7 — Interface administrativa",
        url: "https://github.com/Eduardo-exe/Gerenciamento-de-estoque-de-microempresas---PDS/pull/7",
      },
    ],
  },
  {
    name: "Sistema Escolar",
    description:
      "Participação no desenvolvimento de uma aplicação acadêmica em Java, com telas de cadastro e navegação entre áreas do sistema.",
    technologies: ["Java", "Java Swing"],
    images: [
      "/sistema-escolar/sistema-escolar-boas-vindas.png",
      "/sistema-escolar/sistema-escolar-alunos.png",
      "/sistema-escolar/sistema-escolar-menu.png",
    ],
    links: [
      {
        label: "PR #1 — Telas de cadastro",
        url: "https://github.com/RhuanYuri/p3-paradigmas-escola/pull/1",
      },
      {
        label: "PR #2 — Ajustes no cadastro de turmas",
        url: "https://github.com/RhuanYuri/p3-paradigmas-escola/pull/2",
      },
      {
        label: "PR #3 — Menu e navegação",
        url: "https://github.com/RhuanYuri/p3-paradigmas-escola/pull/3",
      },
    ],
  },
];

const academicProjects = [
  {
    number: "01",
    category: "Projeto acadêmico",
    title: "Sistema de Apoio à Decisão",
    description: "Projeto em desenvolvimento.",
    focus: [],
    symbol: "SAD",
  },
  {
    number: "02",
    category: "Estudo e pesquisa",
    title:
      "Segmentação 3D de Fluidos: Análise e Benchmark de Representações Volumétricas",
    description:
      "Estudo acadêmico com experimentos no Pipe Flow OpenFOAM, envolvendo segmentação e representação volumétrica de fluidos, análise comparativa de métricas e visualização 3D.",
    focus: [
      "Segmentação 3D",
      "Representações volumétricas",
      "OpenFOAM",
    ],
    symbol: "3D",
    images: [
      "/computacao-grafica/computacao-grafica-ablacao.png",
      "/computacao-grafica/computacao-grafica-dashboard.png",
      "/computacao-grafica/computacao-grafica-benchmark-resultados.png",
    ],
  },
];

function ImageDeck({ images, label }: ImageDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (images.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    if (zoomedIndex === null) return;

    const dialog = dialogRef.current;
    const previousFocus = openerRef.current;
    const getFocusableElements = () =>
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomedIndex(null);
        return;
      }

      if (event.key === "ArrowRight") {
        setZoomedIndex((current) => current === null ? 0 : (current + 1) % images.length);
        return;
      }

      if (event.key === "ArrowLeft") {
        setZoomedIndex((current) => current === null ? 0 : (current - 1 + images.length) % images.length);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [zoomedIndex, images.length]);

  if (images.length === 0) return null;

  const visibleImages = [
    {
      image: images[(activeIndex + 2) % images.length],
      position: "back",
    },
    {
      image: images[(activeIndex + 1) % images.length],
      position: "middle",
    },
    {
      image: images[activeIndex],
      position: "front",
    },
  ];

  return (
    <>
      <div className="image-deck" aria-label={`Galeria: ${label}`}>
        {visibleImages.map((item, index) => (
          <button
            className={`image-deck-card image-deck-card--${item.position}`}
            type="button"
            key={`${item.image}-${item.position}`}
            onClick={(event) => {
              openerRef.current = event.currentTarget;
              setZoomedIndex(images.indexOf(item.image));
            }}
            aria-label={`Ampliar imagem ${index + 1} de ${label}`}
          >
            <img
              src={item.image}
              alt={`${label} — imagem ${index + 1}`}
              loading="lazy"
            />

            {item.position === "front" && (
              <span className="image-deck-zoom" aria-hidden="true">
                <span>⌕</span>
              </span>
            )}
          </button>
        ))}

        <span className="image-deck-caption">
          {label} · Clique para ampliar
        </span>
      </div>

      {zoomedIndex !== null && (
        <div className="image-zoom-backdrop" role="presentation" onClick={() => setZoomedIndex(null)}>
          <div className="image-zoom-content" ref={dialogRef} role="dialog" aria-modal="true" aria-label={`Galeria ampliada: ${label}`} onClick={(event) => event.stopPropagation()}>
            <button className="image-zoom-close" ref={closeButtonRef} type="button" onClick={() => setZoomedIndex(null)} aria-label="Fechar galeria ampliada">×</button>
            {images.length > 1 && <button className="image-zoom-nav image-zoom-prev" type="button" onClick={() => setZoomedIndex((current) => current === null ? 0 : (current - 1 + images.length) % images.length)} aria-label="Ver imagem anterior">‹</button>}
            <img src={images[zoomedIndex]} alt={`${label} — imagem ${zoomedIndex + 1} de ${images.length}`} />
            <p className="image-zoom-caption">{getImageCaption(images[zoomedIndex])}</p>
            {images.length > 1 && <button className="image-zoom-nav image-zoom-next" type="button" onClick={() => setZoomedIndex((current) => current === null ? 0 : (current + 1) % images.length)} aria-label="Ver próxima imagem">›</button>}
            <span className="image-zoom-counter" aria-live="polite">{zoomedIndex + 1}/{images.length}</span>
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const projectDialogRef = useRef<HTMLElement | null>(null);
  const projectCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const projectOpenerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 1600);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const dialog = projectDialogRef.current;
    const previousFocus = projectOpenerRef.current;
    const getFocusableElements = () =>
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

    projectCloseButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [selectedProject]);

  return (
    <div className="site-shell">
      {showIntro && (
        <div className="intro-screen">
          <div className="intro-content">
            <span className="intro-monogram">TA.</span>
            <p className="intro-name">THALITA AMORIM</p>
            <p>SOFTWARE DEVELOPER</p>

            <div className="intro-progress">
              <span />
            </div>

            <small>Inicializando novas possibilidades...</small>

            <button
              className="intro-skip"
              onClick={() => setShowIntro(false)}
              type="button"
            >
              Pular introdução
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Thalita Amorim, início">
            <span className="brand-mark">TA.</span>
          </a>

          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#projetos">Projetos</a>
            <a href="#estudos">Estudos</a>
            <a href="#colaboracoes">Colaborações</a>
            <a href="#contato">Contato</a>
          </nav>

          <a className="header-link" href="#contato">
            Vamos conversar <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="status-dot" />
              Desenvolvimento de software
            </span>

            <h1>
              Construindo
              <br />
              soluções com <span>lógica,</span>
              <br />
              <span>estrutura e</span>
              <br />
              <span>propósito.</span>
            </h1>

            <p className="hero-description">
              Olá, sou Thalita Amorim. Tenho interesse em desenvolvimento
              Back-end, APIs, bancos de dados e engenharia de software.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">
                Conheça meus projetos <span aria-hidden="true">↗</span>
              </a>

              <a className="button button-text" href="#sobre">
                Sobre mim <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="hero-tech">
              <span>Áreas de interesse</span>
              <div className="tech-list">
                <span>Back-end</span>
                <span>APIs</span>
                <span>Banco de dados</span>
                <span>Engenharia de software</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-grid" />

            <div className="visual-label label-top">
              <span className="label-dot" />
              construindo com propósito
            </div>

            <img
              className="profile-image"
              src="/thalita-perfil.png"
              alt="Foto de perfil de Thalita Amorim"
            />

            <div className="code-card">
              <span className="code-card-label">um pouco sobre meu trabalho</span>
              <code>
                <span>def</span> desenvolver():
                <br />
                &nbsp;&nbsp; estudar()
                <br />
                &nbsp;&nbsp; tomar_cafe()
                <br />
                &nbsp;&nbsp; construir()
                <br />
                &nbsp;&nbsp; while True:
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp; evoluir()
              </code>
            </div>

            <div className="visual-decoration decoration-plus">+</div>
            <div className="visual-decoration decoration-star">✳</div>
          </div>
        </section>

        <section className="about-section section-wrap" id="sobre">
          <div className="section-heading">
            <span className="section-kicker">01 / Sobre</span>
            <h2>
              Tecnologia com
              <br />
              <span>intenção e propósito.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              Gosto de transformar ideias e problemas em soluções funcionais.
              Desenvolvo sistemas com atenção à lógica, à organização e à
              construção de aplicações úteis e bem estruturadas.
            </p>

            <p>
              Sou bacharel em Ciência e Tecnologia pela Universidade Federal
              do Maranhão (UFMA) e atualmente curso Engenharia da Computação
              na mesma instituição. Meu foco está no desenvolvimento Back-end,
              com interesse na construção de sistemas, regras de negócio e
              soluções que conectam dados e funcionalidades.
            </p>

            <a
              className="text-link"
              href="https://github.com/thalitamamorim"
              target="_blank"
              rel="noreferrer"
            >
              Acompanhe meu trabalho no GitHub{" "}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="projects-section section-wrap" id="projetos">
          <div className="section-topline">
            <div>
              <span className="section-kicker">02 / Projetos autorais</span>
              <h2>Soluções desenvolvidas.</h2>
            </div>

            <a
              className="text-link"
              href="https://github.com/thalitamamorim"
              target="_blank"
              rel="noreferrer"
            >
              Ver GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-number">0{index + 1}</div>

                <ImageDeck
                  images={project.images}
                  label={`Imagens do ${project.name}`}
                />

                <div className="project-info">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="tag-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <button
                    className="text-link project-button"
                    onClick={(event) => {
                      projectOpenerRef.current = event.currentTarget;
                      setSelectedProject(project);
                    }}
                    type="button"
                  >
                    Ver case <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="academic-section section-wrap" id="estudos">
          <div className="section-topline">
            <div>
              <span className="section-kicker">
                03 / Estudos e projetos acadêmicos
              </span>
              <h2>Pesquisa, experimentação e aprendizado.</h2>
            </div>
          </div>

          <p className="section-intro academic-intro">
            Além dos projetos de desenvolvimento, também exploro temas
            acadêmicos que conectam tecnologia, análise e resolução de
            problemas.
          </p>

          <div className="academic-grid">
            {academicProjects.map((item) => (
              <article className="academic-card" key={item.number}>
                <div className="academic-card-top">
                  <span className="academic-number">{item.number}</span>
                  <span className="academic-symbol">{item.symbol}</span>
                </div>

                <span className="project-type">{item.category}</span>
                <h3>{item.title}</h3>

                {item.number === "01" ? (
                  <div className="development-preview">
                    <div className="development-heading">
                      <span className="development-dot"></span>
                      <span>EM DESENVOLVIMENTO</span>
                    </div>

                    <div className="development-loader">
                      <div className="development-loader-fill"></div>
                    </div>

                    <span className="development-message">
                      Novidades em breve.
                    </span>
                  </div>
                ) : (
                  <>
                    <p>{item.description}</p>

                    <div className="tag-list">
                      {item.focus.map((topic) => (
                        <span key={topic}>{topic}</span>
                      ))}
                    </div>

                    {"images" in item && item.images ? (
                      <ImageDeck
                        images={item.images}
                        label="Imagens do estudo de Computação Gráfica"
                      />
                    ) : (
                      <div className="academic-images-soon">
                        <span aria-hidden="true">✳</span>
                        <span>Imagens em breve</span>
                      </div>
                    )}

                    <span className="academic-status">
                      Em desenvolvimento acadêmico
                    </span>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="collab-section section-wrap" id="colaboracoes">
          <div className="section-topline">
            <div>
              <span className="section-kicker">04 / Colaborações</span>
              <h2>Projetos em equipe.</h2>
            </div>
          </div>

          <p className="section-intro">
            Também participei de projetos colaborativos, contribuindo com
            código, funcionalidades e melhorias em diferentes partes das
            aplicações.
          </p>

          <div className="collab-grid">
            {collaborations.map((item) => (
              <article className="collab-card" key={item.name}>
                <div className="collab-card-heading">
                  <span className="collab-symbol">↗</span>
                  <span className="project-type">Projeto colaborativo</span>
                </div>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <ImageDeck
                  images={item.images}
                  label={`Telas do ${item.name}`}
                />

                <div className="tag-list">
                  {item.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="pull-list">
                  {item.links.map((link) => (
                    <a
                      href={link.url}
                      key={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-inner">
            <div>
              <span className="section-kicker">05 / Contato</span>

              <h2>
                Vamos conversar
                <br />
                sobre possibilidades?
              </h2>

              <p>
                Estou aberta a oportunidades profissionais na área de
                desenvolvimento de software, conexões e conversas sobre
                tecnologia.
              </p>
            </div>

            <div className="contact-links">
              <a href="mailto:thalita.muniz.amorim@gmail.com">
                <span className="contact-icon">@</span>
                <span>
                  <small>E-mail</small>
                  thalita.muniz.amorim@gmail.com
                </span>
                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/thalita-amorim-a10b042a9"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon">in</span>
                <span>
                  <small>LinkedIn</small>
                  Meu perfil profissional
                </span>
                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://github.com/thalitamamorim"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon">⌘</span>
                <span>
                  <small>GitHub</small>
                  thalitamamorim
                </span>
                <span className="contact-arrow">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark">TA.</span>
          <span className="brand-name">Thalita Amorim</span>
        </a>

        <span>Desenvolvimento de software com propósito.</span>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelectedProject(null)}
        >
          <section
            className="case-modal"
            ref={projectDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              ref={projectCloseButtonRef}
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Fechar detalhes do projeto"
            >
              ×
            </button>

            <span className="section-kicker">Projeto autoral</span>
            <h2 id="case-title">{selectedProject.name}</h2>

            <p className="case-description">
              {selectedProject.description}
            </p>

            <h3>Sobre o projeto</h3>

            <ul>
              {selectedProject.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>

            <div className="tag-list">
              {selectedProject.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <a
              className="button button-primary"
              href={selectedProject.repository}
              target="_blank"
              rel="noreferrer"
            >
              Acessar repositório <span aria-hidden="true">↗</span>
            </a>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;