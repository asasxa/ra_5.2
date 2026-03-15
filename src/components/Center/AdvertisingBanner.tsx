interface AdvertisingBannerProps {
  link: string,
  title: string,
  image: string
}

/** Компонент для рекламного баннера в центральной части страницы. */
function AdvertisingBanner({ link, title, image }: AdvertisingBannerProps) {
  return (
    <a className="advert-banner" href={link}>
      <img src={image} alt={title} />
    </a>
  );
};

export default AdvertisingBanner;