import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, citiesPath } from "../../cities";
import { ContactCTA, PageFrame, QuestionList } from "../../content-ui";
import { site } from "../../site";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map(({ slug }) => ({ city: slug }));
}

async function getCity(params: Props["params"]) {
  const { city } = await params;
  return cities.find(({ slug }) => slug === city) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = await getCity(params);
  const title = `Бетонные лестницы на заказ в ${city.locative}`;
  const description = `Проектирование и изготовление монолитных лестниц в ${city.locative}. ${city.heading}. Фото из портфолио и данные для расчёта стоимости.`;
  const images = [{ url: city.image.src, alt: city.image.alt }];

  return {
    title,
    description,
    alternates: { canonical: city.path },
    openGraph: { type: "website", locale: "ru_BY", siteName: site.name, title, description, url: city.path, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function CityPage({ params }: Props) {
  const city = await getCity(params);

  return (
    <PageFrame title={city.name} path={city.path}>
      <section className="design-hero wrap">
        <div className="content-hero">
          <Link className="text-link" href={citiesPath}>Все города Беларуси</Link>
          <h1>Бетонные лестницы на заказ в {city.locative}</h1>
          <p className="content-lead">Проектируем и строим монолитные лестницы по размерам вашего дома. Состав работ и условия выезда согласуем после знакомства с объектом.</p>
          <div className="content-actions">
            <Link className="button dark" href="/#estimate">Запросить расчёт <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/stoimost-betonnyh-lestnic">Примеры стоимости →</Link>
          </div>
        </div>
        <div className="design-hero-photo">
          <Image src={city.image.src} alt={city.image.alt} fill priority sizes="(max-width: 850px) 100vw, 45vw" />
          <span>ФОТО ИЗ ПОРТФОЛИО</span>
        </div>
      </section>
      <section className="section wrap editorial-columns">
        <div><h2>{city.heading}</h2><p className="content-lead">{city.description}</p></div>
        <div className="editorial-body">
          <h3>Что прислать для предварительного расчёта</h3>
          <p>Приложите общий план и укажите адрес или населённый пункт. {city.measurements}</p>
          <Link className="text-link" href={`/works/${city.work.slug}`}>{city.work.title} — больше фотографий →</Link>
        </div>
      </section>
      <section className="section wrap editorial-faq">
        <h2>Замер и подготовка проекта</h2>
        <QuestionList items={[
          [`Как согласовать замер в ${city.locative}?`, "Оставьте заявку с адресом объекта и фотографиями. Обсудим готовность проёма, доступ к месту работ и условия выезда."],
          [...city.projectQuestion],
        ]} />
      </section>
      <ContactCTA title={`Обсудим ваш объект в ${city.locative}.`} />
    </PageFrame>
  );
}

