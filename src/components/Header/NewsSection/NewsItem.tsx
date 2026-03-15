interface NewsItemProps {
  icon: string,
  text: string
}

/** Компонент для новости с иконкой и текстом в верхней части страницы. */
function NewsItem({ icon, text }: NewsItemProps) {
  return (
    <li className="news-item">
      <div className="news-item__icon">{icon}</div>
      <a className="news-item__text" href="/#">{text}</a>
    </li>
  );
};

export default NewsItem;