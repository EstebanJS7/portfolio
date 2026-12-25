import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ConsentLink } from "@/components/ConsentNotice";
import { Header } from "@/components/Header";
import { Logo, TechIcons } from "@/components/Logo";
import { DrawnLine, Reveal, Timeline } from "@/components/Reveal";
import { Monogram } from "@/components/Monogram";
import { SocialIcon } from "@/components/SocialIcon";
import { StructuredData } from "@/components/StructuredData";
import { Mark } from "@/components/Marks";
import { contact, ecosystem, sections, stack } from "@/content";

// The last four words stay on one line; the full stop is drawn as the square tip of the monogram.
const headline = "Desarrollo productos digitales de punta a punta.";
const headlineStart = ["Desarrollo", "productos", "digitales"];
const headlineEnd = ["de", "punta", "a", "punta"];

const companies = [
  { slug: "direct-technologies", name: "Direct Technologies" },
  { slug: "roshka", name: "Roshka" },
  { slug: "credencial-pay", name: "Credencial Payments" },
  { slug: "zeta-banco", name: "Zeta Banco" },
  { slug: "banco-nacion-argentina", name: "Banco de la Nación Argentina" },
  { slug: "banco-atlas", name: "Banco Atlas" },
];

const movements = [
  { initials: "AP", title: "Apyte", sub: "Plataforma SaaS propia", when: "Hoy" },
  { initials: "CP", title: "Credencial Payments", sub: "Android nativo", when: "2026" },
  { initials: "ZB", title: "Zeta Banco", sub: "React Native, Next.js", when: "2025" },
  { initials: "BA", title: "Banco Atlas", sub: "React, TypeScript", when: "2023" },
];

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  return (
    <div className="v2">
      <StructuredData />
      <Header email={contact.email} />

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="wrap hero-grid">
            <div className="line hero-line" aria-hidden="true" />
            <div>
              <h1 aria-label={headline}>
                {headlineStart.map((word, i) => (
                  <span key={word} className="word" style={step(i)} aria-hidden="true">
                    {word}{" "}
                  </span>
                ))}
                <span className="headline-end" aria-hidden="true">
                  {headlineEnd.map((word, i) => {
                    const last = i === headlineEnd.length - 1;
                    return (
                      <span key={i} className="word" style={step(headlineStart.length + i)}>
                        {word}
                        {last ? <span className="full-stop" /> : " "}
                      </span>
                    );
                  })}
                </span>
              </h1>
              <p className="hero-lead">
                Soy Esteban Jiménez, desarrollador full stack y mobile de Paraguay. Hago web, apps
                nativas y backend: empecé en banca y fintech, y hoy también construyo mi propia
                plataforma SaaS.
              </p>
              <div className="actions hero-actions">
                <a className="btn btn-light" href={`mailto:${contact.email}`}>
                  Escribime
                </a>
                <a className="btn btn-ghost" href={contact.cv} download>
                  Descargar CV
                </a>
              </div>
            </div>

            <div className="phone-stage" aria-hidden="true">
              <div className="phone">
                <div className="phone-notch" />
                <p className="phone-hello">Hola, soy Esteban</p>
                <div className="phone-card">
                  <span>Experiencia profesional</span>
                  <strong>Más de 3 años</strong>
                  <span>Web, mobile y backend</span>
                </div>
                <p className="phone-label">Proyectos recientes</p>
                <ul className="phone-list">
                  {movements.map((item, i) => (
                    <li key={item.title} style={step(i)}>
                      <span className="phone-avatar">{item.initials}</span>
                      <span className="phone-text">
                        <b>{item.title}</b>
                        <small>{item.sub}</small>
                      </span>
                      <span className="phone-when">{item.when}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="logos" aria-label="Empresas y productos en los que trabajé">
          <div className="wrap">
            <p>Empresas y productos en los que trabajé</p>
            <ul>
              {companies.map((company, i) => (
                <li key={company.slug}>
                  <Reveal delay={i * 70}>
                    <Logo slug={company.slug} name={company.name} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section section-mist" id="proyectos">
          <div className="wrap">
            <Reveal className="section-head">
              <h2>Proyectos</h2>
              <p>
                Un ecosistema propio que diseño y construyo de punta a punta, y el trabajo que hice
                para bancos y fintech dentro de equipos de desarrollo.
              </p>
            </Reveal>

            <Reveal>
              <article className="feature">
                <div>
                  <span className="status">Ecosistema propio, en desarrollo</span>
                  <h3 className="eco-name">
                    <Mark id="apyte" />
                    {ecosystem.name}
                  </h3>
                  <p className="eco-meaning">{ecosystem.meaning}</p>
                  <p>{ecosystem.intro}</p>
                  <ul className="points">
                    {ecosystem.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="chips">
                    {ecosystem.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <a className="feature-link" href={ecosystem.url} target="_blank" rel="noopener">
                    Ver el sitio de Apyte
                  </a>
                </div>

                <figure className="layers">
                  <div className="layer-grid">
                    {ecosystem.products.map((product, i) => (
                      <div
                        key={product.id}
                        className="layer layer-product"
                        style={{ "--i": 2 + i * 0.6, "--brand": product.color } as CSSProperties}
                      >
                        <Mark id={product.id} />
                        <span>
                          <strong>{product.name}</strong>
                          <span>{product.sector}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="layer" style={step(1)}>
                    <strong>Plataforma</strong>
                    <span>Productos, permisos, usuarios y marca de cada cliente</span>
                  </div>
                  <div className="layer layer-core" style={step(0)}>
                    <Mark id="apyte" />
                    <span>
                      <strong>Apyte, el núcleo de negocio</strong>
                      <span>Clientes, ventas, stock, caja, facturación y notificaciones</span>
                    </span>
                  </div>
                  <figcaption>
                    Un monolito modular: los productos se apoyan en el núcleo y nunca al revés.
                  </figcaption>
                </figure>
              </article>
            </Reveal>

            <ul className="products">
              {ecosystem.products.map((product, i) => (
                <li key={product.id}>
                  <Reveal delay={i * 80}>
                    <article
                      className="product"
                      style={{ "--brand": product.color, "--brand-2": product.accent } as CSSProperties}
                    >
                      <div className="product-top">
                        <Mark id={product.id} />
                        <span className="product-sector">{product.sector}</span>
                      </div>
                      <h4>{product.name}</h4>
                      <p className="product-meaning">{product.meaning}</p>
                      <p>{product.text}</p>
                      <div className="product-swatches" aria-hidden="true">
                        <span />
                        <span />
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="bento">
              <Reveal className="cell cell-wide cell-navy">
                <article>
                  <header>
                    <Logo slug="credencial-pay" name="Credencial Payments" />
                    <span className="when">2026 – hoy</span>
                  </header>
                  <h3>Billeteras digitales para una fintech argentina</h3>
                  <p>
                    Desarrollo las apps Android nativas de las billeteras de Credencial Payments,
                    tercerizado por Direct Technologies.
                  </p>
                  <ul className="chips">
                    <li>Montemar</li>
                    <li>Triunfo</li>
                    <li>FarmaCloudApp</li>
                    <li>Android nativo</li>
                  </ul>
                </article>
              </Reveal>

              <Reveal className="cell" delay={90}>
                <article>
                  <header>
                    <Logo slug="zeta-banco" name="Zeta Banco" />
                    <span className="when">2025 – hoy</span>
                  </header>
                  <h3>La nueva app del banco</h3>
                  <p>
                    En la Software Factory de Direct Technologies, con frontend y backend.
                  </p>
                  <ul className="chips">
                    <li>React Native</li>
                    <li>Next.js</li>
                    <li>Laravel</li>
                    <li>Django</li>
                  </ul>
                </article>
              </Reveal>

              <Reveal className="cell">
                <article>
                  <header>
                    <Logo slug="banco-nacion-argentina" name="Banco de la Nación Argentina" />
                    <span className="when">2024 – 2025</span>
                  </header>
                  <h3>4 apps para las filiales del banco</h3>
                  <p>Desarrollo mobile dentro del equipo de Roshka.</p>
                  <ul className="chips">
                    <li>React Native</li>
                  </ul>
                </article>
              </Reveal>

              <Reveal className="cell cell-wide" delay={90}>
                <article>
                  <header>
                    <Logo slug="banco-atlas" name="Banco Atlas" />
                    <span className="when">2023 – 2024</span>
                  </header>
                  <h3>El rediseño del homebanking, hoy en producción</h3>
                  <p>Frontend con interfaces dinámicas y responsivas, dentro del equipo de Roshka.</p>
                  <ul className="chips">
                    <li>React</li>
                    <li>TypeScript</li>
                    <li>Tailwind CSS</li>
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section" id="experiencia">
          <div className="wrap">
            <Reveal className="section-head">
              <h2>Experiencia</h2>
              <p>De lo más reciente a lo primero.</p>
            </Reveal>

            <Timeline>
              <li>
                <Reveal>
                  <div className="tl-head">
                    <Logo slug="direct-technologies" name="Direct Technologies" />
                    <span className="tl-when is-current">Marzo 2025 – hoy</span>
                  </div>
                  <h3 className="tl-role">Desarrollador Full Stack</h3>
                  <p className="tl-note is-parallel">Dos líneas de trabajo en paralelo</p>
                  <div className="tracks">
                    <article className="track">
                      <div className="track-top">
                        <span className="track-tag">Desde 2026</span>
                        <Logo slug="credencial-pay" name="Credencial Payments" />
                      </div>
                      <h4>Android nativo para Credencial Payments</h4>
                      <p>
                        Apps Android de las billeteras digitales de la fintech argentina. Trabajo
                        para el cliente tercerizado por Direct Technologies, que es quien me
                        contrata.
                      </p>
                      <ul className="chips">
                        <li>Android nativo</li>
                        <li>Montemar</li>
                        <li>Triunfo</li>
                        <li>FarmaCloudApp</li>
                      </ul>
                    </article>
                    <article className="track">
                      <div className="track-top">
                        <span className="track-tag">Desde marzo de 2025</span>
                        <Logo slug="zeta-banco" name="Zeta Banco" />
                      </div>
                      <h4>Software Factory</h4>
                      <p>
                        La nueva app de Zeta Banco y otros proyectos corporativos, con frontend y
                        backend.
                      </p>
                      <ul className="chips">
                        <li>React Native (Expo)</li>
                        <li>Next.js</li>
                        <li>Laravel</li>
                        <li>Django REST Framework</li>
                        <li>PostgreSQL</li>
                      </ul>
                    </article>
                  </div>
                </Reveal>
              </li>
              <li>
                <Reveal>
                  <div className="tl-head">
                    <Logo slug="roshka" name="Roshka" />
                    <span className="tl-when">Septiembre 2023 – marzo 2025</span>
                  </div>
                  <h3 className="tl-role">Desarrollador Web y Mobile</h3>
                  <div className="tracks">
                    <article className="track">
                      <div className="track-top">
                        <span className="track-tag">Octubre 2024 – marzo 2025</span>
                        <Logo slug="banco-nacion-argentina" name="Banco de la Nación Argentina" />
                      </div>
                      <h4>Mobile</h4>
                      <p>4 aplicaciones móviles para las filiales del Banco de la Nación Argentina.</p>
                      <ul className="chips">
                        <li>React Native</li>
                      </ul>
                    </article>
                    <article className="track">
                      <div className="track-top">
                        <span className="track-tag">Septiembre 2023 – septiembre 2024</span>
                        <Logo slug="banco-atlas" name="Banco Atlas" />
                      </div>
                      <h4>Web</h4>
                      <p>Frontend del rediseño del homebanking de Banco Atlas, hoy en producción.</p>
                      <ul className="chips">
                        <li>React</li>
                        <li>TypeScript</li>
                        <li>Tailwind CSS</li>
                      </ul>
                    </article>
                  </div>
                </Reveal>
              </li>
              <li>
                <Reveal>
                  <div className="tl-head">
                    <span className="logo logo-text">Formación</span>
                    <span className="tl-when is-current">2019 – hoy</span>
                  </div>
                  <div className="tracks">
                    <article className="track">
                      <div className="track-top">
                        <span className="track-tag">2019 – hoy</span>
                      </div>
                      <h4>Ingeniería en Informática</h4>
                      <p>Universidad del Cono Sur de las Américas (UCSA).</p>
                      <ul className="chips">
                        <li>Tesis en curso</li>
                        <li>Becado por Itaipú Binacional</li>
                      </ul>
                    </article>
                    <article className="track">
                      <div className="track-top">
                        <span className="track-tag">Mayo – agosto 2023</span>
                      </div>
                      <h4>Bootcamp de React.js y capacitación mobile</h4>
                      <p>Proyectos prácticos en React, y desarrollo para Android e iOS.</p>
                      <ul className="chips">
                        <li>React</li>
                        <li>Redux</li>
                        <li>Android Studio</li>
                        <li>Xcode</li>
                      </ul>
                    </article>
                  </div>
                </Reveal>
              </li>
            </Timeline>
          </div>
        </section>

        <section className="section section-navy" id="stack">
          <div className="wrap">
            <Reveal className="section-head">
              <h2>Stack</h2>
              <p>Las herramientas con las que trabajo, agrupadas por dónde las uso.</p>
            </Reveal>
            <div className="stack">
              {stack.map((group, i) => (
                <Reveal key={group.area} delay={i * 80}>
                  <h3>{group.area}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <span className="tech-name">
                          {item.name}
                          {item.note ? <small>{item.note}</small> : null}
                        </span>
                        <TechIcons slugs={item.icons} />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact" id="contacto">
          <div className="wrap">
            <Reveal className="contact-card">
              <DrawnLine className="contact-line" />
              <div className="contact-text">
                <h2>¿Tenés una app o un producto para construir?</h2>
                <p>Escribime y contame qué necesitás.</p>
                <a className="mail" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
                <div className="actions">
                  <a className="btn btn-light" href={`mailto:${contact.email}`}>
                    Escribime
                  </a>
                  <a className="btn btn-ghost" href={contact.cv} download>
                    Descargar CV
                  </a>
                </div>
                <ul className="socials">
                  <li>
                    <a href={contact.linkedin} target="_blank" rel="noopener noreferrer me">
                      <SocialIcon name="linkedin" />
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={contact.github} target="_blank" rel="noopener noreferrer me">
                      <SocialIcon name="github" />
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
              <Image
                className="contact-photo"
                src="/esteban-jimenez.jpg"
                alt="Esteban Jiménez"
                width={640}
                height={640}
                sizes="(max-width: 46rem) 15rem, 20rem"
              />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-main">
            <a className="foot-brand" href="#inicio" aria-label="Esteban Jiménez, volver arriba">
              <Monogram />
              <span>Esteban Jiménez</span>
            </a>
            <nav className="foot-nav" aria-label="Secciones, al pie">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.label}
                </a>
              ))}
            </nav>
            <ul className="foot-social">
              <li>
                <a
                  href={contact.linkedin}
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer me"
                >
                  <SocialIcon name="linkedin" />
                </a>
              </li>
              <li>
                <a
                  href={contact.github}
                  aria-label="GitHub"
                  title="GitHub"
                  target="_blank"
                  rel="noopener noreferrer me"
                >
                  <SocialIcon name="github" />
                </a>
              </li>
            </ul>
          </div>
          <div className="foot-end">
            <span>Desarrollador full stack y mobile, Paraguay</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.cv} download>
              Descargar CV
            </a>
            <Link href="/privacidad">Privacidad</Link>
            <ConsentLink />
            <a href="#inicio">Volver arriba</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
