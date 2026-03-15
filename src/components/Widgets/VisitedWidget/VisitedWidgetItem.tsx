export interface VisitedWidgetItemProps {
  link: string,
  title: string,
  description: string
}

/** Компонент для элемента виджета посещаемого в части страницы с виджетами. */
function VisitedWidgetItem({ link, title, description }: VisitedWidgetItemProps) {
  return (
    <li className="visited-section__item">
      <a href={link}>{title}</a> — <span>{description}</span>
    </li>
  );
}

export default VisitedWidgetItem;