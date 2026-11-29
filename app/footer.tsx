import Image from "next/image";

export function Footer() {
  return (
    <footer className="wrap footer">
      <a className="brand" href="/" aria-label="Бетонные лестницы — на главную">
        <Image
          className="brand-logo"
          src="/images/logo-horizontal.png"
          alt="Версаль — монолитные бетонные лестницы"
          width={760}
          height={180}
        />
      </a>
      <p>© {new Date().getFullYear()} Версаль — бетонные лестницы</p>
      <nav className="footer-services" aria-label="Услуги и цены">
        <a href="/stoimost-betonnyh-lestnic">Стоимость</a>
        <a href="/proektirovanie-betonnyh-lestnic">Проектирование</a>
        <a href="/vizualizatsiya-lestnitsy">Бесплатная визуализация</a>
        <a href="/#projects">Конструкции и фото</a>
        <a href="/poleznoe">Полезное</a>
        <a href="/goroda">Города Беларуси</a>
      </nav>
      <nav className="footer-links" aria-label="Правовая информация">
        <a href="/cookie-policy">Политика cookie</a>
      </nav>
    </footer>
  );
}
