export interface TeleprogramWidgetItemProps {
  link: string,
  time: string,
  title: string,
  channel: string
}

/** Компонент для элемента виджета телепрограммы в части страницы с виджетами. */
function TeleprogramWidgetItem({ link, time, title, channel }: TeleprogramWidgetItemProps) {
  return (
    <li className="teleprogram-section__item">
      <p className="teleprogram-section__time">{time}</p>
      <a className="teleprogram-section__title" href={link}>{title}</a>
      <p className="teleprogram-section__channel">{channel}</p>
    </li>
  );
}

export default TeleprogramWidgetItem;