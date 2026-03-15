import Widget from '../Widget';
import VisitedWidgetItem, { type VisitedWidgetItemProps } from './VisitedWidgetItem';

/** Компонент для виджета посещаемого в части страницы с виджетами. */
function VisitedWidget({ data }: { data: VisitedWidgetItemProps[] }) {
  return (
    <Widget className="visited-section">
      <Widget.Title link="/#" text="Посещаемое" />
      <Widget.Content>
        <ul className="visited-section__list">
          {data.map((d, index) => (
            <VisitedWidgetItem key={index} link={d.link} title={d.title} description={d.description} />
          ))}
        </ul>
      </Widget.Content>
    </Widget>
  );
};

export default VisitedWidget;