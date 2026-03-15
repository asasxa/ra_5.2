import NewsItem from './NewsItem';
import CurrencyRate from './CurrencyRate';

interface NewsSectionProps {
  titles: { link: string, title: string }[],
  news: { link: string, icon: string, text: string }[],
  currencyRates: { link: string, title: string, value: string, dynamics: string }[]
}

/** Компонент для секции с новостями, курсами валют и ценой нефти в верхней части страницы. */
function NewsSection({ data }: { data: NewsSectionProps }) {
  return (
    <section className="news-section">
      <header className="news-section__header">
        <ul className="news-section__titles">
          <li className="news-section__title active">
            <a href={data.titles[0].link}>{data.titles[0].title}</a>
          </li>
          <li className="news-section__title">
            <a href={data.titles[1].link}>{data.titles[1].title}</a>
          </li>
          <li className="news-section__title">
            <a href={data.titles[2].link}>{data.titles[2].title}</a>
          </li>
        </ul>
        <time className="news-section__time">31 июля, среда 02:32</time>
      </header>
      <ul className="news-section__list">
        {data.news.map(({ icon, text }, index) => (
          <NewsItem key={index} icon={icon} text={text} />
        ))}
      </ul>
      <ul className="news-section__currency-rates">
        {data.currencyRates.map(({ title, value, dynamics }, index) => (
          <CurrencyRate key={index} title={title} value={value} dynamics={dynamics} />
        ))}
      </ul>
    </section>
  );
};

export default NewsSection;