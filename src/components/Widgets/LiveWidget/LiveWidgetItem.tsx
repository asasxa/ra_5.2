export interface LiveWidgetItemProps {
  link: string,
  title: string,
  channel: string
}

/** Компонент для элемента виджета эфира в части страницы с виджетами. */
function LiveWidgetItem({ link, title, channel }: LiveWidgetItemProps) {
  return (
    <li className="live-section__item">
      <p className="live-section__icon">▶</p>
      <a className="live-section__title" href={link}>{title} </a>
      <p className="live-section__channel">{channel}</p>
    </li>
  );
}

export default LiveWidgetItem;