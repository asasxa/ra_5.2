export interface NavigationLinkProps {
  link: string,
  title: string
}

/** Компонент для навигационной ссылки в центральной части страницы. */
function NavigationLink({ link, title }: NavigationLinkProps) {
  return (
    <li className="navigation__item">
      <a className="navigation__link" href={link}>{title}</a>
    </li>
  );
}

export default NavigationLink;