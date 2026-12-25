import type { Metadata } from "next";
import Link from "next/link";
import "./v2.css";
import { Monogram } from "@/components/Monogram";
import { contact } from "@/content";

export const metadata: Metadata = {
  title: "Página no encontrada, Esteban Jiménez",
  description: "Esta dirección no existe en el sitio de Esteban Jiménez.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="v2">
      <main className="hero lost">
        <div className="wrap">
          <Monogram className="lost-mark" />
          <h1>Esta página no existe</h1>
          <p>Puede que el enlace esté mal escrito o que la página ya no esté.</p>
          <div className="actions">
            <Link className="btn btn-light" href="/">
              Ir al inicio
            </Link>
            <a className="btn btn-ghost" href={`mailto:${contact.email}`}>
              Escribime
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
