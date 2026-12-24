import "./v1.css";
import { clientWork, contact, statement, stack } from "@/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">
        Ir al contenido
      </a>

      <header className="top">
        <div className="wrap top-inner">
          <a className="brand" href="#inicio">
            Esteban Jiménez
          </a>
          <nav className="nav" aria-label="Secciones">
            <a href="#proyectos">Proyectos</a>
            <a className="nav-optional" href="#experiencia">
              Experiencia
            </a>
            <a className="nav-optional" href="#stack">
              Stack
            </a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section className="hero wrap" id="inicio">
          <h1>Desarrollo las apps con las que la gente mueve su plata.</h1>
          <div className="hero-body">
            <div>
              <p>
                Soy Esteban Jiménez, desarrollador full stack y mobile de Paraguay. Desde 2023
                trabajo en homebanking, apps bancarias y billeteras digitales, del backend a la
                pantalla del teléfono.
              </p>
              <div className="actions">
                <a className="btn btn-solid" href={`mailto:${contact.email}`}>
                  Escribime
                </a>
                <a className="btn btn-line" href={contact.cv} download>
                  Descargar CV
                </a>
              </div>
            </div>
            <div className="clients">
              Trabajé en productos de
              <ul>
                <li>Credencial Payments</li>
                <li>Zeta Banco</li>
                <li>Banco de la Nación Argentina</li>
                <li>Banco Atlas</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section wrap" id="proyectos">
          <div className="section-head">
            <h2>Proyectos</h2>
            <p>
              Un producto propio que diseño y construyo de punta a punta, y el trabajo que hice
              para bancos y fintech dentro de equipos de desarrollo.
            </p>
          </div>

          <article className="feature">
            <div>
              <span className="status">Producto propio, en desarrollo</span>
              <h3>MymbApp</h3>
              <p className="feature-intro">
                Software de gestión para clínicas veterinarias de Paraguay: agenda, historia
                clínica, ventas, stock, caja y facturación. Es el primer producto de una
                plataforma SaaS que comparte un mismo núcleo de negocio.
              </p>
              <ul className="points">
                <li>Cada clínica ve solo sus datos: el aislamiento se resuelve en el servidor.</li>
                <li>Stock y caja se mueven con asientos inmutables y reversas auditadas.</li>
                <li>La facturación electrónica corre en segundo plano, fuera de la venta.</li>
                <li>Pruebas automáticas de unidad, de API y de navegador.</li>
              </ul>
              <p className="stack-line">
                TypeScript, NestJS, Next.js, PostgreSQL, Prisma, Redis, BullMQ, Tailwind CSS,
                Playwright
              </p>
            </div>

            <figure className="layers">
              <div className="layer-row">
                <div className="layer layer-own">
                  <strong>MymbApp</strong>
                  <span>Veterinarias</span>
                </div>
                <div className="layer layer-next">
                  <strong>Otros productos</strong>
                  <span>Sobre la misma base</span>
                </div>
              </div>
              <div className="layer">
                <strong>Plataforma</strong>
                <span>Productos, permisos, usuarios y marca de cada cliente</span>
              </div>
              <div className="layer layer-core">
                <strong>Núcleo de negocio</strong>
                <span>Clientes, ventas, stock, caja, facturación y notificaciones</span>
              </div>
              <figcaption>
                Un monolito modular: los productos se apoyan en el núcleo y nunca al revés.
              </figcaption>
            </figure>
          </article>

          <ul className="work">
            {clientWork.map((item) => (
              <li key={item.title}>
                <span className="when">{item.when}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="tech">{item.tech}</p>
                </div>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap" id="experiencia">
          <div className="section-head">
            <h2>Experiencia</h2>
            <p>Mi recorrido como se lee un extracto: lo más reciente arriba.</p>
          </div>

          <div className="statement">
            <div className="statement-head">
              <strong>Extracto de experiencia</strong>
              <span>Titular: Esteban Demetrio Jiménez Servín</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th scope="col">Período</th>
                  <th scope="col">Movimiento</th>
                  <th scope="col">Detalle</th>
                </tr>
              </thead>
              <tbody>
                {statement.map((row) => (
                  <tr key={row.entry}>
                    <td className="period">{row.period}</td>
                    <td>
                      <span className="entry-title">
                        {row.entry}
                        {row.current ? <span className="live">Actual</span> : null}
                      </span>
                      <span className="entry-place">{row.place}</span>
                    </td>
                    <td className="detail">{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="balance">
              <span>Saldo a la fecha</span>
              <span className="balance-value">Más de 3 años en banca y fintech</span>
            </div>
          </div>
        </section>

        <section className="section wrap" id="stack">
          <div className="section-head">
            <h2>Stack</h2>
            <p>Las herramientas con las que trabajo, agrupadas por dónde las uso.</p>
          </div>
          <div className="stack">
            {stack.map((group) => (
              <div key={group.area}>
                <h3>{group.area}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      {item.name}
                      {item.note ? <small> ({item.note})</small> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="contact wrap" id="contacto">
          <h2>¿Tenés una app o un producto para construir?</h2>
          <p className="contact-text">Escribime y contame qué necesitás.</p>
          <a className="mail" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <div className="actions">
            <a className="btn btn-line" href={contact.cv} download>
              Descargar CV
            </a>
          </div>
        </section>
      </main>

      <footer className="foot wrap">Esteban Jiménez, Paraguay.</footer>
    </>
  );
}
