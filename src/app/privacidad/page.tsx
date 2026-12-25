import type { Metadata } from "next";
import Link from "next/link";
import { ConsentLink } from "@/components/ConsentNotice";
import { Monogram } from "@/components/Monogram";
import { contact } from "@/content";
import { site } from "@/site";

const title = `Privacidad, ${site.name}`;
const description = "Qué se mide en este sitio, con qué herramientas y cómo decir que no.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacidad" },
  openGraph: { title, description, url: "/privacidad", siteName: site.name, locale: "es_PY", type: "website" },
};

export default function Privacy() {
  return (
    <div className="v2">
      <header className="note-head">
        <div className="wrap">
          <Link className="foot-brand" href="/">
            <Monogram />
            {site.name}
          </Link>
        </div>
      </header>
      <main className="wrap note" id="contenido">
        <h1>Privacidad</h1>
        <p>Este sitio no tiene formularios ni cuentas. Solo mide visitas, con dos herramientas.</p>

        <h2>Vercel, siempre activo</h2>
        <p>
          Vercel aloja el sitio y cuenta las visitas y la velocidad de carga sin usar cookies.
        </p>

        <h2>Google Analytics, solo si aceptás</h2>
        <p>
          Mientras no toques «Aceptar», el sitio no carga nada de Google Analytics. Si aceptás,
          Google recibe:
        </p>
        <ul className="points">
          <li>las páginas que ves y desde dónde llegaste;</li>
          <li>el tipo de dispositivo, el navegador y tu ubicación aproximada;</li>
          <li>
            si descargás el CV o tocás los enlaces de correo, LinkedIn, GitHub o Apyte. No se envía
            lo que escribas en un correo.
          </li>
        </ul>
        <p>
          Para reconocer una visita repetida guarda en tu navegador cookies que empiezan con «_ga».
          Uso esos datos para saber qué partes del sitio sirven. No activo las funciones de
          publicidad.
        </p>

        <h2>Cambiar de opinión</h2>
        <p>
          Tu respuesta queda guardada en tu navegador. Podés cambiarla acá o al pie de la página
          principal. Si rechazás, la medición se detiene y se borran esas cookies.
        </p>
        <ConsentLink className="consent-link-dark" />

        <h2>Consultas</h2>
        <p>
          Escribime a <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      </main>
    </div>
  );
}
