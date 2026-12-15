import { cities, citiesPath } from "./cities";
import Image from "next/image";
import Link from "next/link";
import { PriceCards, PriceNote } from "./content-ui";
import { priceExamples } from "./pricing";
import { site, faq } from "./site";
import { Header, Gallery, LeadForm, Tracking } from "./ui";
import { Footer } from "./footer";
import { UsefulArticles } from "./article-ui";
const variants = [
  [
    "01",
    "Прямая",
    "Лаконичный марш для помещений с достаточной длиной проёма.",
    "Один марш",
    "/works/pryamye-betonnye-lestnitsy",
  ],
  [
    "02",
    "Г-образная",
    "Поворот на 90° с площадкой или забежными ступенями.",
    "Поворот 90°",
    "/works/g-obraznye-betonnye-lestnitsy",
  ],
  [
    "03",
    "П-образная",
    "Два марша с разворотом для продуманного использования пространства.",
    "Поворот 180°",
    "/works/p-obraznye-betonnye-lestnitsy",
  ],
  [
    "04",
    "Винтовая",
    "Выразительная форма для индивидуальных планировок.",
    "Плавная геометрия",
    "/works/vintovye-betonnye-lestnitsy",
  ],
];
export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        telephone: site.phone,
        email: site.email,
        description:
          "Проектирование и изготовление бетонных лестниц в Беларуси. Более 16 лет опыта и более 300 изготовленных лестниц.",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phone,
            contactType: "sales",
            availableLanguage: "Russian",
            areaServed: "BY",
          },
        ],
      },
      {
        "@type": "Service",
        name: "Изготовление бетонных лестниц на заказ",
        serviceType: "Бетонные лестницы",
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Country", name: "Беларусь" },
        url: site.url,
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ],
  };
  return (
    <>
      <a className="skip" href="#main">
        Перейти к содержимому
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Tracking />
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="mini-line" /> ПРОЕКТИРУЕМ И ИЗГОТАВЛИВАЕМ
            </div>
            <h1 id="hero-title">
              Бетонные
              <br />
              лестницы.
              <br />
              <span>Под ваш дом.</span>
            </h1>
            <p className="hero-description">
              <strong className="hero-location">Работаем по всей Беларуси.</strong>
              От первого эскиза до готовых ступеней.
              <br className="desktop-break" /> На второй этаж и для входного
              крыльца —<br className="desktop-break" /> с отделкой или без неё.
            </p>
            <div className="hero-actions">
              <a className="button lime" href="#estimate">
                Рассчитать по плану или фото <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#projects">
                Посмотреть лестницы <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="check" aria-hidden="true">
                ✓
              </span>{" "}
              Индивидуальная геометрия. Единая команда.
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/images/photos/photo_2026-09-11_13-45-33.webp"
              alt="Изготовленная на заказ монолитная винтовая бетонная лестница в частном доме"
              fill
              priority
              sizes="(max-width: 850px) 100vw, 52vw"
            />
            <div className="image-label">
              <span>БЕТОН. ФОРМА. ХАРАКТЕР.</span>
              <span>01 / 04</span>
            </div>
            <a
              className="visual-link"
              href="#types"
              aria-label="Посмотреть варианты конструкций"
            >
              ↗
            </a>
          </div>
        </section>
        <div className="benefit-strip wrap">
          <div>
            <span>16+</span>
            <p>
              Более 16 лет
              <br />
              <strong>изготавливаем лестницы</strong>
            </p>
          </div>
          <div>
            <span>300+</span>
            <p>
              Более 300 лестниц
              <br />
              <strong>уже изготовлено</strong>
            </p>
          </div>
          <div>
            <span>03</span>
            <p>
              От проекта
              <br />
              <strong>до реализации</strong>
            </p>
          </div>
          <div>
            <span>04</span>
            <p>
              Работаем
              <br />
              <strong>по всей Беларуси</strong>
            </p>
          </div>
        </div>
        <section id="types" className="section wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / КОНСТРУКЦИИ</p>
              <h2>
                Хорошая лестница
                <br />
                начинается с планировки.
              </h2>
            </div>
            <p className="section-intro">
              Подберём форму под размеры проёма, высоту этажа и ваш сценарий
              жизни. Чтобы подъём был удобным, а пространство — продуманным.
            </p>
          </div>
          <div className="types-grid">
            {variants.map(([n, title, text, tag, href]) => (
              <article className="type-card" key={n}>
                <div className="type-top">
                  <span>{n}</span>
                  <span className="small-tag">{tag}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href={href} className="card-link">
                  Подробнее и фото <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
          <div className="type-note">
            <strong>Не знаете, что подойдёт?</strong>
            <span>Начнём с плана или фотографии проёма.</span>
            <Link href="/proektirovanie-betonnyh-lestnic">О проектировании ↗</Link>
          </div>
        </section>
        <section id="projects" className="section projects">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 / ГЕОМЕТРИЯ В ДЕТАЛЯХ</p>
                <h2>
                  Реальные работы.
                  <br />
                  Разная геометрия.
                </h2>
              </div>
              <p className="section-intro">
                Собрали изготовленные лестницы по типам конструкций. Откройте
                проект, чтобы рассмотреть детали, варианты отделки и ограждений.
              </p>
            </div>
            <Gallery />
          </div>
        </section>
        <section id="prices" className="section wrap home-prices">
          <div className="section-heading">
            <div><p className="eyebrow">СТОИМОСТЬ / ПОД КЛЮЧ БЕЗ ОТДЕЛКИ</p><h2>Реальные формы.<br />Понятные ориентиры.</h2></div>
            <p className="section-intro">Материалы, доставка и работы по бетонной конструкции включены. Выберите пример — рассчитаем решение под ваш дом.</p>
          </div>
          <PriceCards examples={[priceExamples[0], priceExamples[1], priceExamples[3]]} />
          <PriceNote />
          <div className="home-price-actions"><Link className="button dark" href="/stoimost-betonnyh-lestnic">Все 8 вариантов и цены <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/#estimate">Рассчитать мою лестницу →</Link></div>
        </section>
        <section className="section home-services"><div className="wrap">
          <div className="section-heading"><div><p className="eyebrow">ПЕРЕД ЗАКАЗОМ</p><h2>Разберёмся в деталях.</h2></div><p className="section-intro">От выбора проёма до стоимости монолита. Собрали информацию, с которой проще планировать лестницу.</p></div>
          <div className="service-link-grid">
            <Link className="service-link" href="/proektirovanie-betonnyh-lestnic"><h3>Проектирование <span aria-hidden="true">↗</span></h3><p>Форма, чистовые уровни, опирание и подготовка под отделку.</p></Link>
            <Link className="service-link" href="/stoimost-betonnyh-lestnic"><h3>Стоимость лестницы <span aria-hidden="true">↗</span></h3><p>Восемь вариантов от 3 000 BYN с фотографиями и комплектацией.</p></Link>
            <Link className="service-link" href="/works/lestnitsy-s-obratnymi-stupenyami"><h3>Обратные ступени <span aria-hidden="true">↗</span></h3><p>Зеркальный профиль монолитной лестницы и варианты исполнения.</p></Link>
            <Link className="service-link" href="/works/betonnye-lestnitsy-na-tetivakh"><h3>Лестницы на тетивах <span aria-hidden="true">↗</span></h3><p>Радиусные боковые балки и открытые бетонные ступени.</p></Link>
          </div>
        </div></section>
        <section id="finish" className="section wrap finish">
          <div>
            <p className="eyebrow">03 / ОТДЕЛКА И ОГРАЖДЕНИЯ</p>
            <h2>
              От монолита
              <br />
              до части интерьера.
            </h2>
            <p className="section-intro">
              Закажите бетонную основу или обсудите лестницу под ключ. Облицовку
              и ограждение подберём в одном проекте.
            </p>
            <a href="#estimate" className="button dark">
              Подобрать комплектацию <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="finish-list">
            {[
              ["Дерево", "Тёплая фактура и естественный рисунок."],
              ["Плитка", "Разнообразие форматов, оттенков и поверхностей."],
              ["Камень", "Выразительная фактура для акцентной лестницы."],
            ].map(([title, text], i) => (
              <div className="finish-row" key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
            <p className="railing">
              Ограждения: дерево · ковка · стекло · нержавеющая сталь
            </p>
          </div>
        </section>
        <section id="process" className="section process">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 / КАК МЫ РАБОТАЕМ</p>
                <h2>
                  Один проект.
                  <br />
                  Понятный путь к результату.
                </h2>
              </div>
              <p className="section-intro">
                Отталкиваемся от вашего дома и пожеланий. Конструкцию, состав
                работ и сроки обсуждаем до начала изготовления.
              </p>
            </div>
            <ol className="steps">
              {[
                [
                  "Знакомимся с задачей",
                  "Уточняем планировку, размеры проёма, место строительства и пожелания.",
                ],
                [
                  "Согласуем решение",
                  "Обсуждаем замер, геометрию, материалы и индивидуальную смету.",
                ],
                [
                  "Изготавливаем основу",
                  "Выполняем опалубку, армирование и бетонирование по согласованному проекту.",
                ],
                [
                  "Завершаем лестницу",
                  "После набора прочности переходим к согласованной отделке и ограждениям.",
                ],
              ].map(([title, text], i) => (
                <li key={title}>
                  <span className="step-number">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="estimate" className="section wrap estimate">
          <div className="estimate-copy">
            <p className="eyebrow">05 / ИНДИВИДУАЛЬНЫЙ РАСЧЁТ</p>
            <h2>
              Сколько стоит
              <br />
              <span>ваша лестница?</span>
            </h2>
            <p>
              Укажите населённый пункт и приложите план или фото проёма.
              Если размеры уже известны, добавьте их к заявке. По этим данным
              обсудим форму лестницы и состав работ.
            </p>
            <ul className="cost-list">
              <li>Форма и высота лестницы</li>
              <li>Размеры проёма и условия монтажа</li>
              <li>Отделка и материал ограждений</li>
            </ul>
            <Link className="text-link" href="/vizualizatsiya-lestnitsy">Получить бесплатную визуализацию →</Link>
          </div>
          <LeadForm />
        </section>
        <section id="faq" className="section wrap faq">
          <div>
            <p className="eyebrow">06 / ВОПРОСЫ И ОТВЕТЫ</p>
            <h2>
              До первого
              <br />
              шага.
            </h2>
            <p className="section-intro">
              Что стоит знать перед заказом бетонной лестницы.
            </p>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <UsefulArticles />
        <section className="wrap section" aria-labelledby="city-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ГЕОГРАФИЯ РАБОТ</p>
              <h2 id="city-heading">Лестницы по всей Беларуси</h2>
            </div>
            <Link href={citiesPath} className="text-link">Все города и примеры конструкций →</Link>
          </div>
          <p className="section-intro">Выберите город, чтобы узнать, какие размеры и фото прислать для расчёта. Выезд за город согласуем по адресу объекта.</p>
          <nav className="city-nav" aria-label="Выберите город строительства">
            {[...cities].sort((a, b) => a.name.localeCompare(b.name, "ru")).map(city => (
              <Link key={city.slug} href={city.path} prefetch={false}>{city.name}</Link>
            ))}
          </nav>
        </section>
        <section id="contacts" className="contact-section">
          <div className="wrap">
            <p className="eyebrow">ОБСУДИМ ВАШ ПРОЕКТ</p>
            <div className="contact-grid">
              <h2>
                Ваш дом.
                <br />
                Ваша лестница.
                <br />
                <span>Начнём с разговора.</span>
              </h2>
              <div className="contact-details">
                <a href={`tel:${site.phone}`} data-track="phone_click">
                  {site.phoneDisplay}
                </a>
                <a
                  className="email"
                  href={`mailto:${site.email}`}
                  data-track="email_click"
                >
                  {site.email} ↗
                </a>
                <p>
                  Проектирование и изготовление
                  <br />
                  лестниц по всей Беларуси.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <div className="mobile-cta">
        <a href={`tel:${site.phone}`} data-track="phone_click">
          Позвонить
        </a>
        <a href="#estimate">Узнать стоимость ↗</a>
      </div>
    </>
  );
}
