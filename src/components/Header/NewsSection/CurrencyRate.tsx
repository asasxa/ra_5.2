interface CurrencyRateProps {
  title: string,
  value: string,
  dynamics: string
}

/** Компонент для курса валюты или цены нефти в верхней части страницы. */
function CurrencyRate({ title, value, dynamics }: CurrencyRateProps) {
  return (
    <li className="currency-rate">
      <a className="currency-rate__title" href="/#">{title}</a>
      <span className="currency-rate__value">{value}</span>
      <span className={`currency-rate__dynamics ${dynamics.startsWith('+') ? 'positive' : 'negative'}`}>
        {dynamics}
      </span>
    </li>
  );
};

export default CurrencyRate;