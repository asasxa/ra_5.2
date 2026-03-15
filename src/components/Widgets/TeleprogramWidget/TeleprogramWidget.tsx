import Widget from '../Widget';
import TeleprogramWidgetItem, { type TeleprogramWidgetItemProps } from './TeleprogramWidgetItem';

/** Компонент для виджета телепрограммы в части страницы с виджетами. */
function TeleprogramWidget({ data }: { data: TeleprogramWidgetItemProps[] }) {
  return (
    <Widget className="teleprogram-section">
      <Widget.Title link="/#" text="Телепрограмма">
        <a className="teleprogram-section__live" href="/#"><span>▶</span>Эфир</a>
      </Widget.Title>
      <Widget.Content>
        <ul className="teleprogram-section__list">
          {data.map((d, index) => (
            <TeleprogramWidgetItem key={index} link={d.link} time={d.time} title={d.title} channel={d.channel} />
          ))}
        </ul>
      </Widget.Content>
    </Widget>
  );
};

export default TeleprogramWidget;