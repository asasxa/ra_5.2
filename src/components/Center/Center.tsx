import './Center.css';
import data from './centerData.json';
import AdvertisingBanner from './AdvertisingBanner';
import NavigationLinks from './NavigationLinks/NavigationLinks';
import SearchBar from './SearchForm';

/** Основной компонент для центральной части страницы. */
function Center() {
  return (
    <section className="center">
      <NavigationLinks data={data.navigationLinks} />
      <div className="center__container">
        <div className="logo"><span>Я</span>ндекс</div>
        <SearchBar example={data.searchForm.example} />
      </div>
      <AdvertisingBanner
        link={data.advertisingBanner.link}
        title={data.advertisingBanner.title}
        image={data.advertisingBanner.image}
      />
    </section>
  );
}

export default Center;