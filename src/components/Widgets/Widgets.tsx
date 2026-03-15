import data from './widgetsData.json';
import WeatherWidget from './WeatherWidget';
import VisitedWidget from './VisitedWidget/VisitedWidget';
import MapWidget from './MapWidget';
import TeleprogramWidget from './TeleprogramWidget/TeleprogramWidget';
import LiveWidget from './LiveWidget/LiveWidget';

/** Основной компонент для части страницы с виджетами. */
function Widgets() {
  return (
    <div className="widgets">
      <div className="widgets__left-column">
        <WeatherWidget data={data.weatherWidget} />
        <VisitedWidget data={data.visitedWidget} />
      </div>
      <div className="widgets__center-column">
        <MapWidget data={data.mapWidget} />
        <TeleprogramWidget data={data.teleprogramWidget} />
      </div>
      <div className="widgets__right-column">
        <LiveWidget data={data.liveWidget} />
      </div>
    </div>
  );
}

export default Widgets;