interface SearchFormProp { example: string }

/** Компонент для поисковой строки с кнопкой поиска и подсказкой в центральной части страницы. */
function SearchForm({ example }: SearchFormProp) {
  return (
    <form className="search-form">
      <div className="search-form__container">
        <input className="search-input" id="search-input" type="text" />
        <button className="search-button" type="button">Найти</button>
      </div>
      <span className="search-form__for-example">
        Найдётся всё. Например, <a href="/#">{example}</a>
      </span>
    </form>
  );
};

export default SearchForm;