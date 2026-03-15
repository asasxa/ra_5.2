import Widget from '../Widget';
import LiveWidgetItem, { type LiveWidgetItemProps } from './LiveWidgetItem';

/** Компонент для виджета эфира в части страницы с виджетами. */
function LiveWidget({ data }: { data: LiveWidgetItemProps[] }) {
  return (
    <Widget className="live-section">
      <Widget.Title link="/#" text="Эфир" />
      <Widget.Content>
        <ul className="live-section__list">
          {data.map((d, index) => (
            <LiveWidgetItem key={index} link={d.link} title={d.title} channel={d.channel} />
          ))}
        </ul>
      </Widget.Content>
    </Widget>
  );
};

export default LiveWidget;