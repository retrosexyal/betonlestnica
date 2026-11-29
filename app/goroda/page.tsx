import type { Metadata } from "next";
import Link from "next/link";
import { cities, citiesPath } from "../cities";
import { ContactCTA, PageFrame } from "../content-ui";

const title = "Бетонные лестницы по городам Беларуси";
const description = "Изготовление монолитных бетонных лестниц по Беларуси. Выберите город, чтобы посмотреть примеры конструкций и узнать, что нужно для расчёта.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: citiesPath },
  openGraph: { title, description, url: citiesPath },
};

export default function CitiesPage() {
  return (
    <PageFrame title="Города Беларуси" path={citiesPath}>
      <section className="section wrap">
        <div className="section-heading">
          <div><h1>{title}</h1><p className="content-lead">Проектируем и строим монолитные лестницы по всей Беларуси. Условия выезда согласуем по адресу объекта.</p></div>
        </div>
        <ul className="service-link-grid city-list">
          {cities.map((city) => (
            <li key={city.slug}><Link className="service-link" href={city.path}>{city.name} <span aria-hidden="true">↗</span></Link></li>
          ))}
        </ul>
      </section>
      <ContactCTA />
    </PageFrame>
  );
}
