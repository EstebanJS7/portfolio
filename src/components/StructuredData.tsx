import { contact, stack } from "@/content";
import { site } from "@/site";

const person = `${site.url}/#persona`;
const website = `${site.url}/#sitio`;

/** What search engines read about the page. Every fact here is also visible on the page. */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": website,
      url: site.url,
      name: site.name,
      inLanguage: "es",
      publisher: { "@id": person },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#pagina`,
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: "es",
      isPartOf: { "@id": website },
      mainEntity: { "@id": person },
    },
    {
      "@type": "Person",
      "@id": person,
      name: site.name,
      url: site.url,
      image: `${site.url}${site.photo}`,
      jobTitle: "Desarrollador full stack y mobile",
      address: { "@type": "PostalAddress", addressCountry: "PY" },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Universidad del Cono Sur de las Américas (UCSA)",
      },
      knowsAbout: stack.flatMap((group) => group.items.map((item) => item.name)),
      sameAs: [contact.linkedin, contact.github],
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
