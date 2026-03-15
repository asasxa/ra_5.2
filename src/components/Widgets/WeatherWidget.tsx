import Widget from './Widget';

interface WeatherWidgetProps {
  icon: string,
  temperature: string,
  morningTemperature: string,
  dayTemperature: string
}

/** Компонент для виджета погоды в части страницы с виджетами. */
function WeatherWidget({ data }: { data: WeatherWidgetProps }) {
  return (
    <Widget className="weather-widget">
      <Widget.Title link="/#" text="Погода" />
      <Widget.Content>
        <img className="weather-widget__icon" src={data.icon} alt="Icons by https://icons8.com" />
        <div className="weather-widget__temperature">{data.temperature}</div>
        <div className="weather-widget__details">
          <p>{data.morningTemperature},</p>
          <p>{data.dayTemperature}</p>
        </div>
      </Widget.Content>
    </Widget>
  );
};

export default WeatherWidget;