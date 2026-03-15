import Widget from './Widget';

interface MapWidgetProps {
  link: string,
  title: string,
  description: string
}

/** Компонент для виджета карты в части страницы с виджетами. */
function MapWidget({ data }: { data: MapWidgetProps }) {
  return (
    <Widget className="map-section section-title">
      <Widget.Title link={data.link} text={data.title} />
      <Widget.Content>{data.description}</Widget.Content>
    </Widget>
  );
}

export default MapWidget;