import NavigationLink, { type NavigationLinkProps } from './NavigationLink';

/** Компонент для списка навигационных ссылок в центральной части страницы. */
function NavigationLinks({ data }: { data: NavigationLinkProps[] }) {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        {data.map((item, index) => (
          <NavigationLink key={index} link={item.link} title={item.title} />
        ))}
      </ul>
    </nav>
  );
};

export default NavigationLinks;