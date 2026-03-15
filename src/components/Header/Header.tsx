import './Header.css';
import data from './headerData.json';
import NewsSection from './NewsSection/NewsSection';
import BannerSection from './BannerSection';

/** Основной компонент для верхней части страницы. */
function Header() {
  return (
    <header className="header">
      <NewsSection data={data.newsSection} />
      <BannerSection data={data.bannerSection} />
    </header>
  );
}

export default Header;