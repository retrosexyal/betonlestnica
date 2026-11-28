import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageFrame } from "../content-ui";
import { LeadForm } from "../ui";
import { site } from "../site";

const path = "/vizualizatsiya-lestnitsy";
const title = "Бесплатная визуализация бетонной лестницы по фото или плану";
const description = "Пришлите фото места установки или план дома. ВЕРСАЛЬ подготовит бесплатную визуализацию будущей бетонной лестницы. Работаем по всей Беларуси.";
const image = "/images/guides/radiusnyy-marsh-na-tetivakh.webp";
const imageAlt = "Визуализация радиусной бетонной лестницы с открытыми ступенями и двумя тетивами в гостиной";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [{ url: image, alt: imageAlt }] },
};

export default function StairVisualizationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description,
    url: `${site.url}${path}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "Беларусь" },
    offers: { "@type": "Offer", price: 0, priceCurrency: "BYN" },
  };

  return (
    <PageFrame title="Бесплатная визуализация" path={path}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="wrap content-hero">
        <h1>Бесплатная визуализация бетонной лестницы</h1>
        <p className="content-lead">
          Пришлите фото места установки или план дома. Подготовим изображение,
          чтобы вы могли увидеть, как будущая лестница впишется в пространство.
        </p>
        <div className="content-actions">
          <a className="button dark" href="#visualization-request">Отправить фото или план <span aria-hidden="true">↗</span></a>
          <Link className="text-link" href="/#projects">Посмотреть выполненные работы →</Link>
        </div>
      </section>
      <figure className="wrap article-cover">
        <div><Image src={image} alt={imageAlt} fill priority sizes="(max-width: 650px) 100vw, 90vw" /></div>
        <figcaption>Пример визуализации радиусной лестницы в интерьере. Изображение создано с помощью ИИ.</figcaption>
      </figure>
      <section id="visualization-request" className="section wrap estimate">
        <div className="estimate-copy">
          <h2>Что прислать</h2>
          <ul className="cost-list">
            <li>Фото места установки или план с отмеченным местом лестницы.</li>
            <li>Размеры проёма и высоту между этажами, если они известны.</li>
            <li>Пожелания по форме, отделке или ограждению, если уже выбрали.</li>
          </ul>
          <p>Если дом ещё строится, можно начать с плана. Мы уточним детали по указанному телефону и согласуем, куда отправить изображение.</p>
          <p>Визуализация помогает оценить форму и внешний вид. Размеры, опирание и армирование определяются на этапе проектирования.</p>
          <Link className="text-link" href="/proektirovanie-betonnyh-lestnic">Что входит в проектирование →</Link>
        </div>
        <LeadForm purpose="visualization" />
      </section>
    </PageFrame>
  );
}
