import './Widgets.css';

interface WidgetProps {
  className?: string,
  children: React.ReactNode
}

/** Компонент-контейнер для виджета в части страницы с виджетами. */
function Widget({ className, children }: WidgetProps) {
  return (
    <section className={'widget' + `${className ? ' ' + className : ''}`}>
      {children}
    </section>
  );
}

function WidgetTitle({ link, text, children }: { link: string, text: string, children?: React.ReactNode }) {
  return (
    <header className="widget-header">
      <a href={link}>{text}</a>
      {children}
    </header>
  );
}

function WidgetContent({ className, children }: WidgetProps) {
  return <div className={'widget-content' + `${className ? ' ' + className : ''}`}>{children}</div>;
}

/** Компонент-слот для названия виджета в части страницы с виджетами. */
Widget.Title = WidgetTitle;
/** Компонент-слот для контента виджета в части страницы с виджетами. */
Widget.Content = WidgetContent;

export default Widget;