interface BannerSectionProps {
  link: string,
  title: string,
  description: string,
  image: string
}

/** Компонент для секции с баннером в верхней части страницы. */
function BannerSection({ data }: { data: BannerSectionProps }) {
  return (
    <section className="banner-section">
      <img className="banner-section__image" src={data.image} alt={data.title} />
      <div className="banner-section__content">
        <a className="banner-section__title" href={data.link}>{data.title}</a>
        <p className="banner-section__description">{data.description}</p>
      </div>
    </section>
  );
};

export default BannerSection;